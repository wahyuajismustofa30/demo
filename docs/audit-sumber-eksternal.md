# Audit Sumber Eksternal

- **Repository:** `wahyuajismustofa30/demo`
- **Branch:** `main`
- **Commit yang diperiksa:** `f8d93ed47c87238875a5dc01a0c11a8a933f3f74`
- **Tanggal:** 2 Januari 2027
- **Metode:** inspeksi statis kode dan pencarian referensi melalui GitHub; tidak mengirim request yang mengubah data atau membuat transaksi.

## Ringkasan

Website dan template masih menggunakan beberapa layanan di luar repository. Ketergantungan tersebut bukan otomatis error: sebagian memang dibutuhkan untuk font, library, gambar, komunikasi, analitik, dan backend. Namun, ada referensi yang perlu diperbaiki atau diverifikasi sebelum website dipindahkan ke produksi.

Audit ini memetakan sumber dan cara pemakaiannya. Audit ini **tidak** menyatakan semua endpoint aktif atau semua aset dapat dimuat, karena belum dilakukan pemeriksaan HTTP/browser menyeluruh.

## 1. Temuan prioritas

### 1.1 Referensi stylesheet ke commit repository sumber yang tidak ditemukan

Enam template premium masih memuat `universal.css` dari URL jsDelivr yang menggunakan commit:

`b2252b4b6ea6172aa56611df2ee556977ed39e17`

Pencarian GitHub API untuk commit tersebut menghasilkan `422 No commit found`. Enam template yang terdeteksi:

- `template/pernikahan/premium/dea-habib/index.html`
- `template/pernikahan/premium/citra-dimas/index.html`
- `template/pernikahan/premium/hana-akbar/index.html`
- `template/pernikahan/premium/ayu-daffa/index.html`
- `template/pernikahan/premium/dinda-ahmad/index.html`
- `template/pernikahan/premium/laras-rafi/index.html`

Lima template pertama juga memakai URL jsDelivr untuk `global.css` dengan commit `8a7798fd5c88d3ed9dff87aca43e6415e10aca01`, yang juga tidak ditemukan oleh GitHub API. Pada `laras-rafi`, `global.css` direferensikan dari path lokal `/assets/css/global.css`.

Kedua stylesheet tersedia sebagai file lokal di repository demo:

- `assets/css/universal.css`
- `assets/css/global.css`

**Dampak potensial:** stylesheet dari URL eksternal yang mengacu ke commit yang tidak ditemukan berisiko gagal dimuat. File lokal tersedia, tetapi keenam template belum diuji di browser untuk memastikan tidak ada perbedaan cascade atau tampilan.

**Saran:** ubah referensi enam template agar menggunakan stylesheet lokal setelah pemeriksaan visual pada keenam template. Perubahan kode belum dilakukan dalam audit ini.

### 1.2 Konfigurasi runtime tidak ditemukan di root repository

`assets/js/core/initConfig.js` meminta `/config.json` dari origin website. File `config.json` tidak ditemukan di branch `main`.

Fungsi tersebut menampilkan pesan konfigurasi gagal dan mengembalikan `null` ketika file tidak tersedia. Modul `assets/js/dekeku.js` kemudian menggunakan properti `_dekeku.repo` pada proses inisialisasi lain.

**Dampak potensial:** modul lama yang memakai alur inisialisasi ini dapat gagal berjalan pada preview atau domain lain jika file konfigurasi memang tidak disediakan oleh mekanisme eksternal.

**Catatan:** belum dipastikan apakah halaman aktif saat ini memuat modul tersebut. Perlu telusuri pemanggil modul sebelum menyimpulkan dampak ke seluruh website.

### 1.3 Google Apps Script menerima data formulir

`assets/js/khitan-1.js` mengirim data formulir RSVP ke Google Apps Script. Kode menyusun data formulir ke dalam query URL dan melakukan request ke layanan tersebut. Database yang dipilih pada file ini bernama `preview2`.

