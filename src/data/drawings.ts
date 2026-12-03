export interface DrawingType {
  code: string;
  name: string;
  purpose: string;
  issuedBy: string;
  status: string;
  use: string;
}

export const drawingTypes: DrawingType[] = [
  {
    code: 'A-01',
    name: 'Gambar desain / tender',
    purpose: 'Menjelaskan maksud desain. Skala dan detail belum cukup untuk dibangun.',
    issuedBy: 'Perencana / arsitek',
    status: 'Bukan untuk pelaksanaan',
    use: 'Dasar penyusunan penawaran dan shop drawing. Jangan dipakai untuk mengeksekusi di lapangan.',
  },
  {
    code: 'A-02',
    name: 'For construction (IFC)',
    purpose: 'Gambar yang sudah disetujui untuk dilaksanakan, hasil koordinasi semua disiplin.',
    issuedBy: 'Konsultan, disetujui owner',
    status: 'Untuk pelaksanaan',
    use: 'Ini acuan resmi lapangan. Kalau ada perbedaan dengan shop drawing, IFC menang kecuali disetujui lain.',
  },
  {
    code: 'A-03',
    name: 'Shop drawing',
    purpose: 'Detail hasil pengembangan kontraktor, dimensi lengkap, siap dieksekusi.',
    issuedBy: 'Kontraktor, disetujui konsultan',
    status: 'Untuk pelaksanaan setelah approved',
    use: 'Dipakai tukang di lapangan. Wajib approved sebelum dikerjakan.',
  },
  {
    code: 'A-04',
    name: 'As built drawing',
    purpose: 'Mencatat kondisi nyata setelah pembangunan selesai.',
    issuedBy: 'Kontraktor',
    status: 'Dokumen serah terima',
    use: 'Acuan maintenance dan renovasi di masa depan.',
  },
  {
    code: 'A-05',
    name: 'Coordinated / combined services drawing',
    purpose: 'Semua disiplin MEP dalam satu gambar, menunjukkan konflik dan elevasi.',
    issuedBy: 'Kontraktor MEP atau BIM coordinator',
    status: 'Alat koordinasi',
    use: 'Wajib sebelum instalasi MEP di area padat. Tanpa ini, ducting dan pipa akan bertabrakan di lapangan.',
  },
];

export interface ReadStep {
  no: string;
  title: string;
  detail: string;
}

export const readingSteps: ReadStep[] = [
  {
    no: '01',
    title: 'Baca title block dulu, bukan gambarnya',
    detail:
      'Nama proyek, nomor gambar, judul, revisi, tanggal, dan siapa yang menandatangani. Gambar tanpa status approved bukan acuan kerja.',
  },
  {
    no: '02',
    title: 'Cari daftar gambar untuk tahu apa yang belum ada',
    detail:
      'Daftar gambar menunjukkan total paket. Kalau ada nomor yang hilang, gambar itu belum diterbitkan, dan pekerjaan terkait belum bisa dimulai.',
  },
  {
    no: '03',
    title: 'Cocokkan skala dan satuan',
    detail:
      'Skala di title block, satuan dalam milimeter atau meter. Jangan pernah mengukur dengan penggaris kalau ada dimensi tertulis. Dimensi tertulis mengalahkan skala.',
  },
  {
    no: '04',
    title: 'Baca denah, lalu potongan, lalu detail',
    detail:
      'Denah memberi posisi. Potongan memberi elevasi dan hubungan vertikal. Detail memberi cara membangun. Tiga-tiganya harus konsisten. Kalau tidak, tanyakan sebelum kerja.',
  },
  {
    no: '05',
    title: 'Periksa grid dan as bangunan',
    detail:
      'Semua dimensi berpangkal dari grid. Kalau grid di gambar struktur berbeda dengan arsitektur, itu temuan yang harus diselesaikan sebelum setting out.',
  },
  {
    no: '06',
    title: 'Cari elevasi dan keterangan level',
    detail:
      'Elevasi biasanya relatif terhadap level lantai dasar. Cek apakah ada perbedaan datum antar disiplin. Kesalahan datum 1 meter bisa menghancurkan seluruh lantai.',
  },
  {
    no: '07',
    title: 'Baca notasi dan keterangan material',
    detail:
      'Legenda di setiap lembar menjelaskan simbol. Simbol yang tidak ada di legenda harus ditanyakan, jangan ditebak.',
  },
  {
    no: '08',
    title: 'Cek revisi dan cloud',
    detail:
      'Area yang berubah biasanya diberi cloud dengan nomor revisi. Bandingkan dengan revisi sebelumnya. Pastikan tukang di lapangan memakai revisi terakhir, bukan cetakan lama.',
  },
  {
    no: '09',
    title: 'Cari konflik antar disiplin',
    detail:
      'Balok struktur yang memotong jalur ducting, pipa yang menembus kolom, bukaan yang tidak ada di gambar struktur. Ini pekerjaan utama membaca gambar sebelum kerja, bukan saat sudah terpasang.',
  },
  {
    no: '10',
    title: 'Tulis pertanyaan sebelum mulai',
    detail:
      'Buat daftar RFI dari hal yang tidak jelas. Gambar yang dipaksa dipahami akan menghasilkan pekerjaan yang dibongkar.',
  },
];

export interface PrelimCheck {
  id: string;
  title: string;
  detail: string;
}

export const prelimChecks: PrelimCheck[] = [
  { id: 'k1', title: 'Status gambar sudah for construction', detail: 'Bukan gambar tender atau gambar kerja yang belum approved.' },
  { id: 'k2', title: 'Grid dan as konsisten antar disiplin', detail: 'Struktur, arsitektur, dan MEP memakai grid yang sama.' },
  { id: 'k3', title: 'Elevasi dan datum sudah disepakati', detail: 'Tentukan benchmark di lapangan dan catat di berita acara.' },
  { id: 'k4', title: 'Bukaan dan sleeve sudah ada di gambar struktur', detail: 'Bukaan yang tidak digambar akan dibobok di lapangan, dan itu merusak struktur.' },
  { id: 'k5', title: 'Konflik MEP sudah diselesaikan', detail: 'Coordinated drawing sudah ada dan disetujui sebelum instalasi.' },
  { id: 'k6', title: 'Spesifikasi material sesuai gambar', detail: 'Cek merek, mutu, dan dimensi. Ketidaksesuaian kecil akan menggagalkan approval.' },
  { id: 'k7', title: 'Detail sambungan sudah jelas', detail: 'Sambungan adalah tempat kegagalan. Kalau detailnya tidak ada, minta.' },
  { id: 'k8', title: 'Daftar gambar lengkap dan revisi terakhir', detail: 'Catat nomor revisi di berita acara penerimaan gambar.' },
  { id: 'k9', title: 'Shop drawing sudah approved untuk pekerjaan ini', detail: 'Pekerjaan tanpa approved shop drawing adalah pekerjaan berisiko ditolak.' },
  { id: 'k10', title: 'Daftar pertanyaan (RFI) sudah dijawab', detail: 'Jangan mulai dengan pertanyaan terbuka. Jawaban lisan dicatat tertulis.' },
];
