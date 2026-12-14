const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const catalog = JSON.parse(fs.readFileSync("data/recipes.json", "utf8"));
const original = catalog[0];
const local = { ...original, name: "Resep pribadi ☕", isLocal: true };
const source = fs.readFileSync("app.js", "utf8");

function createContext(search, options = {}) {
  const elements = {};
  const context = vm.createContext({
    URL, URLSearchParams, btoa, atob, console,
    window: { location: { search } },
    document: {
      addEventListener() {},
      getElementById(id) {
        return elements[id] ||= { textContent: "", classList: { remove() {} } };
      }
    },
    localStorage: { getItem: () => options.local ? JSON.stringify([options.local]) : null },
    fetch: async () => {
      if (options.offline) throw new Error("offline");
      return { ok: true, json: async () => catalog };
    }
  });
  vm.runInContext(source, context);
  vm.runInContext(`
    selectRecipe = recipe => { globalThis.selected = recipe; };
    renderRecipeGrid = () => {};
    showRecipe = () => { globalThis.openedDetail = true; };
  `, context);
  return { context, elements };
}

(async () => {
  const { context } = createContext("");
  context.original = original;
  context.local = local;
  vm.runInContext("state.catalogRecipes = [original]", context);
  const build = (expression) => new URL(vm.runInContext(
    `buildRecipeShareURL(${expression}, 'https://example.com', '/brewer/')`, context));
  const short = build("original");
  assert.equal(short.href, "https://example.com/brewer/?recipe=kapal-api-bitter-sweet-bold");
  assert.equal(short.searchParams.has("r"), false);

  // A local copy with the same ID must never resolve to a catalog recipe.
  const personal = build("local");
  assert.equal(personal.searchParams.has("recipe"), false);
  assert.ok(personal.searchParams.has("r"));
  context.encoded = personal.searchParams.get("r");
  assert.equal(vm.runInContext("decodeRecipeFromParam(encoded).name", context), local.name);
  assert.ok(!personal.href.includes("brewer_costs_v1"));

  const shortLoad = createContext(short.search, { local });
  await vm.runInContext("loadAllRecipes()", shortLoad.context);
  assert.equal(shortLoad.context.selected.name, original.name);
  assert.equal(shortLoad.context.openedDetail, true);

  const legacyLoad = createContext(personal.search);
  await vm.runInContext("loadAllRecipes()", legacyLoad.context);
  assert.equal(legacyLoad.context.selected.name, local.name);
  assert.equal(legacyLoad.context.openedDetail, true);
  assert.match(legacyLoad.elements.sharedRecipeName.textContent, /Resep pribadi/);

  const missing = createContext("?recipe=tidak-ada");
  await vm.runInContext("loadAllRecipes()", missing.context);
  assert.match(missing.elements.linkError.textContent, /tidak ditemukan/);
  assert.notEqual(missing.context.openedDetail, true);

  const offline = createContext(short.search, { offline: true });
  await vm.runInContext("loadAllRecipes()", offline.context);
  assert.match(offline.elements.linkError.textContent, /tidak dapat dimuat/);
  assert.notEqual(offline.context.openedDetail, true);
  assert.equal(vm.runInContext("state.catalogRecipes.length", offline.context), 0);
  assert.equal(vm.runInContext("decodeRecipeFromParam('invalid!')", context), null);
  console.log("Validasi berbagi berhasil: katalog, pribadi, tautan lama, ID hilang, dan katalog gagal dimuat.");
})().catch((error) => { console.error(error); process.exitCode = 1; });
