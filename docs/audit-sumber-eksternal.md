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

### 1.1 Referensi stylesheet eksternal — sudah diperbaiki

Sebelumnya enam template premium memakai URL jsDelivr ke repository `dekeku-undangan` dengan dua commit yang tidak ditemukan oleh GitHub API:

- `b2252b4b6ea6172aa56611df2ee556977ed39e17` untuk `universal.css`
- `8a7798fd5c88d3ed9dff87aca43e6415e10aca01` untuk `global.css`

Kedua stylesheet tersedia secara lokal di repository demo. Pada 2 Januari 2027, referensi di enam template berikut diubah menjadi path relatif ke file lokal:

- `template/pernikahan/premium/dea-habib/index.html`
- `template/pernikahan/premium/citra-dimas/index.html`
- `template/pernikahan/premium/hana-akbar/index.html`
- `template/pernikahan/premium/ayu-daffa/index.html`
- `template/pernikahan/premium/dinda-ahmad/index.html`
- `template/pernikahan/premium/laras-rafi/index.html`

Path yang digunakan:

- `../../../../assets/css/universal.css`
- `../../../../assets/css/global.css`

Dengan demikian, keenam halaman tidak lagi memerlukan CDN jsDelivr untuk dua stylesheet bersama tersebut. Ini menghilangkan ketergantungan pada commit eksternal yang tidak ditemukan.

**Verifikasi:** file CSS lokal ditemukan di repository. Keenam HTML diperiksa ulang untuk memastikan kedua path relatif tercantum dan URL commit lama tidak lagi digunakan. Pengujian visual/browser pada keenam template masih perlu dilakukan; perubahan path saja belum membuktikan kesetaraan tampilan.

### 1.2 Konfigurasi runtime tidak ditemukan di root repository

`assets/js/core/initConfig.js` meminta `/config.json` dari origin website. File `config.json` tidak ditemukan di branch `main`.

Fungsi tersebut menampilkan pesan konfigurasi gagal dan mengembalikan `null` ketika file tidak tersedia. Pada jalur modul lama, `assets/js/dekeku.js` memanggil `initConfig()` lalu `assets/js/core/gtag.js` membaca `_dekeku.repo.googleAnalitik` tanpa pemeriksaan null. Jika konfigurasi tidak tersedia dan jalur tersebut dijalankan, inisialisasi analitik berpotensi melempar error.

**Status pemakaian pada website utama demo:** pencarian referensi HTML menemukan halaman utama memuat `js/main.js`, sedangkan modul lama berada pada `assets/js/main.js` dan mengimpor `assets/js/dekeku.js`. Pencarian tidak menemukan pemanggilan `assets/js/main.js`, `assets/js/dekeku.js`, `assets/js/dekeku-standalone.js`, atau `assets/js/dekekuVar.js` dari halaman website utama. Template khitan yang ditemukan memuat `assets/js/khitan-1.js`, bukan modul runtime DEKEKU lama tersebut.

**Kesimpulan sementara:** risiko `config.json` dan API produksi berlaku jika modul lama dipakai oleh halaman lain atau diaktifkan kemudian; belum ada bukti statis bahwa modul tersebut dipanggil oleh halaman website utama demo saat ini. Pencarian GitHub adalah pemeriksaan referensi kode, bukan uji runtime browser.

### 1.3 Google Apps Script — tidak lagi digunakan

Pemilik proyek mengonfirmasi bahwa Google Apps Script sudah tidak digunakan lagi.

Referensi lama masih ditemukan di `assets/js/khitan-1.js`, yang berisi request RSVP ke endpoint Google Apps Script, serta pada beberapa file data JSON template premium yang mendeklarasikan URL serupa. Keberadaan kode dan deklarasi tersebut **tidak berarti layanan masih digunakan**.

**Status:** layanan dinyatakan tidak digunakan. Audit ini tidak mengirim request ke endpoint tersebut. Referensi kode lama masih tertinggal dan perlu diperlakukan sebagai kode legacy sampai dipastikan apakah masih diperlukan untuk kompatibilitas template.

**Tindak lanjut:** jangan aktifkan kembali request tersebut. Pembersihan kode hanya dilakukan setelah seluruh template terkait diperiksa agar tidak merusak fungsi lain.

### 1.4 API DEKEKU dan alamat pengembangan

Kode lama menggunakan:

- API produksi: `https://api.dekeku.my.id`
- API lokal: `http://127.0.0.1:8787`

Referensi ditemukan pada `assets/js/dekeku.js`, `assets/js/utils/getEnvironment.js`, dan bundle `assets/js/dekeku-standalone.js`. `assets/js/dekeku.js` dan bundle menentukan mode pengembangan hanya untuk hostname `localhost` dan `127.0.0.1`; hostname preview akan dipetakan ke API produksi jika modul itu dijalankan. `getEnvironment.js` juga memiliki hostname ngrok sebagai pengembangan, tetapi tetap mengarahkan hostname lain ke API produksi.

Modul tersebut menyediakan akses data, sesi pengguna, dan operasi repository. Contohnya, modul form dan commit menggunakan `_dekeku.urlApi` untuk request POST.

**Status pemakaian:** pencarian referensi halaman website utama tidak menemukan pemanggilan entrypoint lama (`assets/js/main.js`, `assets/js/dekeku.js`, `assets/js/dekeku-standalone.js`, atau `assets/js/dekekuVar.js`). Halaman utama saat ini memuat `js/main.js` yang berbeda. Karena itu, belum ada bukti statis bahwa preview website utama sedang mengirim request ke API produksi melalui modul ini.

**Risiko bersyarat:** jika entrypoint lama digunakan oleh halaman lain atau diaktifkan kembali di preview, hostname demo akan memilih API produksi. Ini berpotensi mencampurkan data uji dan data produksi.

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
2. Pertahankan status modul runtime lama sebagai belum dipakai oleh website utama berdasarkan pencarian referensi statis; verifikasi ulang bila halaman baru mengimpor modul tersebut.
3. Jika modul runtime lama akan diaktifkan kembali, sediakan konfigurasi runtime yang valid dan pisahkan endpoint API preview dari API produksi sebelum mengaktifkan fungsi data atau operasi tulis.
4. Google Apps Script sudah tidak digunakan menurut konfirmasi pemilik proyek. Tinjau dan bersihkan referensi legacy setelah memastikan tidak ada template yang masih bergantung padanya.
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
- Tidak ada file website atau konfigurasi runtime yang diubah selama audit ini.
- Pencarian referensi statis tidak menemukan entrypoint runtime DEKEKU lama pada halaman website utama; hasil ini belum menggantikan uji browser/runtime.

**Kesimpulan:** referensi dua stylesheet bersama pada enam template premium sudah dialihkan ke file lokal. Ketergantungan eksternal lain tetap perlu ditinjau, terutama konfigurasi `config.json` pada modul lama, kemungkinan preview mengarah ke API produksi, sisa referensi Google Apps Script yang sudah tidak digunakan, dan Worker pembayaran. Pengujian browser menyeluruh tetap diperlukan sebelum website dianggap siap untuk menggantikan situs produksi.
