# Catatan Audit Tema Template

- **Repository:** `wahyuajismustofa30/demo`
- **Branch:** `main`
- **Commit audit statis awal:** `f41d30202d6dd9191cbf31a6b672c8a65fbeb0f2`
- **Commit preview saat audit runtime:** `0e6895cfca89758f1c6a290e5ef3cb3d54ae5908`
- **Tanggal audit:** 2 Januari 2027
- **Jenis audit:** pemeriksaan statis seluruh halaman HTML dan pengujian runtime browser melalui Chrome Android + ADB.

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

Karena itu, hasil audit ini **belum dapat digunakan untuk menyatakan semua tema bebas error**.

## Hasil audit runtime browser

Pengujian dilakukan pada preview `https://demo.dekeku.my.id/` menggunakan Samsung Galaxy A05, Chrome 159.0.8154.112, ADB melalui Termux, dan Chrome DevTools Protocol.

- Seluruh **130 URL tema** dari `data/produk.json` dibuka secara berurutan.
- Tercatat **56 kejadian Console error/exception** dengan tiga jenis pesan unik.
- Tercatat **223 respons HTTP berstatus 4xx/5xx**. Angka ini adalah jumlah kejadian respons, bukan jumlah file unik.
- Tercatat **279 kejadian Network.loadingFailed**. Banyak di antaranya berstatus `net::ERR_ABORTED` karena halaman berikutnya dibuka sebelum semua request halaman sebelumnya selesai; angka ini tidak boleh dianggap sebagai 279 kerusakan server.

### Error yang berhasil ditelusuri

1. **Modul runtime undangan premium tidak ditemukan (404).**
   - URL gagal: `/assets/js/undangan-dekeku.js`.
   - Semua 13 halaman kategori pernikahan/premium mengimpor modul tersebut.
   - Akibat lanjutannya, `assets/js/undangan-premium/template.js` mengakses `window.dekeku_tmp.set.undangan` pada baris pertama dan memunculkan TypeError: *Cannot read properties of undefined (reading 'set')*.
   - Perlu memastikan file runtime yang benar dari repository sumber sebelum memulihkannya.

2. **Data contoh tamu khitan tidak ditemukan (404).**
   - URL gagal: `/assets/data/preview-tamu-khitan.json`.
   - `assets/js/khitan-1.js` memanggil file tersebut saat inisialisasi.
   - Seluruh 56 halaman kategori khitan/standar memuat `khitan-1.js`; kegagalan ini memunculkan Console error *Gagal mengambil data*.
   - Perlu menambahkan data contoh yang sesuai struktur yang dibaca skrip, atau mengubah pemanggilan hanya setelah dipastikan kebutuhan preview-nya.

3. **SyntaxError pada konfigurasi cover tema `aisyah-farhan`.**
   - Lokasi: `template/pernikahan/premium/aisyah-farhan/index.html`, sekitar baris 1891–1892.
   - String HTML untuk properti `desktop` dan `mobile` memiliki tanda kutip atribut `src` yang tidak di-escape sebelum atribut `alt`.
   - Browser melaporkan *Uncaught SyntaxError: Unexpected identifier 'alt'*.
   - Perbaikan perlu meng-escape tanda kutip di dalam string JavaScript tersebut.

### Batas pengujian runtime

- Pengujian mencatat `console.error`, exception JavaScript, kegagalan request, dan respons HTTP 4xx/5xx.
- Navigasi dilakukan berurutan dengan jeda singkat; request yang terpotong saat berpindah tema dicatat terpisah dan tidak langsung dianggap sebagai error aset.
- Interaksi formulir, pengiriman RSVP, transaksi, audio, dan tombol eksternal tidak dijalankan.
- Tidak ada file kode website yang diubah selama audit ini.

## Rekomendasi tindak lanjut

1. Konfirmasi tanggal, jam mulai, dan jam selesai untuk tautan kalender `bulan-bintang`.
2. Validasi CSS dan JavaScript, lalu uji seluruh tema di browser.
3. Catat error runtime berdasarkan nama tema, file, gejala, dan langkah reproduksi.
4. Jangan mengubah file template sebelum sumber error dan perbaikannya jelas.

## Perbaikan error runtime — 2 Januari 2027

Perbaikan diterapkan pada branch `main` dalam commit `e1d6ca42af02652d86950873fa6b89a97aaa0cfa`.

