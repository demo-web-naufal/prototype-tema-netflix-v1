# OUR STORY — Netflix-inspired Wedding Invitation

Website undangan pernikahan responsif menggunakan HTML, CSS, dan JavaScript murni. Tidak membutuhkan instalasi package atau framework.

## Menjalankan

1. Ekstrak folder project.
2. Buka `index.html` di browser.
3. Untuk development, jalankan folder ini dengan Live Server di VS Code.

## Mengubah data undangan

Buka `script.js`, lalu edit objek `WEDDING` di bagian paling atas:

- `bride` dan `groom`: nama pasangan.
- `date`, `dateShort`, `dateClosing`: tanggal acara.
- `akadTime` dan `receptionTime`: waktu acara.
- `venue`, `address`, `city`, `mapsUrl`: detail lokasi.
- `whatsapp`: nomor WhatsApp admin, format internasional tanpa tanda `+` (contoh `6281234567890`). Jika diisi, tombol submit RSVP akan membuka WhatsApp dengan pesan yang sudah disiapkan.
- `musicUrl`: URL file audio milik sendiri, misalnya `assets/music.mp3`.

## Mengganti foto

Ganti URL gambar Unsplash pada `style.css`, `index.html`, dan `script.js` dengan foto pre-wedding/pasangan. Untuk penggunaan produksi, simpan foto sendiri di folder `assets/` dan gunakan path lokal, misalnya `assets/hero.jpg`.

## Catatan

- Desain ini terinspirasi pola antarmuka layanan streaming: dark theme, profile picker, hero title, horizontal content rows, detail modal, dan gallery lightbox. Ini bukan produk atau situs resmi Netflix.
- RSVP saat ini memakai WhatsApp (tanpa database). Untuk menyimpan RSVP secara permanen, hubungkan form ke backend/API atau layanan database.
