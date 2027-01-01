# Instruksi Pengembangan Website

Dokumen ini menjadi pedoman untuk setiap perubahan website di repository ini.

## 1. Tujuan dan preview

- Website adalah demo statis DEKEKU.
- Preview hasil yang dipublikasikan: https://demo.dekeku.my.id/
- Repository: https://github.com/wahyuajismustofa30/demo
- File halaman utama: `index.html`.
- Hosting menggunakan GitHub Pages dari branch `main`.

Setelah perubahan dipublikasikan, periksa hasilnya melalui URL preview di atas. Jika GitHub Pages belum selesai memperbarui, laporkan bahwa preview masih menunggu deployment.

## 2. Teknologi

- Gunakan HTML, CSS, dan JavaScript biasa.
- Jangan menambahkan framework, package manager, build tool, atau dependensi tanpa kebutuhan yang jelas dan persetujuan pemilik repository.
- Utamakan struktur sederhana yang mudah dibaca dan dirawat.
- Gunakan bahasa Indonesia untuk teks antarmuka, kecuali ada kebutuhan khusus.

## 3. Aturan perubahan

- Kerjakan hanya fitur atau perbaikan yang diminta.
- Periksa isi file terkait sebelum mengubahnya.
- Pertahankan desain dan perilaku yang sudah berfungsi; hindari penulisan ulang yang tidak diperlukan.
- Pastikan tampilan responsif pada ponsel dan desktop.
- Gunakan elemen HTML semantik, label yang jelas, navigasi keyboard, dan indikator fokus yang terlihat.
- Jangan memasukkan password, token, API key, atau data rahasia ke dalam repository.
- Jangan mengubah atau menghapus file `CNAME`; file ini mengatur domain preview.
- Jangan mengubah konfigurasi GitHub Pages atau pengaturan repository tanpa persetujuan.

## 4. Pemeriksaan sebelum selesai

Setiap perubahan harus diperiksa setidaknya dengan langkah berikut:

1. Periksa ulang perubahan dan pastikan hanya file yang diperlukan yang berubah.
2. Pastikan HTML, CSS, dan JavaScript tidak memiliki kesalahan yang jelas.
3. Uji interaksi yang diubah, termasuk kondisi dasar dan tampilan responsif.
4. Setelah perubahan masuk ke branch `main`, buka https://demo.dekeku.my.id/ dan pastikan versi terbaru tampil.
5. Jika preview belum diperbarui atau tidak dapat diakses, jelaskan status tersebut. Jangan menyatakan deployment berhasil sebelum diverifikasi.

## 5. Alur kerja

1. Pahami permintaan dan periksa file yang relevan.
2. Sampaikan rencana singkat jika perubahan berdampak pada struktur atau perilaku website.
3. Lakukan perubahan sekecil mungkin.
4. Jalankan pemeriksaan yang relevan.
5. Laporkan file yang berubah, hasil pemeriksaan, dan status preview.

Perubahan yang berisiko menghapus data, mengganti konfigurasi hosting, atau mengubah domain harus mendapat persetujuan terlebih dahulu.
