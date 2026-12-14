# Brewer

Kalkulator rasio kopi dan katalog resep yang berjalan sebagai situs statis. Brewer mendukung resep kopi instan, manual brew, dan eksperimen.

## Fitur

- Skala takaran bahan berdasarkan dosis kopi, dengan pilihan pengali cepat.
- Untuk resep dengan bahan berperan pemanis, jumlah pemanis bisa disesuaikan terpisah dari skala resep. Pengaturan hanya berlaku pada bahan yang ditandai sebagai pemanis; bahan lain, termasuk campuran yang sudah manis, tidak berubah.
- Stopwatch dan hitung mundur dengan suara opsional, serta Screen Wake Lock pada browser yang mendukungnya.
- Resep pribadi disimpan di browser melalui `localStorage`; data tidak disinkronkan antarperangkat dan dapat hilang ketika data browser dibersihkan.
- Tautan resep bawaan menggunakan ID katalog dan membuka versi katalog saat ini. Tautan resep pribadi membawa data resep dalam takaran asli; tautan berbagi lama tetap didukung. Skala yang dipilih dan data biaya tidak ikut dibagikan. Tombol kontribusi menyiapkan GitHub Issue untuk dikurasi sebelum resep ditambahkan ke katalog.
- Perkiraan biaya resep dan harga jual: isi harga serta berat kemasan tiap bahan, jumlah gelas, kemasan per gelas, biaya tambahan per resep, dan target margin opsional. Biaya mengikuti skala resep; hasil menunggu semua harga bahan diisi. Harga disimpan per resep di browser, tidak ikut tautan berbagi, dan dapat hilang saat data browser dibersihkan.

Perhitungan biaya memakai gram, bukan konversi otomatis dari mililiter. Total mencakup bahan, kemasan, dan biaya tambahan yang dimasukkan; biaya lain tidak otomatis disertakan. Harga jual dihitung dari biaya per gelas dibagi `(1 - margin/100)`, sehingga bukan jaminan laba bersih. Hasil ditampilkan dibulatkan ke rupiah terdekat setelah perhitungan. Simpan resep yang diterima melalui tautan ke koleksi sebelum mengisi biaya agar input dapat dibuka kembali.

Suara timer perlu interaksi pengguna dan mengikuti aturan browser. Saat tab berada di latar belakang atau layar terkunci, timer dan suara dapat tertunda.

Angka dalam langkah seduh merupakan takaran resep asli dan tidak berubah saat skala atau pemanis diganti. Ketika salah satunya berubah, ringkasan bahan yang disesuaikan ditampilkan di dekat langkah. Pengaturan pemanis dan skala tidak disimpan pada tautan berbagi dan kembali ke nilai awal saat memilih resep lain. Waktu dan suhu tetap mengikuti resep asli. Takaran dibulatkan hingga tiga angka desimal untuk tampilan; total dihitung sebelum pembulatan. Total bahan dan proporsi bahan pemanis adalah perhitungan berat bahan, bukan ukuran hasil minuman atau kadar gula aktual.

## Asal-usul resep

Ketujuh resep awal adalah contoh dan eksperimen, bukan koleksi resep barista yang sudah terverifikasi. Dua versi bitter-sweet dan kopi soda dicatat sebagai eksperimen Said; asal setiap takaran dan pengujian versi persisnya belum terdokumentasi. Referensi yang tercantum adalah pembanding teknik atau rasio, bukan klaim bahwa resep disalin atau diadaptasi dari sumber tersebut.

Setiap resep katalog menyimpan `provenance`: `kind` (jenis resep), `creator` (pembuat, atau `null` jika belum diketahui), `origin` (penjelasan asal), `verification` (status uji resep persis), dan `references` (judul, URL, serta hubungan dengan resep). `target_yield_g` digunakan untuk target hasil espresso dan terpisah dari `ingredients` yang berisi bahan masuk. Resep lokal lama tanpa metadata tetap dapat dibuka, dengan status asal-usul belum dicatat.

Periksa struktur dataset dengan `node scripts/validate-recipes.js`. Validasi ini tidak membuktikan asal-usul, rasa, atau ketepatan sebuah resep; hal-hal tersebut tetap memerlukan kurasi manusia.

## GitHub Pages

Situs Brewer tersedia di [GitHub Pages](https://srmdn.github.io/brewer/).

## Lisensi

Kode sumber Brewer tersedia di bawah [MIT License](LICENSE). Dataset resep dan identitas visual belum ditetapkan sebagai bagian dari lisensi ini; referensi dan materi pihak ketiga tetap tunduk pada hak masing-masing pemiliknya.