1. **Runtime undangan premium**
   - Menambahkan `assets/js/undangan-dekeku.js` dari repository sumber `wahyuajismustofa30/dekeku-undangan` branch `main`.
   - SHA blob sama dengan sumber: `ea4a334a396c364e5ef518f8f68685dc0c706259`.
   - Modul ini mengimpor core runtime dari CDN jsDelivr pada commit yang dipatok. Tidak ditemukan referensi Google Apps Script atau kredensial tertanam di file tersebut.
2. **Data preview khitan**
   - Menambahkan `assets/data/preview-tamu-khitan.json` dengan data contoh sintetis, bukan menyalin nama/isi dari data tamu sebelumnya.
   - Bentuk data mengikuti pemanggilan `data.tamu` yang dibaca oleh `assets/js/khitan-1.js`.
3. **SyntaxError Aisyah–Farhan**
   - Memperbaiki escaping tanda kutip penutup atribut `src` pada string HTML cover desktop dan mobile di `template/pernikahan/premium/aisyah-farhan/index.html`.

### Verifikasi setelah perbaikan

- JSON preview: berhasil diparse.
- `assets/js/khitan-1.js`: pemeriksaan sintaks berhasil.
- `assets/js/undangan-premium/template.js`: pemeriksaan sintaks berhasil.
- `assets/js/undangan-dekeku.js`: pemeriksaan sintaks berhasil setelah deklarasi import/export dinormalisasi untuk parser.
- Inline script tema Aisyah–Farhan: pemeriksaan sintaks berhasil.
- Pemeriksaan runtime browser ulang **belum dilakukan**. Reverse-agent Termux yang diperlukan untuk ADB sedang offline saat verifikasi ini, sehingga belum dapat dipastikan bahwa seluruh error Console dan HTTP 404 telah hilang di preview.

## Audit lanjutan JavaScript undangan — 2 Januari 2027

### Temuan dan perbaikan

Pemeriksaan lanjutan mencakup runtime bersama dan skrip tema pernikahan.

1. **Entry point tema pernikahan standar**
   - 61 halaman tema standar mengimpor `/assets/js/undangan-dekeku-standar.js`.
   - File tersebut sekarang tersedia sebagai modul kompatibilitas yang mengekspor ulang `dekeku` dan `init` dari `undangan-dekeku.js`.
   - Ekspor yang dibutuhkan sudah diverifikasi pada modul sumber.
2. **Runtime undangan standar/premium**
   - `assets/js/undangan-dekeku.js`: alert dibuat aman ketika elemen pendukung tidak ada, tanggal komentar invalid ditampilkan sebagai tanda strip, nilai dinamis pada atribut HTML di-escape, dan penghitung proses selalu dikurangi melalui `finally`.
   - `assets/js/standar.js`: target smooth-scroll divalidasi, elemen alert dan YouTube diperiksa sebelum digunakan, serta countdown berhenti jika tanggal tidak valid.
   - `assets/js/form/github.js`: kesalahan parsing respons JSON ditangani, konfigurasi data diperiksa sebelum menyatakan sukses, validasi checkbox/radio grup diperbaiki, dan formulir baru di-reset setelah server mengembalikan hasil sukses yang dapat diterapkan.
   - `assets/js/form/localStorage.js`: skema dan data tersimpan divalidasi sebelum diproses.
   - `assets/js/undangan-premium/template.js`: fungsi pengiriman dummy tidak lagi melaporkan sukses palsu; handler pesan memvalidasi bentuk data dan memastikan konten yang dimuat berupa string.
3. **Komentar**
   - Renderer komentar hanya memproses pesan bertipe string agar data yang tidak sesuai bentuk tidak menghentikan seluruh proses render.

### Hasil uji statis dan jaringan

- Pemeriksaan sintaks Node.js: **6/6 file runtime bersama lulus**.
- Pemeriksaan sintaks Node.js: **15/15 file JavaScript khusus tema pernikahan lulus**.
- Halaman contoh pernikahan standar dan premium: HTTP 200.
- Runtime standar, runtime premium, handler form, dan stylesheet/skrip standar yang diperiksa: HTTP 200.
- Modul core dari CDN jsDelivr yang diimpor runtime: HTTP 200.
- URL entry point standar yang sebelumnya tercatat 404 kini mengembalikan HTTP 200 tanpa parameter tambahan; cache negatif sementara sudah tidak terlihat pada pemeriksaan terakhir.

### Batasan dan pekerjaan tersisa

