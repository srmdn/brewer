const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const context = vm.createContext({
  URL, URLSearchParams, btoa, atob,
  document: { addEventListener() {} }
});
vm.runInContext(fs.readFileSync("app.js", "utf8"), context);
const recipes = JSON.parse(fs.readFileSync("data/recipes.json", "utf8"));
context.sugar = recipes.find((recipe) => recipe.id === "kapal-api-bitter-sweet-bold").ingredients.find((item) => item.role === "sweetener");
context.coffee = { name: "Kopi", amount_g: 4.4, role: "coffee" };
context.water = { name: "Air", amount_g: 55, role: "liquid" };

for (const [factor, scale, expected] of [[1, 1, 11], [0.5, 1, 5.5], [0.5, 2, 11], [0, 2, 0], [1.5, 2, 33]]) {
  context.factor = factor;
  context.scale = scale;
  vm.runInContext("state.sweetenerFactor = factor", context);
  assert.equal(vm.runInContext("scaledIngredientAmount(sugar, scale)", context), expected);
  assert.equal(vm.runInContext("scaledIngredientAmount(coffee, scale)", context), 4.4 * scale);
  assert.equal(vm.runInContext("scaledIngredientAmount(water, scale)", context), 55 * scale);
}
console.log("Validasi pemanis berhasil: skala, tanpa pemanis, dan bahan lain tetap proporsional.");
