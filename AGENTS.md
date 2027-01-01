# Instruksi Pengembangan Website

## Tujuan
Repo ini tempat pengembangan SEMENTARA. Hasil akhir dipindahkan dan
di-deploy dari repo lain. Satu proyek dalam satu waktu.
Catat nama proyek, status, dan repo tujuan di `README.md`.

## Preview
- https://demo.dekeku.my.id/ (GitHub Pages, branch `main`, folder root)
- Push ke `main` langsung mengubah preview.

## Aturan perubahan
- Kerjakan hanya yang diminta, periksa file terkait lebih dulu, dan
  jangan menulis ulang tanpa perlu.
- Jangan menentukan nama atau merek secara sepihak.
- Default HTML, CSS, JavaScript biasa (preview hanya file statis).
  Framework, build tool, dependensi, atau backend perlu persetujuan.
- Tampilan responsif, HTML semantik, label jelas, dan bisa dipakai
  dengan keyboard dengan fokus terlihat.

## Agar mudah dipindahkan
- Gunakan path relatif.
- Jangan menulis domain demo atau URL repo ini di kode website.

## Keamanan
- Repo dan preview bersifat publik. Anggap semua file, termasuk
  `AGENTS.md` dan `README.md`, bisa dibaca siapa saja.
- Jangan masukkan rahasia atau data pribadi/klien.
- Jika rahasia telanjur ter-commit, segera laporkan agar dicabut/diganti.
- Pasang `<meta name="robots" content="noindex">` di setiap halaman.
  Ini tidak membuat halaman menjadi privat.
- Jangan ubah `CNAME` atau pengaturan Pages tanpa persetujuan.

## Git dan verifikasi
- Ambil perubahan terbaru sebelum bekerja.
- Commit dan push ke `main` hanya jika diminta pemilik.
- Jangan force push. Tulis pesan commit yang jelas.
- Uji interaksi serta tampilan ponsel dan desktop.
- Setelah push, periksa preview. Jika belum bisa diperiksa, katakan
  begitu; jangan menyatakan deployment berhasil.
- Laporkan file yang berubah, hasil uji, dan status preview.

## Pindah ke repo tujuan
- Jangan salin `.git`, `CNAME`, dan `AGENTS.md`.
- Hapus `noindex`, sesuaikan domain, metadata, `README.md`, dan tautan.
- Uji ulang di URL tujuan.

## Ganti proyek
- Hanya atas persetujuan pemilik, setelah hasil lama terbukti berjalan
  di repo tujuan.
- Beri tag pada versi terakhir dan push tag tersebut, lalu hapus file
  proyek saja. Pertahankan `CNAME` dan `AGENTS.md`.
