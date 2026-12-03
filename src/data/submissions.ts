export type SubStatus = 'wajib' | 'kondisional';

export interface Submission {
  id: string;
  name: string;
  nameFull: string;
  from: string;
  to: string;
  sla: number;
  status: SubStatus;
  trigger: string;
  documents: string[];
  rejections: { reason: string; fix: string }[];
  note: string;
}

export interface Phase {
  id: string;
  no: string;
  title: string;
  window: string;
  intent: string;
  items: Submission[];
}

export const submissions: Phase[] = [
  {
    id: 'p0',
    no: '00',
    title: 'Pre-Construction',
    window: 'H-14 s/d H-1 sebelum mulai',
    intent:
      'Semua yang disiapkan sebelum alat berat masuk. Kalau fase ini bolong, kontraktor akan lembur di minggu pertama dan langsung kena teguran pertama.',
    items: [
      {
        id: 'p0-1',
        name: 'Pre-construction meeting + kickoff minutes',
        nameFull: 'Rapat pra-konstruksi, berita acara, dan kickoff project',
        from: 'Kontraktor',
        to: 'Owner / MK',
        sla: 3,
        status: 'wajib',
        trigger: 'Setelah SPMK / surat perintah mulai kerja terbit',
        documents: ['Berita acara rapat', 'Daftar hadir', 'Minutes of meeting', 'Action list dengan PIC dan due date'],
        rejections: [
          {
            reason: 'MoM tanpa action list yang bertanggung jawab',
            fix: 'Setiap butir harus ada PIC, tanggal, dan status. MoM tanpa action list bukan dokumen, itu catatan.',
          },
          {
            reason: 'Tidak membahas interfacing dengan kontraktor lain',
            fix: 'Sebutkan eksplisit siapa yang menempati area kerja dan kapan area diserahkan.',
          },
        ],
        note: 'Ini dokumen pertama yang akan dipakai melawan kamu kalau ada klaim delay. Bikin rapi sejak awal.',
      },
      {
        id: 'p0-2',
        name: 'Project Execution Plan (PEP)',
        nameFull: 'Rencana pelaksanaan proyek',
        from: 'Kontraktor',
        to: 'Owner / MK',
        sla: 7,
        status: 'wajib',
        trigger: 'Setelah kontrak efektif, sebelum mobilisasi',
        documents: [
          'Bagan organisasi proyek dan CV personel kunci',
          'Master schedule level 1 dan 2',
          'Rencana mobilisasi dan demobilisasi',
          'Daftar subkontraktor dan lingkupnya',
          'Rencana K3 (SMK3 / HIRARC)',
        ],
        rejections: [
          {
            reason: 'Bagan organisasi tapi personelnya tidak ada di lapangan',
            fix: 'Kalau nama di PEP bukan nama yang datang, MK akan menandai kamu sebagai kontraktor tidak kredibel di minggu pertama.',
          },
          {
            reason: 'Schedule level 1 tanpa sumber daya',
            fix: 'Schedule harus bisa dijawab dengan: berapa orang, alat apa, di area mana, minggu ke berapa.',
          },
        ],
        note: 'PEP adalah janji tertulis kamu. Hidupkan dia, bukan diarsipkan setelah disetujui.',
      },
      {
        id: 'p0-3',
        name: 'Site plan dan site installation',
        nameFull: 'Rencana tata letak sementara: direksi keet, gudang, bedeng, jalan kerja',
        from: 'Kontraktor',
        to: 'Owner / MK',
        sla: 5,
        status: 'wajib',
        trigger: 'Sebelum mobilisasi alat dan material',
        documents: ['Layout site installation berskala', 'Rencana akses dan sirkulasi', 'Rencana utilitas sementara (listrik, air)', 'Titik bongkar muat'],
        rejections: [
          {
            reason: 'Site plan tidak mempertimbangkan alat berat yang akan datang',
            fix: 'Gambar jalur mobile crane dan area stockyard di layout, bukan sekadar bangunan sementara.',
          },
          {
            reason: 'Gudang material ditempatkan di area kerja disiplin lain',
            fix: 'Cek batas area kerja di kontrak. Salah taruh gudang bisa jadi klaim dari kontraktor lain.',
          },
        ],
        note: 'Site plan yang salah 1 meter bisa menghabiskan 2 minggu produktivitas.',
      },
      {
        id: 'p0-4',
        name: 'Metode kerja awal (preliminary method)',
        nameFull: 'Metode kerja untuk pekerjaan yang dimulai lebih dulu',
        from: 'Kontraktor',
        to: 'MK / Owner',
        sla: 7,
        status: 'wajib',
        trigger: 'Minimal 14 hari sebelum pekerjaan pertama dimulai',
        documents: ['Method statement', 'JSA / HIRARC', 'Gambar kerja sementara', 'Rencana alat'],
        rejections: [
          {
            reason: 'Method statement copy paste dari proyek lain',
            fix: 'Sebut nama proyek, nomor gambar, mutu beton, dan kondisi tanah yang spesifik. MK membaca ini untuk menilai kamu serius atau tidak.',
          },
          {
            reason: 'Tidak ada hold point QC',
            fix: 'Tandai titik di mana pekerjaan berhenti menunggu inspeksi. Tanpa itu, pekerjaan jalan terus sampai harus dibongkar.',
          },
        ],
        note: 'Fase preliminary submission adalah tempat pertama kontraktor dinilai. Kontraktor yang submissionnya berantakan di awal akan diawasi ketat sepanjang proyek.',
      },
    ],
  },
  {
    id: 'p1',
    no: '01',
    title: 'Design Development',
    window: 'Minggu 1 s/d 8',
    intent:
      'Menerjemahkan gambar desain jadi gambar yang bisa dibangun. Di sini 80% masalah lapangan lahir.',
    items: [
      {
        id: 'p1-1',
        name: 'Shop drawing',
        nameFull: 'Gambar kerja detail yang bisa dieksekusi di lapangan',
        from: 'Kontraktor',
        to: 'Konsultan / MK',
        sla: 7,
        status: 'wajib',
        trigger: 'Minimal 21 hari sebelum pekerjaan terkait dimulai',
        documents: [
          'Gambar detail berskala dengan dimensi lengkap',
          'Daftar material dan spesifikasi',
          'Perhitungan struktur (bila diperlukan)',
          'Transmittal sheet dengan nomor revisi',
        ],
        rejections: [
          {
            reason: 'Dimensi tidak lengkap, mengandalkan skala gambar',
            fix: 'Tulis semua dimensi. Gambar yang harus diukur dengan penggaris akan dikembalikan.',
          },
          {
            reason: 'Tidak ada referensi ke gambar forconstruction',
            fix: 'Setiap shop drawing harus menyebut nomor dan revisi gambar induknya.',
          },
          {
            reason: 'Revisi tanpa cloud dan tanpa revisi history',
            fix: 'Tandai area yang berubah dengan cloud dan tulis nomor revisi di title block.',
          },
        ],
        note: 'Aturan praktis: kalau tukang di lapangan perlu bertanya untuk memahami gambarmu, gambarnya belum selesai.',
      },
      {
        id: 'p1-2',
        name: 'Material approval (material submission)',
        nameFull: 'Pengajuan persetujuan material dan produk',
        from: 'Kontraktor',
        to: 'Konsultan / Owner',
        sla: 7,
        status: 'wajib',
        trigger: 'Minimal 30 hari sebelum material dibutuhkan di lapangan',
        documents: [
          'Data sheet produk',
          'Brosur dan katalog',
          'Sertifikat dan hasil uji lab',
          'Daftar referensi proyek sebelumnya',
          'Mockup atau sample fisik bila diminta',
        ],
        rejections: [
          {
            reason: 'Spesifikasi tidak sama dengan kontrak',
            fix: 'Bandingkan baris per baris dengan spesifikasi teknis. Mengajukan merek yang tidak setara hanya membuang waktu 7 hari.',
          },
          {
            reason: 'Diajukan saat material sudah di lokasi',
            fix: 'Material yang datang sebelum approval bisa ditolak dan kamu menanggung biaya kirim balik.',
          },
          {
            reason: 'Tidak ada jaminan ketersediaan',
            fix: 'Sertakan surat dari distributor. MK menolak material yang tidak jelas asal pasokannya.',
          },
        ],
        note: 'Lead time material biasanya lebih lama dari SLA approval. Ajukan sebelum kamu butuh, bukan saat kamu butuh.',
      },
      {
        id: 'p1-3',
        name: 'Method statement detail',
        nameFull: 'Metode kerja per aktivitas, dengan alat, tenaga, dan urutan',
        from: 'Kontraktor',
        to: 'MK',
        sla: 5,
        status: 'wajib',
        trigger: '14 hari sebelum aktivitas dimulai',
        documents: ['Method statement', 'JSA', 'Rencana alat dan tenaga', 'Layout kerja'],
        rejections: [
          {
            reason: 'Urutan kerja tidak logis dengan kondisi lapangan',
            fix: 'Jelaskan akses, bukan hanya urutan. Alat masuk dari mana, material ditaruh di mana.',
          },
          {
            reason: 'Tidak menyebut pekerjaan yang beririsan',
            fix: 'Kalau ada disiplin lain di area yang sama, tulis koordinasinya dan siapa yang menunggu.',
          },
        ],
        note: '',
      },
      {
        id: 'p1-4',
        name: 'Temporary works design',
        nameFull: 'Desain pekerjaan sementara: scaffolding, bekisting, dewatering, shoring',
        from: 'Kontraktor',
        to: 'Konsultan / MK',
        sla: 14,
        status: 'kondisional',
        trigger: 'Sebelum pemasangan, wajib bila ketinggian atau beban melewati batas aman',
        documents: ['Perhitungan struktur sementara', 'Gambar perakitan', 'Sertifikat material', 'Prosedur pembongkaran'],
        rejections: [
          {
            reason: 'Perhitungan tanpa tanda tangan engineer berlisensi',
            fix: 'Untuk bekisting tinggi dan shoring, tanda tangan engineer wajib. Tanpa itu ini risiko hukum, bukan administratif.',
          },
          {
            reason: 'Tidak ada prosedur pembongkaran',
            fix: 'Banyak kegagalan terjadi saat bongkar, bukan saat pasang. Tulis prosedur dan umur beton minimum.',
          },
        ],
        note: 'Pekerjaan sementara yang gagal adalah penyebab kecelakaan terbesar di proyek gedung. Jangan perlakukan ini sebagai formalitas.',
      },
    ],
  },
  {
    id: 'p2',
    no: '02',
    title: 'Construction',
    window: 'Minggu 6 s/d selesai',
    intent:
      'Selama pekerjaan berjalan, dokumen yang bergerak adalah inspection, testing, dan perubahan.',
    items: [
      {
        id: 'p2-1',
        name: 'Inspection request (RFI / RFWI)',
        nameFull: 'Permintaan inspeksi sebelum pekerjaan ditutup',
        from: 'Kontraktor',
        to: 'MK / Konsultan',
        sla: 1,
        status: 'wajib',
        trigger: 'Sebelum pekerjaan tertutup, minimal 24 jam sebelumnya',
        documents: ['Form inspeksi', 'Checklist ITP', 'Foto kondisi sebelum'],
        rejections: [
          {
            reason: 'Diajukan mendadak di hari yang sama',
            fix: 'MK punya jadwal inspeksi. Ajukan 24 jam sebelumnya kecuali darurat yang disepakati.',
          },
          {
            reason: 'Pekerjaan sudah tertutup',
            fix: 'Kalau sudah tertutup tanpa inspeksi, MK berhak minta bongkar. Biaya jadi milik kamu.',
          },
        ],
        note: 'Setiap hold point yang dilewati tanpa inspeksi adalah utang yang akan ditagih saat serah terima.',
      },
      {
        id: 'p2-2',
        name: 'Test report dan hasil uji',
        nameFull: 'Laporan pengujian material dan pekerjaan',
        from: 'Kontraktor',
        to: 'MK / Konsultan',
        sla: 3,
        status: 'wajib',
        trigger: 'Setelah pengujian, sebelum pekerjaan lanjut',
        documents: ['Hasil uji beton (slump, kuat tekan)', 'Hasil uji tanah', 'Hasil uji welding', 'Hasil uji MEP'],
        rejections: [
          {
            reason: 'Hasil uji di bawah spesifikasi tapi pekerjaan lanjut',
            fix: 'Kalau gagal uji, tulis analisis dan usulan perbaikan. Melanjutkan diam-diam adalah pelanggaran yang paling mahal.',
          },
          {
            reason: 'Lab tidak terakreditasi',
            fix: 'Gunakan lab yang disetujui di kontrak. Hasil dari lab tidak terakreditasi akan ditolak.',
          },
        ],
        note: '',
      },
      {
        id: 'p2-3',
        name: 'Variation order request',
        nameFull: 'Pengajuan pekerjaan tambah kurang',
        from: 'Kontraktor',
        to: 'Owner / MK',
        sla: 14,
        status: 'wajib',
        trigger: 'Segera setelah instruksi perubahan diterima, sebelum dikerjakan',
        documents: [
          'Instruksi perubahan tertulis',
          'Perhitungan volume',
          'Analisa harga satuan',
          'Dampak terhadap schedule',
        ],
        rejections: [
          {
            reason: 'Dikerjakan dulu baru diajukan',
            fix: 'VO yang diajukan setelah pekerjaan selesai hampir selalu dipotong nilainya. Ajukan sebelum eksekusi.',
          },
          {
            reason: 'Tidak ada instruksi tertulis',
            fix: 'Instruksi lisan bukan instruksi. Konfirmasi dengan email hari itu juga.',
          },
          {
            reason: 'Harga satuan tidak merujuk kontrak',
            fix: 'Gunakan harga satuan kontrak bila ada, baru buat analisa baru bila tidak ada padanannya.',
          },
        ],
        note: 'VO adalah tempat kontraktor paling banyak kehilangan uang karena alasan administratif, bukan teknis.',
      },
      {
        id: 'p2-4',
        name: 'Daily report dan progress report',
        nameFull: 'Laporan harian dan laporan progres mingguan',
        from: 'Kontraktor',
        to: 'MK / Owner',
        sla: 1,
        status: 'wajib',
        trigger: 'Harian sebelum jam 17.00, mingguan hari Senin',
        documents: ['Laporan harian cuaca, tenaga, alat, material', 'Foto progres bertanggal', 'Kurva S rencana vs realisasi'],
        rejections: [
          {
            reason: 'Laporan dibuat di akhir bulan sekaligus',
            fix: 'Laporan yang dibuat belakangan tidak akan dipercaya sebagai bukti klaim. Tulis hari itu.',
          },
          {
            reason: 'Tidak mencatat kondisi yang menghambat',
            fix: 'Hujan, akses tertutup, material belum tiba: catat dengan foto dan jam. Ini bukti kamu untuk EOT nanti.',
          },
        ],
        note: 'Laporan harian adalah asuransi kamu. Kalau tidak dicatat, secara kontrak kejadian itu tidak pernah terjadi.',
      },
    ],
  },
  {
    id: 'p3',
    no: '03',
    title: 'Handover',
    window: '4 s/d 8 minggu terakhir',
    intent:
      'Menutup proyek dengan dokumen yang membuat kamu tidak dipanggil lagi enam bulan kemudian.',
    items: [
      {
        id: 'p3-1',
        name: 'As built drawing',
        nameFull: 'Gambar sesuai terbangun',
        from: 'Kontraktor',
        to: 'Konsultan / Owner',
        sla: 21,
        status: 'wajib',
        trigger: 'Sebelum provisional handover',
        documents: ['Gambar as built lengkap per disiplin', 'Daftar perubahan dari gambar kontrak', 'Tanda tangan pelaksana lapangan'],
        rejections: [
          {
            reason: 'Masih gambar for construction yang dicap as built',
            fix: 'As built harus mencerminkan kondisi nyata termasuk pergeseran, tambahan, dan pembatalan.',
          },
          {
            reason: 'Tidak mencakup pekerjaan MEP tersembunyi',
            fix: 'Gambar jalur tersembunyi adalah yang paling dicari saat maintenance. Ini bagian yang paling sering dilupakan.',
          },
        ],
        note: 'As built yang buruk akan menjadi masalah kamu sendiri saat masa pemeliharaan.',
      },
      {
        id: 'p3-2',
        name: 'Commissioning dan testing report',
        nameFull: 'Laporan komisioning sistem',
        from: 'Kontraktor',
        to: 'Owner / MK',
        sla: 14,
        status: 'wajib',
        trigger: 'Sebelum serah terima pertama',
        documents: ['Test pack per sistem', 'Hasil commissioning MEP', 'Panduan operasi', 'Daftar alat dan spare part'],
        rejections: [
          {
            reason: 'Test pack tidak lengkap per sistem',
            fix: 'Satu sistem satu test pack. Sistem yang tidak diuji tidak bisa diserahterimakan, dan kamu menanggung biaya menunggu.',
          },
          {
            reason: 'Tidak ada pelatihan operator',
            fix: 'Sertakan berita acara pelatihan. Owner yang tidak terlatih akan menelepon kamu terus.',
          },
        ],
        note: '',
      },
      {
        id: 'p3-3',
        name: 'Punch list dan closing',
        nameFull: 'Daftar perbaikan dan penutupan',
        from: 'Kontraktor',
        to: 'MK / Owner',
        sla: 14,
        status: 'wajib',
        trigger: 'Setelah inspeksi serah terima',
        documents: ['Punch list dengan foto dan lokasi', 'Berita acara penutupan per item', 'Garansi dan jaminan pemeliharaan'],
        rejections: [
          {
            reason: 'Punch list tidak ditutup sebelum retensi dicairkan',
            fix: 'Semua item harus ditutup dan ditandatangani. Retensi adalah leverage kamu, jangan lepas.',
          },
          {
            reason: 'Garansi tidak sesuai kontrak',
            fix: 'Cek periode garansi per item di kontrak. MEP biasanya lebih panjang dari sipil.',
          },
        ],
        note: 'Retensi biasanya 5 persen. Itu uang kamu. Jaga dokumen penutupnya.',
      },
    ],
  },
];
