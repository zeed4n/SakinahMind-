# Laporan SakinahMind V6.6.5

## Perubahan V6.6.5 (pasang dari Chrome)
- Dibangun di atas V6.6.4, bukan V6.6.2, agar perbaikan database, kartu hadis, dan ikon tetap ada.
- Kartu **Unduh SakinahMind** di Beranda: memakai `beforeinstallprompt`, panduan manual bila tidak tersedia, status "Terpasang", tersembunyi dalam mode standalone dan APK.
- `sw.js` diganti nama menjadi `service-worker.js`; cache versi baru.
- CSS dan JavaScript tetap berada di dalam `index.html`.
- Diuji di Chromium: event pemasangan **disimulasikan**. Dialog asli Chrome Android dan pemasangan nyata belum diuji.
- Versi satu file HTML tidak bisa dipasang (tanpa manifest dan Service Worker), jadi tidak dibuat.

---

# Laporan SakinahMind V6.6.4

## Perubahan V6.6.4 (identitas visual dan persiapan APK)
- Ikon tanpa tulisan: Cuking dan buku dipotong dari logo Anda; latar taman, masjid, dan bulan digambar ulang sebagai lapisan terpisah.
- Adaptive icon (mdpi–xxxhdpi), ikon PWA 192/512 biasa dan maskable, favicon (kepala Cuking agar terbaca kecil), ikon Play Store 512.
- Splash: logo lengkap, tagline, pemuat piksel; hilang sekitar 0,7 detik setelah dibuka, bisa diketuk untuk dilewati.
- `manifest.json`, theme color `#526B4C`, ikon dan splash masuk cache offline.
- APK: proyek Capacitor 8, backup lewat lembar Bagikan, tombol Kembali, Service Worker tidak dipakai di APK.
- Database, sembilan dataset, fitur, dan tata letak tidak diubah.

Uji V6.6.4: regresi 64 pemeriksaan dan 16 pemeriksaan identitas lolos (Chromium, emulasi). Layar 320x568, 360x740, 412x915, 740x360, 800x1280 tanpa elemen terpotong.
Jalur APK hanya diuji dengan Capacitor tiruan, dan skrip Android dengan tiruan file template. **APK belum dibangun.**
Ikon monokrom (themed icon Android 13+) belum dibuat.

---

# Rincian V6.6.3

## Temuan audit
- ZIP berisi 9 JSON, total **38.102** hadis, cocok dengan `manifest.json` (jumlah dan SHA-256). Tidak ada teks kosong atau nomor ganda.
- HTML satu file yang dilampirkan adalah aplikasi yang sama dengan `index.html` V6.6.2 di ZIP, ditambah data tertanam yang identik byte demi byte.
- V6.6.2 sudah memakai IndexedDB `sm_hadith_v2`, pencarian ternormalisasi, mode memori, dan Service Worker. Ini dipertahankan dan diperbaiki.
- Dataset memuat beberapa kata Arab yang menempel (mis. `هُرَيْرَةَأَنَّ`). Tidak diubah.

## Perubahan penting: kartu hadis bawaan (mohon diperiksa)
Sembilan kartu bawaan V6.6.2 (Daily Sakinah, rekomendasi mood, daftar Pustaka) tidak diambil dari database. Teksnya potongan atau parafrase, disertai derajat, syarah, dan sanad yang tidak ada di dataset.
Semuanya diganti dengan record dataset, disalin utuh. Judul, refleksi, dan tema disesuaikan seperlunya.

| Lama | Masalah menurut dataset | Sekarang |
|---|---|---|
| Bukhari 5649 | Teks matan cocok, sanad yang ditampilkan milik No. 5651 | Bukhari 5649 (utuh) |
| Muslim 2564 | Nomor itu berisi hadis lain | Muslim 5318 |
| Tirmidzi 2516 | Nomor itu berisi hadis lain; frasanya tidak ditemukan | Tirmidzi 2266 (tawakal) |
| Abu Daud 4800 | Nomor tidak ada | Abu Daud 4177 |
| Nasa'i 3490 | Nomor itu berisi hadis lain | Tirmidzi 2066 |
| Ibnu Majah 4168 | Nomor itu berisi hadis lain | Ibnu Majah 4128 |
| Ahmad 2348 | Nomor tidak ada | Ibnu Majah 4021 |
| Malik 1689 | Nomor tidak ada | Malik 1404 |
| Darimi 2740 | Nomor itu berisi riwayat lain; teksnya potongan ayat QS. Ar-Ra'd: 28 | Darimi 652 |

