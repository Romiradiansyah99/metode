# Metode

Contractor operating system. Alat kerja untuk kontraktor kecil yang ingin bekerja dengan standar GC besar.

Prototype v0.2. Enam modul, semua jalan di browser, tanpa backend. Data yang kamu isi tersimpan di browser sendiri.

## Latar belakang

Sembilan dari sepuluh kegagalan delivery proyek bukan soal teknis. Itu soal dokumen yang tidak pernah dibuat, urutan kerja yang tidak dipahami, dan kontrak yang ditandatangani tanpa dibaca.

Kontraktor yang lemah membuat MK jadi GC. MK yang lemah membuat client jadi GC. Akarnya sama: tidak ada metode yang bisa dipakai sambil bekerja.

## Modul

**Peta Submission** - 4 fase, 15 dokumen, 34 alasan penolakan. Siapa submit ke siapa, SLA hari, pemicu, dan cara memperbaiki setiap penolakan.

**Jadwal Submission** - Masukkan tanggal mulai kerja dan durasi program. 15 dokumen ditempatkan di titik yang benar dalam siklus proyek lalu dihitung jadi tanggal nyata: kapan mulai menyiapkan, kapan batas kirim, mana yang sudah lewat. Ekspor CSV. Centang tersimpan.

**Method Statement** - 14 template di 4 disiplin (struktur 5, arsitektur 3, MEP 4, sipil 2). Pilih aktivitas, keluar dokumen lengkap: urutan kerja, tenaga, alat, material, JSA, hold point QC, blok tanda tangan. Cetak jadi PDF 2 halaman.

**Baca Gambar** - 5 jenis gambar dan statusnya, 10 langkah membaca, 10 checklist wajib sebelum mulai kerja. Centang tersimpan.

**Kontrak 101** - 8 klausul yang paling sering membunuh kontraktor. Isi, risiko, langkah konkret, dan satu skenario nyata per klausul.

**Tenaga & Material** - Kalkulator tenaga dari volume kerja. 7 aktivitas, susunan kru, orang-hari, scaling 1-4 tim, jalur kritis pengadaan material.

## Stack

React 18 + TypeScript + Vite. Tanpa Tailwind, tanpa UI library. CSS custom properties, Lucide icons, Inter + JetBrains Mono.

Tidak ada backend, tidak ada database, tidak ada login. Data statis di `src/data/`, state pengguna di `localStorage`.

## Jalan lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build        # base path / untuk dev lokal
VITE_BASE=/metode/ node node_modules/vite/bin/vite.js build   # base path GitHub Pages
```

Deploy otomatis ke GitHub Pages lewat `.github/workflows/deploy.yml` setiap push ke `main`.

## Struktur

```
src/
  App.tsx                shell, nav, hash routing
  index.css              design system, semua styling
  lib/usePersisted.ts    localStorage state + aritmetika hari kerja
  data/
    types.ts             tipe bersama
    submissions.ts       4 fase x 15 dokumen
    timing.ts            posisi tiap dokumen dalam siklus proyek
    methods.ts           6 template inti
    methods-extra.ts     8 template tambahan
    clauses.ts           8 klausul kontrak
    drawings.ts          jenis gambar, langkah baca, checklist
  pages/
    HomePage.tsx
    SubmissionsPage.tsx
    CalendarPage.tsx
    MethodPage.tsx
    DrawingsPage.tsx
    ContractPage.tsx
    ResourcePage.tsx
```

## Yang belum ada

Ini prototype untuk menunjukkan bentuk dan alur. Yang belum:

- Isi method statement mencakup 14 aktivitas umum. Perlu diperluas dan dikalibrasi praktisi per disiplin.
- Angka produktivitas adalah basis perencanaan umum, belum dikalibrasi data lapangan proyek spesifik.
- Posisi tanggal tiap dokumen dalam `timing.ts` adalah asumsi praktik umum, bukan hasil studi.
- Belum ada ekspor jadwal ke format kalender atau Excel, baru CSV.
- Belum ada versi bahasa Inggris.
- Kontrak 101 bersifat edukatif, bukan nasihat hukum.

## Lisensi

MIT.
