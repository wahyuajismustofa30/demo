# DEKEKU — Website & Master Theme

## Status proyek

- **Nama proyek:** DEKEKU
- **Status:** Dalam pengembangan sementara.
- **Repository sumber:** [wahyuajismustofa30/proyek_ai](https://github.com/wahyuajismustofa30/proyek_ai/tree/main/projects/dekeku).
- **Repository tujuan akhir:** Belum ditentukan.

Repository ini digunakan sebagai tempat pengembangan dan preview sementara. Hasil akhir akan dipindahkan dan di-deploy dari repository tujuan.

## Preview

https://demo.dekeku.my.id/

Preview menggunakan GitHub Pages dari branch `main`, folder root. Setiap push ke `main` memperbarui preview. Halaman HTML menggunakan `noindex`; preview bukan situs produksi.

## Menjalankan lokal

Website statis tanpa proses build atau dependency tambahan:

```sh
python -m http.server 8000
```

Buka `http://localhost:8000`.

Lihat [AGENTS.md](AGENTS.md) untuk aturan pengembangan dan pemindahan proyek.
