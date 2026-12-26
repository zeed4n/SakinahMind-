# Panduan membuat APK SakinahMind

**Status: APK belum pernah dibangun atau diuji.** Proyek Capacitor dan asetnya sudah disiapkan, tetapi lingkungan penyusunnya tidak punya Android SDK maupun akses unduh paket.
Kemungkinan ada penyesuaian kecil saat build pertama.

## Hal yang perlu diketahui dulu
- Data di aplikasi APK **terpisah** dari data di Chrome. Pindahkan lewat **Unduh Cadangan JSON** lalu **Impor Cadangan JSON**.
- Di APK, tekan **Pustaka > Impor database** sekali. Data dibaca dari dalam APK, tanpa internet.
- Dataset sekitar 70 MB sebelum kompresi, dan disimpan lagi di IndexedDB setelah impor.
- **APK debug dari komputer lain (termasuk setiap build GitHub Actions) memakai tanda tangan berbeda.** Untuk memasangnya Anda harus menghapus versi lama, dan data ikut terhapus. Selalu cadangkan dulu.
- Cadangan otomatis Android dimatikan (`allowBackup=false`) agar jurnal tidak terunggah otomatis.
- `appId` adalah `id.sakinahmind.app`. Ubah di `capacitor.config.json` **sebelum** rilis pertama bila ingin nama lain.

## Cara A: dengan komputer (disarankan)
1. Pasang **Node.js 22+** dan **Android Studio 2025.2.1+**. Di Android Studio, pasang SDK Platform (API 36).
2. Ekstrak ZIP, buka terminal di folder `SakinahMind_V6_6_5`.
3. `npm install`
4. `npm run android:add` (sekali saja: membuat folder `android/`, memasang ikon dan splash)
5. `npm run android:open`, tunggu Gradle selesai.
6. **Build > Build App Bundle(s) / APK(s) > Build APK(s)**.
7. Hasil: `android/app/build/outputs/apk/debug/app-debug.apk`. Kirim ke HP dan pasang (izinkan "Instal aplikasi tidak dikenal").

Setelah mengubah aplikasi: `npm run android:sync`, lalu build lagi.

**Rilis:** *Build > Generate Signed App Bundle / APK*. Simpan file keystore dan kata sandinya baik-baik, jangan unggah ke repositori.
Play Store meminta App Bundle (AAB), ikon `apk/play-store-icon-512.png`, dan kebijakan privasi.

## Cara B: hanya dengan HP (GitHub Actions)
1. Buat repositori **Private** baru di github.com.
2. *Add file > Upload files*, unggah `SakinahMind_V6_6_5.zip` apa adanya (jangan diekstrak). *Commit*.
3. *Add file > Create new file*, beri nama `.github/workflows/build-apk.yml`, tempel isi `apk/github/build-apk.yml` (ambil dari hasil ekstrak ZIP). *Commit*.
4. Buka tab **Actions** (bila tidak terlihat, pakai "Situs desktop" di Chrome), pilih *Build APK SakinahMind*, tunggu selesai.
5. Unduh artefak `SakinahMind-debug-apk`, ekstrak, pasang `app-debug.apk`.

Bila gagal, salin pesan error dari log Actions.

## Daftar periksa di HP
- [ ] Ikon benar di laci aplikasi (bentuk bulat/kotak membulat)
- [ ] Splash sistem lalu splash SakinahMind tampil
- [ ] Tidak ada bagian tertutup status bar atau tombol navigasi
- [ ] Impor database mencapai 9/9, 38102 hadis
- [ ] Tutup aplikasi, aktifkan mode pesawat, buka lagi, cari hadis
- [ ] Unduh Cadangan JSON membuka lembar Bagikan, file tersimpan, lalu bisa diimpor
- [ ] Tombol Kembali: menutup jendela, ke Beranda, lalu keluar
- [ ] Musik, mini-game, dan jurnal berjalan
