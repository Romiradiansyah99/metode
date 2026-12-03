# Metode

Contractor operating system. Alat kerja untuk kontraktor kecil yang ingin bekerja dengan standar GC besar.

Prototype v0.1. Lima modul, semua jalan di browser, tanpa backend.

## Latar belakang

Sembilan dari sepuluh kegagalan delivery proyek bukan soal teknis. Itu soal dokumen yang tidak pernah dibuat, urutan kerja yang tidak dipahami, dan kontrak yang ditandatangani tanpa dibaca.

Kontraktor yang lemah membuat MK jadi GC. MK yang lemah membuat client jadi GC. Akarnya sama: tidak ada metode yang bisa dipakai sambil bekerja.

Metode menutup celah itu dengan lima modul yang dibuka di lokasi, bukan kursus yang selesai lalu dilupakan.

## Modul

**Peta Submission** - 4 fase, 15 dokumen, 34 alasan penolakan. Siapa submit ke siapa, SLA hari, pemicu, dan cara memperbaiki setiap penolakan.

**Method Statement** - 6 template di 4 disiplin. Pilih aktivitas, keluar dokumen lengkap: urutan kerja, tenaga, alat, material, JSA, hold point QC, blok tanda tangan. Cetak atau simpan PDF.

**Baca Gambar** - 5 jenis gambar dan statusnya, 10 langkah membaca, 10 checklist wajib sebelum mulai kerja.

**Kontrak 101** - 8 klausul yang paling sering membunuh kontraktor. Isi, risiko, langkah konkret, dan satu skenario nyata per klausul.

**Tenaga & Material** - Kalkulator tenaga dari volume kerja. 7 aktivitas, susunan kru, orang-hari, jalur kritis pengadaan material.

## Stack

React 18 + TypeScript + Vite. Tanpa Tailwind, tanpa UI library. CSS custom properties, Lucide icons, Inter + JetBrains Mono.

Tidak ada backend, tidak ada database, tidak ada login. Semua data statis di `src/data/`.

## Jalan lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
```

Output di `dist/`. Deploy ke GitHub Pages lewat workflow di `.github/workflows/deploy.yml`.

## Struktur

```
src/
  App.tsx              shell, nav, hash routing
  index.css            design system, semua styling
  data/
    submissions.ts     4 fase x 15 dokumen
    methods.ts         6 method statement template
    clauses.ts         8 klausul kontrak
    drawings.ts        jenis gambar, langkah baca, checklist
  pages/
    HomePage.tsx
    SubmissionsPage.tsx
    MethodPage.tsx
    DrawingsPage.tsx
    ContractPage.tsx
    ResourcePage.tsx
```

## Yang belum ada

Ini prototype untuk menunjukkan bentuk dan alur. Yang belum:

- Isi method statement masih untuk 6 aktivitas. Perlu diperluas ke disiplin lain dengan kalibrasi dari praktisi.
- Angka produktivitas adalah basis perencanaan umum, belum dikalibrasi dengan data lapangan proyek spesifik.
- Belum ada penyimpanan. Form method statement hilang saat halaman ditutup.
- Belum ada versi bahasa Inggris.
- Kontrak 101 bersifat edukatif, bukan nasihat hukum.

## Lisensi

MIT.
