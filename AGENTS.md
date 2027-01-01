# Instruksi Pengembangan Website

## Tujuan
Repo ini tempat pengembangan SEMENTARA. Hasil akhir dipindahkan dan
di-deploy dari repo lain. Kerjakan satu proyek website dalam satu waktu.

## Preview
- URL: https://demo.dekeku.my.id/ (GitHub Pages, branch `main`, folder root)
- Push ke `main` langsung mengubah preview.

## Teknologi
- Default HTML, CSS, JavaScript biasa. Preview hanya mendukung file statis.
- Jika proyek butuh backend atau build tool, jelaskan dan minta persetujuan.

## Agar mudah dipindahkan
- Gunakan path relatif untuk aset dan tautan internal.
- Jangan menulis domain demo atau URL repo ini di dalam kode website.
- `CNAME` dan `AGENTS.md` milik repo ini, jangan ikut dipindahkan.
- Catat dependensi dan kebutuhan konfigurasi di `README.md`.

## Keamanan
- Repo dan preview bersifat publik. Dilarang memasukkan password, token,
  API key, atau data pribadi/klien. Gunakan data contoh.
- Pasang `<meta name="robots" content="noindex">` di setiap halaman.
- Jangan ubah `CNAME` atau pengaturan Pages tanpa persetujuan.

## Alur kerja
1. Periksa file terkait, lalu kerjakan hanya yang diminta.
2. Uji interaksi, tampilan ponsel dan desktop, serta akses keyboard.
3. Pakai pesan commit yang menjelaskan perubahan.
4. Verifikasi preview. Jangan nyatakan berhasil sebelum diperiksa.
5. Laporkan file yang berubah, hasil uji, dan status preview.

## Saat dipindahkan ke repo tujuan
- Salin hanya file website.
- Hapus `noindex`, sesuaikan domain, metadata, dan tautan.
- Uji ulang di URL tujuan.

## Mengganti proyek
Kosongkan repo hanya atas persetujuan pemilik, setelah hasil lama
dipastikan sudah dipindahkan.