- Pengujian Console browser dan interaksi nyata pada 74 halaman pernikahan belum dijalankan. Perangkat Termux yang terhubung menyediakan Node.js dan akses jaringan, tetapi tidak menyediakan executable Chromium; browser terhubung juga tidak tersedia untuk sesi pengujian ini.
- Sintaks lulus tidak membuktikan seluruh handler bekerja pada DOM setiap tema.
- Backend pengiriman RSVP/komentar belum dinyatakan siap. Kontrak API yang cocok untuk seluruh operasi template belum diverifikasi. Pada runtime premium lama, pengiriman tetap dinyatakan belum tersedia dan tidak boleh dianggap tersimpan.
- Validasi origin pada listener `postMessage` premium masih menggunakan pemeriksaan domain utama yang mengizinkan subdomain terkait. Daftar origin pengirim yang sah belum ditemukan di repository, sehingga pembatasan lebih ketat belum diterapkan. Pemakaian `document.write` masih perlu ditinjau setelah asal pesan yang benar dipastikan.
- Pengujian visual, responsivitas, audio, RSVP, komentar, dan pengiriman ke backend masih tertunda.

**Kesimpulan:** temuan sintaks pada file runtime dan tema yang diuji telah bersih. Status seluruh 74 halaman belum dapat dinyatakan bebas error sampai pengujian browser dan kontrak backend diselesaikan.

## Pembaruan audit runtime browser — 2 Januari 2027

Pengujian lanjutan dilakukan melalui Chrome Android 159.0.8154.112 pada Samsung Galaxy A05, menggunakan ADB dan Chrome DevTools Protocol. Seluruh 74 halaman undangan pernikahan dibuka dalam beberapa batch: 13 premium dan 61 standar. Setiap halaman diamati untuk Console error, exception JavaScript, dan respons HTTP gagal. Pengamatan singkat per halaman ini bukan pengujian network-idle atau uji interaksi penuh.

### Temuan baru

1. **Konfigurasi preview tidak tersedia**
   - `https://demo.dekeku.my.id/config.json` mengembalikan HTTP 404; `config.json` juga tidak ada pada branch `main`.
   - Runtime core yang dipakai dari CDN, `assets/js/core/initConfig.js`, mengembalikan `null` ketika konfigurasi tidak ditemukan.
   - `assets/js/core/gtag.js` kemudian membaca `_dekeku.repo.googleAnalitik` tanpa memeriksa apakah `_dekeku.repo` bernilai `null`.
   - Console menampilkan `Cannot read properties of null (reading 'googleAnalitik')` pada tema premium dan standar. Ini satu akar masalah konfigurasi bersama, bukan 74 bug tema yang berbeda.
   - Karena error terjadi pada pemanggilan `initDekeku()`, proses inisialisasi lanjutan undangan dapat terhenti sebelum data seller, RSVP, dan komentar selesai disiapkan.

2. **Font Graphik tidak tersedia**
   - Request untuk `assets/fonts/graphik-medium.woff2`, `graphik-regular.woff2`, dan `graphik-semibold.woff2` mengembalikan HTTP 404.
   - Varian `.woff` dan `.ttf` juga tercatat gagal pada sebagian halaman.
   - Direktori `assets/fonts/` tidak ditemukan pada repository demo maupun repository sumber `dekeku` yang diperiksa.
   - Ini masalah aset bersama, bukan kesalahan fungsi JavaScript.

### Batasan dan keputusan keamanan

- Semua 74 URL berhasil dikunjungi melalui Chrome dalam batch. Pengujian satu proses panjang terhenti saat proses Chrome berakhir; pengujian dilanjutkan per batch dan tab katalog dipulihkan setelahnya.
- Uji interaksi RSVP, komentar, dan pengiriman data **tidak dijalankan**. Kontrak backend pengiriman belum diverifikasi, sehingga tidak ada pengiriman atau perubahan data yang dicoba.
- `config.json` belum ditambahkan. Menambahkannya dapat mengaktifkan pemuatan data dan jalur pengiriman formulir; konfigurasi serta kontrak API perlu dipastikan lebih dulu agar preview tidak tersambung ke penyimpanan yang salah.
- Tidak ada file website yang diubah dalam sesi audit browser ini.

**Kesimpulan:** 74 halaman pernikahan telah dikunjungi dan diperiksa melalui browser. Temuan runtime utama saat ini adalah konfigurasi preview yang hilang dan aset font yang tidak tersedia. Status RSVP/komentar dan fungsi interaktif belum dapat dinyatakan lulus sampai konfigurasi preview dan kontrak backend diselesaikan.


## Pengujian ulang tema premium: Laras–Rafi (2 Januari 2027)