Penomoran kitab cetak bisa berbeda dari dataset, jadi nomor lama mungkin benar di edisi lain, tetapi tidak bisa dicocokkan dengan database ini.
Favorit lama dipetakan otomatis ke kartu baru. Game Susun Sanad kini berlabel Bukhari No. 5651.
Tidak ada lagi kartu bawaan dari Nasa'i dan Ahmad; kedua kitab tetap lengkap di database.

## Perubahan lain
- Judul, metadata, label versi menjadi V6.6.3. Klaim "siap pakai + syarah muktabar" diperbaiki.
- Tombol **Periksa database**; sidik isi per kitab disimpan saat impor.
- Nomor yang tidak ada di kitab yang sudah diimpor tidak lagi ditanyakan ke API luar.
- Backup kini juga memuat draf refleksi dan volume; restore kini memulihkan pengaturan (sebelumnya diekspor tetapi tidak dipulihkan).
- Favorit dari hasil pencarian diisi ulang dari database setelah restore (sebelumnya hilang dari daftar di perangkat baru).
- Service Worker: cache versi baru, pembersihan cache lama milik aplikasi ini saja, aktif segera, aman untuk subpath.
- Bug bawaan: tombol "Coba lagi" selalu tampil.
- README ditulis ulang; `.gitignore` menolak file cadangan.

## Hasil pengujian
Dijalankan di Chromium (Linux) dengan emulasi Pixel 7, HTTPS lokal bersertifikat uji, subpath `/sakinahmind/`. Akses ke API luar diblokir.

