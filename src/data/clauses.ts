export interface Clause {
  id: string;
  no: string;
  title: string;
  what: string;
  risk: string;
  action: string;
  scenario: string;
}

export const clauses: Clause[] = [
  {
    id: 'c1',
    no: '01',
    title: 'Lingkup pekerjaan dan batas tanggung jawab',
    what: 'Daftar pekerjaan yang kamu kerjakan, dan yang tidak kamu kerjakan. Sering ditulis sebagai lampiran lingkup, bukan di badan kontrak.',
    risk: 'Lingkup abu-abu adalah sumber kehilangan margin terbesar. Pekerjaan yang "sudah pasti termasuk" tapi tidak tertulis akan kamu kerjakan gratis.',
    action: 'Baca lampiran lingkup kalimat per kalimat. Buat daftar eksplisit apa yang TIDAK termasuk, kirim ke pemberi tugas untuk dikonfirmasi tertulis sebelum tanda tangan.',
    scenario:
      'Kontrak menyebut "pekerjaan finishing lantai". Kamu menganggap itu keramik. Ternyata owner menganggap termasuk screed, waterproofing, dan plint. Selisih 3 minggu kerja.',
  },
  {
    id: 'c2',
    no: '02',
    title: 'Nilai kontrak, harga satuan, dan cara pembayaran',
    what: 'Berapa nilainya, dengan harga satuan atau lump sum, dan kapan kamu dibayar.',
    risk: 'Kontrak lump sum dengan gambar yang belum final adalah jebakan. Volume bertambah tapi nilai tetap.',
    action: 'Untuk lump sum, pastikan gambar sudah for construction. Untuk harga satuan, pastikan cara pengukuran disepakati tertulis, termasuk cara hitung bukaan dan pekerjaan kecil.',
    scenario:
      'Termin 1 dibayar setelah progres 25 persen, tapi verifikasi butuh 30 hari. Kamu harus membiayai 3 bulan kerja dari kas sendiri.',
  },
  {
    id: 'c3',
    no: '03',
    title: 'Waktu pelaksanaan dan denda keterlambatan',
    what: 'Tanggal mulai, durasi, dan berapa denda per hari kalau kamu terlambat.',
    risk: 'Denda biasanya 1 per mil per hari dari nilai kontrak, dengan cap 5 sampai 10 persen. Untuk kontrak 10 miliar, itu 10 juta per hari.',
    action: 'Hitung ulang durasi dengan produktivitas nyata, bukan asumsi optimis. Identifikasi jalur kritis dan pekerjaan yang bergantung pada pihak lain.',
    scenario:
      'Kamu terlambat 40 hari karena gambar revisi. Denda berjalan 10 juta per hari. Kalau kamu tidak punya catatan tanggal terima gambar, klaim EOT kamu kalah.',
  },
  {
    id: 'c4',
    no: '04',
    title: 'Extension of time (EOT) dan klaim',
    what: 'Mekanisme perpanjangan waktu ketika keterlambatan bukan karena kamu.',
    risk: 'Hak EOT hampir selalu punya batas waktu pemberitahuan. Lewat 7 atau 14 hari, hak itu hilang meskipun kejadiannya nyata.',
    action: 'Buat notifikasi tertulis dalam 7 hari sejak kejadian, bukan setelah kamu sadar akan terlambat. Lampirkan bukti: foto, laporan harian, surat, kondisi cuaca.',
    scenario:
      'Hujan deras 2 minggu menghentikan pengecoran. Kamu baru mengajukan klaim saat proyek selesai. Kontrak mensyaratkan notifikasi 14 hari. Klaim ditolak sepenuhnya.',
  },
  {
    id: 'c5',
    no: '05',
    title: 'Variation order dan pekerjaan tambah kurang',
    what: 'Cara mengajukan dan menyetujui perubahan lingkup beserta nilainya.',
    risk: 'Instruksi lisan adalah sumber sengketa paling umum. Kamu mengerjakan, owner lupa, dan tidak ada bukti.',
    action: 'Semua instruksi dikonfirmasi tertulis di hari yang sama. Ajukan VO sebelum dikerjakan, bukan sesudah. Simpan semua email dalam satu folder per proyek.',
    scenario:
      'Atasan owner minta tambah 20 meter pagar di lokasi. Kamu kerjakan, 80 juta. Saat pembayaran, owner bilang itu termasuk lingkup. Tidak ada instruksi tertulis.',
  },
  {
    id: 'c6',
    no: '06',
    title: 'Retensi dan jaminan pemeliharaan',
    what: 'Potongan nilai pembayaran yang ditahan sampai masa pemeliharaan selesai, biasanya 5 persen.',
    risk: 'Retensi adalah uang kamu yang ditahan pihak lain. Kalau dokumen penutup tidak lengkap, pencairan bisa tertunda bertahun.',
    action: 'Catat tanggal mulai masa pemeliharaan, durasi, dan tanggal retensi harus dicairkan. Siapkan dokumen penutup sejak jauh hari, bukan saat menagih.',
    scenario:
      'Retensi 5 persen dari 10 miliar adalah 500 juta. Tertahan 2 tahun karena punch list tidak ditutup. Itu biaya modal yang tidak pernah kamu hitung.',
  },
  {
    id: 'c7',
    no: '07',
    title: 'Penalti dan biaya yang dibebankan balik',
    what: 'Biaya yang bisa dibebankan ke kamu karena kelalaian, kerusakan, atau pekerjaan pihak lain yang harus diperbaiki.',
    risk: 'Back charge sering muncul tanpa pemberitahuan, langsung dipotong dari termin berikutnya.',
    action: 'Minta pemberitahuan tertulis sebelum ada potongan. Verifikasi apakah kerusakan benar disebabkan pekerjaanmu. Simpan bukti kondisi saat kamu menyerahkan area.',
    scenario:
      'Kontraktor lain merusak pekerjaanmu. Owner memperbaiki dan membebankan biayanya ke kamu karena tidak ada serah terima area yang jelas.',
  },
  {
    id: 'c8',
    no: '08',
    title: 'Pemutusan kontrak dan force majeure',
    what: 'Kondisi di mana kontrak bisa diakhiri sepihak, dan apa akibatnya.',
    risk: 'Kontraktor sering tidak membaca bagian ini. Pemutusan bisa terjadi karena keterlambatan yang sebenarnya disebabkan pihak lain.',
    action: 'Pahami pemicu pemutusan dan prosedur pemberitahuannya. Pastikan kamu punya hak atas pekerjaan yang sudah dilaksanakan dan material yang sudah dibeli.',
    scenario:
      'Proyek dihentikan owner karena masalah pembiayaan. Kontraktor sudah membeli material 2 miliar. Tanpa klausul yang jelas, material itu jadi sengketa.',
  },
];