- Pengujian dilakukan pada Chrome Android melalui ADB pada perangkat Samsung Galaxy A05.
- Tombol **Buka Undangan** berhasil ditekan melalui input ADB; sampul tertutup dan konten undangan tampil.
- Scroll dilakukan bertahap hingga posisi paling bawah: tinggi dokumen 9.491 px, viewport 770 px, 17 posisi scroll, posisi akhir 8.720 px.
- 154 gambar dengan atribut `src` diperiksa; tidak ditemukan gambar rusak.
- Satu error Console tercatat: HTTP 404 untuk `/config.json`. Ini konfigurasi preview yang belum tersedia, bukan aset khusus tema.
- Tidak ada pengiriman RSVP, buku tamu, atau data hadiah.
- Ditemukan kondisi `if (kadoWrapper)` yang selalu bernilai true karena `kadoWrapper` adalah objek jQuery, termasuk saat elemen tidak ditemukan. Pada tema ini jumlah `.kado-wrapper` adalah 0, sehingga polling hadiah setiap 500 ms berjalan tanpa pernah dibutuhkan.
- Perbaikan pada `template/pernikahan/premium/laras-rafi/js/tema.js`: kondisi diubah menjadi `if (kadoWrapper.length)` agar polling hanya dibuat ketika wrapper memang tersedia.
- Perubahan sudah ada di branch `main`. Saat verifikasi, preview masih menyajikan versi JavaScript lama; perilaku perbaikan di preview belum dapat dinyatakan lolos sampai file terbaru tersedia.
- Pengujian navigasi, galeri, audio, dan formulir belum dianggap selesai.
## Verifikasi lanjutan preview Laras–Rafi (2 Januari 2027)

Pemeriksaan dilakukan kembali setelah GitHub Pages menyelesaikan deployment commit terbaru.

- Preview kini menyajikan file tema dengan kondisi `if (kadoWrapper.length)`. Pemeriksaan sintaks JavaScript menggunakan Node.js lulus.
- Halaman merespons HTTP 200. Tombol pembuka undangan berhasil dijalankan; fungsi `startTheJourney()` menutup dan menghapus lapisan top cover.
- Scroll ulang menggunakan perilaku instan karena scroll default halaman memakai animasi smooth. Pengujian mencapai posisi bawah 8.850 px dari tinggi dokumen 9.346 px, dengan 23 posisi scroll yang teramati.
- Ada 155 elemen gambar. Satu elemen adalah placeholder logo dengan atribut `src` kosong; 154 gambar lainnya tidak menunjukkan kegagalan pemuatan.
- Galeri foto berhasil dibuka melalui LightGallery dan ditutup kembali. Gambar pertama yang diuji tampil pada modal.
- Runtime audio memiliki konfigurasi sumber Jukehost dan membuat objek audio. Namun, pada saat pemeriksaan audio berada dalam keadaan paused; uji ini belum membuktikan musik benar-benar terdengar pada perangkat. Status audio belum dinyatakan lulus atau gagal.
- Ditemukan dua formulir: `weddingGiftForm` dan `weddingWishForm`. Tidak ditemukan formulir RSVP terpisah. Tidak ada formulir yang dikirim.
- Tombol komentar lanjutan memakai `data-template` kosong. Runtime `postData()` yang tersedia merupakan stub yang tidak mengirim data, sehingga buku tamu belum dapat dianggap terhubung ke backend.
- Pemeriksaan ulang tetap menemukan HTTP 404 untuk `/config.json`. Pada percobaan navigasi ulang berikutnya, Chrome juga melaporkan kegagalan DNS sementara; tidak ada exception JavaScript yang tertangkap pada interval pengamatan.
- Tidak ada perubahan kode tambahan pada tema ini dalam pemeriksaan lanjutan. Perbaikan polling hadiah tetap terpasang pada branch `main`.

**Status Laras–Rafi:** perbaikan polling dan galeri terverifikasi; scroll sampai akhir terverifikasi. Musik, buku tamu/backend, konfigurasi preview, dan uji formulir tetap menjadi pekerjaan tertunda. Tema lain belum mulai diperiksa.
### Audit fungsi khusus Laras–Rafi

- `init_love_story()` memiliki guard pada `.story-chitra__slider-wrap`; selector tidak ditemukan pada DOM tema ini, sehingga inisialisasi slider tidak dijalankan dan tidak menimbulkan exception.
- `toggleGift()` dan handler `#moreGifts` / `#toggleWrap` tidak memiliki elemen target pada DOM tema ini. Tidak ada UI hadiah tambahan yang dapat diuji pada halaman ini.
- Guard `.kado-wrapper.length` yang telah diperbaiki mencegah interval polling dibuat saat wrapper hadiah tidak ada.
- Plugin jQuery dan Slick tersedia pada halaman. Tidak ditemukan exception JavaScript pada interval uji galeri dan pemeriksaan DOM.