Beberapa file data JSON template premium juga mendeklarasikan endpoint Google Apps Script yang sama. Deklarasi URL saja belum membuktikan bahwa semua template melakukan request.

**Risiko:** data RSVP diproses oleh layanan eksternal, bukan sepenuhnya oleh repository demo. Query URL juga dapat terekspos pada log request dan riwayat jaringan.

**Saran:** sebelum digunakan untuk data undangan sebenarnya, pastikan pemilik endpoint, kebijakan akses, validasi input, dan tujuan penyimpanan. Hindari mengirim data pribadi melalui query URL; gunakan metode request yang sesuai setelah backend ditinjau.

### 1.4 API DEKEKU dan alamat pengembangan

Kode lama menggunakan:

- API produksi: `https://api.dekeku.my.id`
- API lokal: `http://127.0.0.1:8787`

Referensi ditemukan pada `assets/js/dekeku.js`, `assets/js/utils/getEnvironment.js`, dan bundle `assets/js/dekeku-standalone.js`.

API dipakai oleh beberapa modul data, sesi pengguna, dan operasi repository. Kode pemilih lingkungan saat ini mengarahkan hostname selain daftar host pengembangan ke API produksi.

**Risiko:** preview demo dapat berkomunikasi dengan API produksi jika modul terkait dijalankan. Ini berpotensi mencampurkan data uji dan data produksi.

**Saran:** sebelum modul lama diaktifkan di preview, tentukan endpoint khusus pengembangan dan pastikan tidak ada operasi tulis menuju API produksi.

### 1.5 Worker pembayaran

`assets/js/api/midtrans.js` melakukan POST ke Worker bernama `midtrans-worker` pada path `/sandbox-transaksi`. Modul tersebut diimpor oleh `assets/js/keranjang.js`.

Nama path menunjukkan penggunaan sandbox, tetapi audit statis tidak cukup untuk memastikan konfigurasi Worker dan akun Midtrans di sisi server.

**Saran:** jangan uji dengan membuat transaksi sebelum pemilik memastikan endpoint dan kredensial sandbox. Pastikan konfigurasi produksi dan sandbox dipisahkan.

### 1.6 Tautan Google Calendar masih memakai HTTP

Pencarian menemukan sejumlah template standar menggunakan URL `http://www.google.com/calendar/event`.

**Dampak:** browser biasanya dapat mengalihkan ke HTTPS, tetapi tautan sebaiknya langsung menggunakan HTTPS. Parameter tanggal dan waktu pada template contoh juga perlu diverifikasi per tema; audit ini belum menyelaraskan isi acara.

## 2. Inventaris sumber eksternal

| Sumber | Fungsi yang ditemukan | Catatan |
|---|---|---|
| Google Fonts | Font website utama dan template | Ketergantungan tampilan; font fallback perlu tetap memadai |
| cdnjs | jQuery, AOS, LightGallery, Font Awesome, Slick Carousel, Selectize, dan library lain | Beberapa URL memakai Subresource Integrity; tidak semua library telah diuji |
| jsDelivr | Sift, Flexbin, Modal Video, Bootstrap, serta file dari repository template | Ada referensi stylesheet ke commit yang tidak ditemukan |
| unpkg | Phosphor Icons | Ada URL tanpa versi eksplisit; versi yang disajikan dapat berubah |
| ImageKit | Gambar preview, logo, favicon, dan aset undangan | Ketersediaan dan hotlink belum diuji menyeluruh |
| GitHub Raw | Pengambilan file JSON dari repository eksternal pada branch `main` | Konten dapat berubah mengikuti branch; kegagalan fetch menghasilkan objek kosong |
| Google Apps Script | Penyimpanan data RSVP/formulir | Kepemilikan, akses, dan perilaku endpoint belum diverifikasi |
| API DEKEKU | Data, sesi, dan operasi backend | Modul lama dapat mengarah ke API produksi dari preview |
| Google Tag Manager | Analitik berdasarkan konfigurasi repository | Script hanya dimuat jika ID analitik lolos validasi |
| Midtrans Worker | Pembuatan tautan pembayaran sandbox | Tidak diuji dengan request POST |
| WhatsApp | Kontak, konsultasi, dan pengiriman ringkasan pesanan | Tautan eksternal yang memang menjadi tujuan interaksi |
| Google Maps | Petunjuk lokasi venue dan lokasi usaha | Tautan navigasi eksternal |
| Google Calendar | Pembuatan jadwal acara | Sebagian template masih menggunakan HTTP |

