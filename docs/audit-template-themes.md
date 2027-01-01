# Catatan Audit Tema Template

- **Repository:** `wahyuajismustofa30/demo`
- **Branch:** `main`
- **Commit yang diaudit:** `f41d30202d6dd9191cbf31a6b672c8a65fbeb0f2`
- **Tanggal audit:** 2 Januari 2027
- **Jenis audit:** pemeriksaan statis seluruh halaman HTML; bukan pengujian browser.

## Ringkasan inventaris

| Kelompok | Jumlah halaman |
|---|---:|
| Khitan / Standar | 56 |
| Pernikahan / Standar | 61 |
| Pernikahan / Premium | 13 |
| **Total** | **130** |

Seluruh 130 entri katalog pada `data/produk.json` memiliki pasangan halaman `index.html` pada folder template.

## Cakupan pemeriksaan

1. Membaca `README.md` dan `AGENTS.md`.
2. Memeriksa inventaris file di folder `template/`.
3. Memeriksa 130 halaman `index.html` satu per satu.
4. Memeriksa atribut lokal `src` dan `href` serta mencocokkannya dengan file di repository.
5. Meninjau referensi yang tidak dapat dipastikan otomatis dan membedakan temuan nyata dari komentar HTML.

Pemeriksaan ini tidak menjalankan semua tema di browser dan belum memvalidasi seluruh isi CSS/JavaScript.

## Temuan error dan potensi masalah

### 1. File CSS bersama — sudah dipulihkan

Dua stylesheet yang sebelumnya hilang telah ditemukan pada repository sumber `wahyuajismustofa30/dekeku-undangan` branch `main`, lalu disalin tanpa modifikasi ke lokasi yang diminta:

- `assets/css/universal.css` — SHA-256 Git blob: `7b8fe3c37dd566f1dbab8c1b56620bea7f1cee77`
- `assets/css/global.css` — SHA-256 Git blob: `a1eb504f7c033d7175574c47ec9e8ea3a49275c6`

Kedua file kini tersedia di repository demo pada path yang dirujuk oleh tujuh tema premium: `aisyah-farhan`, `alia-johan`, `amira-hilmi`, `anya-jordi`, `laras-rafi`, `nadya-fathan`, dan `zahra-naufal`.

Status: referensi lokal tersebut sudah terpenuhi secara statis. Hasil render dan hilangnya error 404 tetap perlu dikonfirmasi melalui browser.

### 2. Tautan venue dan kalender pada tema `bulan-bintang`

Ditemukan tiga tautan yang sebelumnya memakai `href="/"`:

- Dua tautan `event-link` berlabel **Lihat Peta**, pada baris sekitar 1217 dan 1353.
- Satu tautan `add-to-calendar` pada baris sekitar 1041.

**Dua tautan peta sudah diperbaiki.** Keduanya sekarang membuka pencarian Google Maps berdasarkan alamat venue yang tertulis pada undangan: PO Hotel Semarang, Jl. Pemuda No.118, Semarang. Tidak ada alamat baru yang ditebak.

**Tautan kalender sudah diisi dengan jadwal contoh.** Mengikuti persetujuan pemilik bahwa halaman ini merupakan template contoh dan data boleh dikarang, tombol kalender sekarang membuka Google Calendar dengan jadwal 3 Maret 2030, pukul 09.00–12.00 WIB (Asia/Jakarta). Data ini hanya contoh, bukan jadwal acara sebenarnya. Metadata deskripsi yang masih menyebut 19 Oktober 2024 belum diselaraskan karena perubahan tersebut tidak diperlukan untuk memperbaiki tautan kalender.

## Hasil pemeriksaan referensi HTML

- 130 dari 130 halaman HTML telah diperiksa.
- Tujuh halaman premium menggunakan dua stylesheet bersama yang kini telah dipulihkan.
- Pada tema `bulan-bintang`, dua tautan peta telah diarahkan ke alamat venue dan tautan kalender menggunakan jadwal contoh 3 Maret 2030, pukul 09.00–12.00 WIB.
- Referensi eksternal tidak dihitung sebagai file lokal dan belum diuji ketersediaannya.
- Komentar HTML yang berisi contoh path tidak dianggap sebagai pemanggilan aset aktif.

Tidak ditemukan target lokal hilang pada halaman lain dari pemeriksaan atribut `src` dan `href` yang dilakukan.

## Belum diuji

- Validitas sintaks dan hasil render seluruh 152 file CSS.
- Validitas sintaks dan runtime seluruh 72 file JavaScript.
- URL aset eksternal seperti gambar, font, CDN, dan layanan pihak ketiga.
- Tampilan visual dan responsivitas 130 tema pada ponsel maupun desktop.
- Fungsi audio, animasi, navigasi, formulir, RSVP, kalender, peta, dan tombol interaktif.
- Console error dan network error saat tema dijalankan.

Karena itu, hasil audit ini **belum dapat digunakan untuk menyatakan semua tema bebas error**.

## Rekomendasi tindak lanjut

1. Konfirmasi tanggal, jam mulai, dan jam selesai untuk tautan kalender `bulan-bintang`.
2. Validasi CSS dan JavaScript, lalu uji seluruh tema di browser.
3. Catat error runtime berdasarkan nama tema, file, gejala, dan langkah reproduksi.
4. Jangan mengubah file template sebelum sumber error dan perbaikannya jelas.
