# SakinahMind V6.6.5

Aplikasi edukasi hadis, refleksi diri, dan kesejahteraan emosional ringan. Satu halaman statis, tanpa server dan tanpa build.
Bukan pengganti layanan psikolog atau psikiater.

## Isi folder
| File | Fungsi |
|---|---|
| `index.html` | Aplikasi |
| `service-worker.js` | Service Worker (cangkang offline) |
| `data/*.json` | Sembilan dataset asli (38.102 hadis) |
| `data/manifest.json` | Jumlah dan checksum SHA-256 tiap kitab (bukan manifest PWA) |
| `manifest.json` | Manifest PWA |
| `icon-*.png`, `favicon*`, `apple-touch-icon.png` | Ikon web dan layar utama |
| `splash-logo.webp`, `splash-bg.png` | Layar pembuka |
| `apk/`, `package.json`, `capacitor.config.json` | Proyek APK, lihat `PANDUAN-APK.md` |
| `LICENSE-hadith-api.txt` | Lisensi MIT sumber data |
| `.nojekyll`, `.gitignore` | Pendukung GitHub Pages |
| `LAPORAN.md` | Perubahan, hasil uji, masalah tersisa |

## Pasang di GitHub Pages
**Sudah memakai versi lama?** Unduh dulu cadangan data pribadi (bagian di bawah).

1. Ekstrak ZIP.
2. Buat repositori di github.com (akun gratis: harus **Public** untuk Pages). Untuk pembaruan, pakai repositori yang sama.
3. *Add file > Upload files*, lalu *Commit changes*:
   - **Dari komputer:** seret `index.html`, `service-worker.js`, `manifest.json`, semua ikon dan gambar splash, `LICENSE-hadith-api.txt`, `README.md`, dan folder `data`.
   - **Dari HP Android** (tidak bisa unggah folder): pilih semua file di folder utama (termasuk `manifest.json`, ikon, gambar splash) dan sembilan JSON kitab dari `data/`, diletakkan sejajar. **Jangan** unggah `data/manifest.json`; ia akan menimpa manifest PWA yang namanya sama.
4. *Settings > Pages > Build and deployment*: *Deploy from a branch*, `main`, `/ (root)`, *Save*.
5. Tunggu beberapa menit, buka `https://NAMAPENGGUNA.github.io/NAMAREPO/` di Chrome.
6. **Pustaka > Impor database**, tunggu "Database siap: 9/9 kitab, 38102 hadis".
7. Muat ulang, pastikan tetap 9/9, lalu coba dalam mode pesawat.

Batas unggah lewat browser 25 MiB per file; file terbesar sekitar 13 MB.
Impor mengunduh sekitar 72 MB (bisa lebih kecil bila server mengompres), dan database di perangkat memakai ruang lebih besar dari itu. Sebaiknya pakai Wi-Fi.
Jangan membuka `index.html` dari pengelola file (`content://`): database tidak bisa dibaca otomatis.

## Tambahkan ke layar utama Android
Di Beranda, ketuk **Unduh SakinahMind** lalu konfirmasi dialog Chrome.
Bila dialog tidak tersedia, tombol itu menampilkan panduan: menu titik tiga > **Tambahkan ke layar utama** / **Instal aplikasi**.
Tombol tidak tampil saat aplikasi dibuka dari ikon. Setelah memasang, buka dari ikon dan pastikan database 9/9.
Bila ikon lama masih muncul, hapus pintasan lama lalu tambahkan lagi.

## Memperbarui dari V6.6.2 sampai V6.6.4
Unggah `index.html`, `service-worker.js`, `manifest.json`, ikon, dan gambar splash ke repositori yang sama. Database dan data pribadi di alamat yang sama tetap terpakai, tanpa impor ulang.
Hapus `sw.js` lama dari repositori (sudah diganti `service-worker.js`). Buka saat online, lalu muat ulang sekali. Tekan **Pulihkan database** satu kali bila ingin **Periksa database** juga memeriksa isi teks.

## Backup dan restore data pribadi
Data pribadi (mood, refleksi, draf, jurnal, favorit, zikir, skor, taman, pengaturan) **hanya ada di browser perangkat**, per alamat situs.
Menghapus data situs atau pindah alamat/HP berarti data itu tidak ikut.

**Backup:** Refleksi > (bagian Jurnal Syukur) **Unduh Cadangan JSON**. File `sakinahmind-backup-TANGGAL.json` masuk ke folder Unduhan. Simpan di tempat pribadi.

**Restore:** buka alamat baru > Refleksi > **Impor Cadangan JSON** > pilih file > **Ya, ganti data**. Data di perangkat diganti, bukan digabung.
Favorit dari hasil pencarian muncul lagi setelah database diimpor di perangkat itu.

**Privasi:** file cadangan berisi tulisan pribadi dan tidak dienkripsi. **Jangan unggah ke repositori.** `.gitignore` menolaknya bila Anda memakai `git`,
tetapi tidak berlaku untuk unggahan lewat situs web GitHub, jadi periksa daftar file sebelum *Commit*.

## Database
IndexedDB `sm_hadith_v2`: `rows` (kunci `[book, number]`: `arab`, `id`, plus `na`/`ni` ternormalisasi untuk pencarian) dan `meta` (jumlah, checksum, sidik isi, waktu).
localStorage hanya dipakai untuk data pribadi dan salinan kartu favorit, bukan dataset.

| Tombol | Fungsi |
|---|---|
| Impor database | Mengimpor kitab yang belum ada; aman diulang, tanpa duplikasi |
| Periksa database | Memeriksa jumlah, keutuhan record, dan sidik isi; tidak mengubah apa pun |
| Pulihkan database | Impor ulang semua kitab; per kitab dalam satu transaksi |
| Pilih file JSON | Impor manual dari file di perangkat |

Bila IndexedDB ditolak (pratinjau, iframe, sandbox), aplikasi memakai mode sementara: data di memori dan hilang saat halaman ditutup.

## Mencari
Nomor (`52`, `Bukhari 52`, `muslim: 52`), kata Indonesia, atau teks Arab dengan/tanpa harakat. Pilih satu kitab atau "Semua Kitab". Minimal 3 huruf.
Pencarian teks tanpa tombol "Cari di kitab" hanya menyaring kartu yang sudah tampil.

## Dataset
| Kitab | Record | Nomor terbesar |
|---|---|---|
| Bukhari | 6638 | 7008 |
| Muslim | 4930 | 5362 |
| Abu Daud | 4419 | 4590 |
| Tirmidzi | 3625 | 3891 |
| Nasa'i | 5364 | 5662 |
| Ibnu Majah | 4285 | 4331 |
| Ahmad | 4305 | 26363 |
| Malik | 1587 | 1594 |
| Darimi | 2949 | 3367 |

Nomor mengikuti dataset, ada yang melompat, dan **bisa berbeda dari penomoran kitab cetak**. Dataset tidak memuat derajat hadis terpisah.
Teks, terjemahan, dan kelengkapan kitab belum diverifikasi secara ilmiah (tahqiq).

## Atribusi dan lisensi
Data: Gading Hadith API, https://github.com/gadingnst/hadith-api (MIT, © 2020 Sutan Nasution), dengan sumber data Tafsirq.com.
Lihat `LICENSE-hadith-api.txt`. Lisensi MIT repositori belum tentu mencakup hak atas terjemahan sumber.