## 3. Referensi repository eksternal

### `wahyuajismustofa30/dekeku-undangan`

Repository ini merupakan sumber template undangan dan stylesheet bersama yang pernah disalin ke demo. Enam template premium masih menyimpan URL CDN menuju file di repository tersebut. Dua commit yang tertulis pada URL stylesheet tidak ditemukan melalui GitHub API pada saat audit.

File `universal.css` dan `global.css` sudah tersedia secara lokal di repository demo. Untuk menjaga preview tetap dapat berjalan tanpa ketergantungan pada URL commit yang bermasalah, referensi lokal lebih disarankan.

### GitHub Raw

`assets/js/data/fetch.js` membentuk URL GitHub Raw berdasarkan konfigurasi repository dan mengambil JSON dari `assets/data/` pada branch `main`.

**Dampak:** data tidak dibekukan pada commit demo. Perubahan di repository sumber dapat langsung mengubah hasil yang dilihat website. Jika sumber tidak tersedia atau request gagal, fungsi mengembalikan objek kosong.

**Saran:** dokumentasikan repository sumber yang sah untuk setiap kumpulan data dan pertimbangkan versi/commit tetap jika konsistensi data diperlukan.

## 4. Rekomendasi urutan tindak lanjut

1. Ganti referensi stylesheet CDN yang menunjuk commit tidak ditemukan dengan file lokal, setelah pemeriksaan visual.
2. Telusuri halaman yang memuat `assets/js/dekeku.js` dan tentukan apakah `config.json` memang dibutuhkan atau modul tersebut sudah tidak dipakai.
3. Pisahkan konfigurasi API preview dari API produksi sebelum mengaktifkan fungsi data atau operasi tulis.
4. Audit endpoint Google Apps Script dan alur RSVP; pastikan data contoh tidak tercampur dengan data pengguna.
5. Pastikan Worker pembayaran benar-benar menggunakan sandbox dan tidak menimbulkan transaksi nyata.
6. Ganti URL kalender HTTP menjadi HTTPS setelah daftar template dan parameter acara diverifikasi.
7. Uji seluruh URL aset eksternal dari browser, termasuk status HTTP, console, network, dan tampilan ponsel/desktop.
8. Pertahankan fallback font dan penanganan kegagalan untuk layanan eksternal yang tidak kritis.

## 5. Batasan dan status audit

- Pemeriksaan dilakukan terhadap kode dan referensi yang dapat dicari pada repository GitHub.
- Dua commit yang digunakan pada URL stylesheet eksternal tidak ditemukan melalui GitHub API.
- File stylesheet lokal ditemukan di repository demo.
- Tidak dilakukan request yang menulis data RSVP, mengubah data repository, membuat pembayaran, atau mengirim pesan WhatsApp.
- Belum dilakukan pengujian browser menyeluruh untuk seluruh 130 template.
- Belum dipastikan status HTTP seluruh URL CDN, font, gambar, API, dan layanan pihak ketiga.
- Tidak ada file website atau konfigurasi yang diubah selama audit ini.

**Kesimpulan:** repository demo memiliki ketergantungan eksternal yang cukup luas. Temuan paling konkret adalah referensi stylesheet ke commit yang tidak ditemukan, ketergantungan konfigurasi `config.json` pada modul lama, dan risiko preview mengarah ke API produksi. Selesaikan ketiga hal tersebut sebelum menganggap integrasi eksternal siap untuk website pengganti produksi.