| Hasil | Uji | Catatan |
|---|---|---|
| LOLOS | 1 Validasi 9 JSON (checksum, jumlah, nomor unik, identik dengan ZIP) | total 38102 |
| LOLOS | 5a Judul V6.6.3 & secure context | SakinahMind V6.6.3 |
| LOLOS | Belum impor: pesan "belum diimpor", bukan "tidak ditemukan" | Database untuk pencarian ini belum diimpor. Tekan “Impor database” dulu. |
| LOLOS | 2 Impor seluruh database | 38102 hadis diimpor. (7.2s desktop) |
| LOLOS | 3 Jumlah 38.102 di IndexedDB | 38102 |
| LOLOS | 3b Teks Arab & Indonesia tersimpan identik untuk 38.102 record |  |
| LOLOS | localStorage tidak berisi dataset | 1347 karakter |
| LOLOS | 4 Cari nomor: 27 record di 9 kitab, teks & label cocok |  |
| LOLOS | 4b Nomor 1 di semua kitab | 9 hadis ditemukan di sembilan kitab. |
| LOLOS | 4c "Bukhari no 5649" | 1 hadis ditemukan di HR. Bukhari. |
| LOLOS | 4d Nomor yang tidak ada dilaporkan jujur | Nomor tidak ada di Musnad Ahmad pada dataset Gading. Tidak ada nomor itu di: Musnad Ahmad (nomor dataset 1–263 |
| LOLOS | 5 Cari terjemahan Indonesia (frasa dari tiap kitab, mode semua kitab) | 9/9 kitab; gagal=[] |
| LOLOS | 5b Cari teks Arab berharakat | 9/9 kitab; gagal=[] |
| LOLOS | 6 Cari teks Arab tanpa harakat | 9/9 kitab; gagal=[] |
| LOLOS | 6b "انما الاعمال بالنيات" (tanpa harakat & hamzah) | 3 hadis ditemukan di sembilan kitab. |
| LOLOS | 7 Pencarian semua kitab + filter tiap kitab | "sabar": 256 hadis ditemukan di sembilan kitab. (2.7s); shalat per kitab: bukhari=1238, muslim=936, abudaud=97 |
| LOLOS | 7b Kata tak ada => "Tidak ada kecocokan di 9 kitab" | Tidak ada kecocokan di 9 kitab yang dicari. |
| LOLOS | 8 Reload: IndexedDB persisten | Database siap: 9/9 kitab, 38102 hadis · API: belum diperiksa |
| LOLOS | 8b Impor ulang (Pulihkan) tanpa duplikasi | 38102 hadis diimpor. -> 38102 |
| LOLOS | Periksa database: lolos | Pemeriksaan lolos: 9 kitab, 38102 hadis. Isi teks sama dengan saat diimpor. |
| LOLOS | Pemulihan: kerusakan terdeteksi | Pemeriksaan: Muwatta Malik jumlah record tidak sesuai; Sunan Darimi isi teks berubah sejak diimpor. Tekan “Pul |
| LOLOS | Pemulihan: diperbaiki | Pemeriksaan lolos: 9 kitab, 38102 hadis. Isi teks sama dengan saat diimpor. |
| LOLOS | File rusak ditolak, data lama utuh | 0 hadis diimpor. Gagal: Muwatta Malik: Isi file berbeda dari dataset yang diaudit (checksum tidak cocok). Data |
| LOLOS | 5b Service Worker berscope subpath | https://localhost:8443/sakinahmind/ |
| LOLOS | 9 Offline: reload + cari teks, nomor, Arab | 288 hadis ditemukan di sembilan kitab. / 1 hadis ditemukan di HR. Musli / 5 hadis ditemukan di HR. Bukha |
| LOLOS | 9b Offline: URL index.html?x=1 |  |
| LOLOS | 10 Fallback memori (open() melempar SecurityError) | Database belum dimuat: penyimpanan tidak tersedia. / 38102 hadis diimpor ke memori (sementara). / 288 hadis di |
| LOLOS | 10 Fallback memori (window.indexedDB tidak ada) | Database belum dimuat: penyimpanan tidak tersedia. / 38102 hadis diimpor ke memori (sementara). / 288 hadis di |
| LOLOS | Susunan sejajar (JSON di samping index.html) | 38102 hadis diimpor. |
| LOLOS | Upgrade 6.6.2→6.6.3: data hadis & pribadi tetap, favorit dipetakan, cache lama dibuang |  |
| LOLOS | Tanpa error JavaScript |  |
| LOLOS | 11 Tab beranda |  |
| LOLOS | 11 Tab hadis |  |
| LOLOS | 11 Tab taman |  |
| LOLOS | 11 Tab refleksi |  |
| LOLOS | 11 Tab curhat |  |
| LOLOS | 11 Maskot & Daily Sakinah |  |
| LOLOS | 11 Rekomendasi 6 mood memakai record dataset |  |
| LOLOS | 11 Simpan mood |  |
| LOLOS | 11 Ukuran huruf Arab |  |
| LOLOS | 11 Detail hadis |  |
| LOLOS | 11 Favorit |  |
| LOLOS | 11 Daftar 9 kartu & tema | 9 |
| LOLOS | 11 Filter tema |  |
| LOLOS | Tombol Coba lagi tersembunyi saat database normal |  |
| LOLOS | 11 Grid 9 kitab |  |
| LOLOS | 11 Favorit dari hasil pencarian |  |
| LOLOS | 11 Ruang Curhat |  |
| LOLOS | 11 Refleksi |  |
| LOLOS | 11 Jurnal |  |
| LOLOS | 11 Napas 4-2-6 | ('Tarik napas (4 detik)...', 'Tahan lembut (2 detik)...') |
| LOLOS | 11 Hapus perlu konfirmasi |  |
| LOLOS | 11 Taman & misi |  |
| LOLOS | 11 Audio ambient (status UI) | Sedang diputar |
| LOLOS | 11 Burung Sakinah (main, game over, ulang) |  |
| LOLOS | 11 Susun Sanad |  |
| LOLOS | 11 Gelembung Zikir |  |
| LOLOS | 11 Studio Gerak & Kurasi/atribusi |  |
| LOLOS | Backup: isi lengkap | sakinahmind-backup-2026-12-26.json |
| LOLOS | Restore: mood, refleksi, jurnal, draf, zikir, favorit, pengaturan |  |
| LOLOS | Restore di perangkat baru: favorit pencarian muncul setelah impor |  |
| LOLOS | Restore: file tidak valid ditolak |  |
| LOLOS | file://: peringatan non-HTTPS tampil |  |
| LOLOS | Tanpa error JavaScript (uji fitur) |  |

Nomor di awal nama uji mengikuti daftar pengujian wajib.

## Belum diuji
- Chrome Android asli dan GitHub Pages sungguhan.
- Kecepatan dan memori di HP (angka di atas dari mesin desktop).
- Suara yang benar-benar terdengar (hanya status pemutar).
- API luar `api.hadith.gading.dev` (tombol "Cek nomor di API" dan pencarian nomor sebelum impor).
- `content://` di perangkat asli.

## Masalah yang masih tersisa
1. **Ruang Curhat membalas dengan kalimat templat** dan tidak mengenali tanda krisis. Tulisan tentang menyakiti diri akan dibalas ajakan bernapas. Disarankan menambah arahan bantuan darurat sebelum dibagikan ke orang lain.
2. Teks dan terjemahan belum ditahqiq; derajat hadis tidak tersedia sebagai data.
3. Hak atas terjemahan sumber (Tafsirq.com) belum tentu tercakup lisensi MIT. Periksa sebelum menyebarluaskan.
4. Pencarian teks memindai seluruh data setiap kali; bisa lambat di HP lama. Hasil ditampilkan maksimal 500.
5. Impor pertama harus online dan ditekan manual.
6. Data pribadi tidak disinkronkan dan cadangannya tidak dienkripsi.
