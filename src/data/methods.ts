export interface CrewLine {
  role: string;
  qty: number;
  unit: string;
}

export interface HoldPoint {
  code: string;
  description: string;
  witness: 'Hold' | 'Witness' | 'Review';
}

export interface MethodTemplate {
  id: string;
  discipline: string;
  activity: string;
  summary: string;
  references: string[];
  sequence: string[];
  crew: CrewLine[];
  equipment: string[];
  materials: string[];
  hazards: { hazard: string; control: string }[];
  holdPoints: HoldPoint[];
  durationDays: number;
  productivityNote: string;
}

export const disciplines = [
  'Struktur',
  'Arsitektur',
  'MEP',
  'Sipil / Infrastruktur',
];

export const methods: MethodTemplate[] = [
  {
    id: 'str-kolom',
    discipline: 'Struktur',
    activity: 'Kolom beton bertulang',
    summary:
      'Pekerjaan kolom dari setting out sampai pembukaan bekisting, per lantai, siklus 7 hari per zona.',
    references: [
      'Gambar struktur for construction, revisi terakhir',
      'Spesifikasi beton dan pembesian',
      'SNI 2847 persyaratan beton struktural',
      'ITP struktur',
    ],
    sequence: [
      'Setting out as kolom dari benchmark, tandai as ke dua arah, pasang paku dan cat marka.',
      'Cek tulangan kolom terhadap shop drawing: diameter, jumlah, jarak sengkang, panjang penyaluran ke kolom atas.',
      'Pasang bekisting kolom, cek vertikalitas dengan unting-unting dua arah, kunci clamp sesuai jarak desain.',
      'Pasang beton decking pada keempat sisi dengan jarak maksimum 1 meter.',
      'Inspeksi tulangan dan bekisting bersama MK, tutup hold point.',
      'Cor beton dengan tremie atau bucket, tinggi jatuh maksimum 1,5 meter, getar per lapisan 30 sampai 40 cm.',
      'Bongkar bekisting setelah umur beton sesuai spesifikasi, minimum 24 jam untuk sisi vertikal.',
      'Perawatan beton dengan curing compound atau selimut basah minimum 7 hari.',
      'Buka bekisting, inspeksi permukaan, catat honeycomb, lakukan perbaikan sesuai persetujuan MK.',
    ],
    crew: [
      { role: 'Mandor struktur', qty: 1, unit: 'orang' },
      { role: 'Tukang besi', qty: 4, unit: 'orang' },
      { role: 'Tukang bekisting', qty: 4, unit: 'orang' },
      { role: 'Tukang cor', qty: 3, unit: 'orang' },
      { role: 'Pekerja', qty: 4, unit: 'orang' },
      { role: 'Operator concrete pump', qty: 1, unit: 'orang' },
    ],
    equipment: [
      'Concrete pump atau crane + bucket',
      'Vibrator internal 2 unit, 1 cadangan',
      'Mesin potong dan tekuk besi',
      'Waterpass, unting-unting, total station untuk setting out',
      'Gerobak, sekop, alat finishing',
    ],
    materials: [
      'Beton readymix fc sesuai gambar, slump 12 plus minus 2 cm',
      'Besi tulangan ulir sesuai gambar',
      'Kawat beton',
      'Bekisting plywood 18 mm atau sistem modular',
      'Beton decking, minyak bekisting, curing compound',
    ],
    hazards: [
      {
        hazard: 'Pekerja jatuh dari ketinggian saat pemasangan bekisting',
        control: 'Scaffolding dengan guardrail, full body harness ke lifeline, toolbox meeting sebelum mulai.',
      },
      {
        hazard: 'Kegagalan bekisting saat pengecoran',
        control: 'Cek clamp dan tie rod sebelum cor, batasi laju pengecoran maksimum 1,5 meter per jam.',
      },
      {
        hazard: 'Tertimpa material tulangan saat handling',
        control: 'Rigging oleh rigger bersertifikat, area larangan berdiri di bawah beban, tag line dipakai.',
      },
      {
        hazard: 'Listrik dari vibrator dan mesin potong',
        control: 'Gunakan ELCB, kabel tidak boleh terkelupas, grounding pada semua alat listrik.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'Setting out as kolom diverifikasi terhadap benchmark', witness: 'Hold' },
      { code: 'HP-02', description: 'Tulangan terpasang lengkap, dimensi dan jarak sengkang sesuai gambar', witness: 'Hold' },
      { code: 'HP-03', description: 'Bekisting terpasang, vertikalitas dan kekencangan clamp dicek', witness: 'Hold' },
      { code: 'HP-04', description: 'Slump test dan pengambilan sample silinder sebelum cor', witness: 'Witness' },
      { code: 'HP-05', description: 'Inspeksi permukaan beton setelah bekisting dibuka', witness: 'Review' },
    ],
    durationDays: 7,
    productivityNote:
      'Untuk kolom 400x400 mm dengan tinggi 4 meter, satu tim 16 orang menghasilkan 6 sampai 8 kolom per hari termasuk pasang dan bongkar bekisting. Sisakan 1 hari untuk perbaikan dan curing.',
  },
  {
    id: 'str-plat',
    discipline: 'Struktur',
    activity: 'Plat lantai dan balok',
    summary:
      'Pekerjaan plat dan balok per bentang, termasuk perancah, bekisting, pembesian, dan cor.',
    references: [
      'Gambar struktur plat dan balok for construction',
      'Spesifikasi beton dan pembesian',
      'Perhitungan perancah bila bentang lebih dari 6 meter',
      'ITP struktur',
    ],
    sequence: [
      'Pasang perancah dan scaffolding sesuai layout, cek ketinggian dengan waterpass dan level laser.',
      'Pasang balok dan gelagar kayu, cek camber sesuai spesifikasi.',
      'Pasang bekisting plat, cek elevasi dan kerataan dengan benang dan level.',
      'Pasang tulangan balok dan plat sesuai gambar, kontrol selimut beton dengan decking.',
      'Pasang tulangan tambahan pada area bukaan dan tumpuan sesuai detail.',
      'Inspeksi bersama MK, tutup hold point tulangan dan bekisting.',
      'Cor plat dan balok secara menerus per zona, getar hati-hati agar tulangan tidak bergeser.',
      'Finishing permukaan, curing minimum 7 hari, jangan bongkar perancah sebelum beton mencapai kuat rencana.',
      'Bongkar perancah sesuai umur yang disetujui, biasanya 14 sampai 28 hari tergantung bentang.',
    ],
    crew: [
      { role: 'Mandor struktur', qty: 1, unit: 'orang' },
      { role: 'Tukang besi', qty: 6, unit: 'orang' },
      { role: 'Tukang bekisting', qty: 6, unit: 'orang' },
      { role: 'Tukang cor', qty: 5, unit: 'orang' },
      { role: 'Pekerja', qty: 8, unit: 'orang' },
      { role: 'Operator concrete pump', qty: 1, unit: 'orang' },
    ],
    equipment: [
      'Concrete pump',
      'Vibrator internal 3 unit',
      'Scaffolding dan perancah sistem',
      'Level laser, waterpass, benang',
      'Mesin potong dan tekuk besi',
    ],
    materials: [
      'Beton readymix sesuai gambar',
      'Besi tulangan dan wiremesh',
      'Bekisting film faced plywood 18 mm',
      'Perancah dan aksesoris',
      'Curing compound atau plastik cover',
    ],
    hazards: [
      {
        hazard: 'Keruntuhan perancah saat pengecoran',
        control: 'Perhitungan perancah ditandatangani engineer, inspeksi perancah sebelum cor, batasi beban cor merata.',
      },
      {
        hazard: 'Terjatuh dari tepi plat tanpa railing',
        control: 'Pasang guardrail perimeter sebelum pekerjaan plat dimulai, bukan setelah ada insiden.',
      },
      {
        hazard: 'Terluka saat handling besi panjang',
        control: 'Gunakan sarung tangan kulit, koordinasi dua orang untuk besi di atas 6 meter.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'Perancah dan elevasi bekisting diverifikasi', witness: 'Hold' },
      { code: 'HP-02', description: 'Tulangan lengkap termasuk tulangan tambahan bukaan', witness: 'Hold' },
      { code: 'HP-03', description: 'Slump test dan sample beton', witness: 'Witness' },
      { code: 'HP-04', description: 'Elevasi akhir permukaan beton setelah finishing', witness: 'Witness' },
      { code: 'HP-05', description: 'Persetujuan umur bongkar perancah', witness: 'Review' },
    ],
    durationDays: 10,
    productivityNote:
      'Untuk plat 300 m2 per lantai dengan tebal 120 mm, satu siklus lengkap 10 sampai 12 hari kerja. Perancah dan bekisting memakan 40 persen dari durasi, bukan pengecoran.',
  },
  {
    id: 'ars-dinding',
    discipline: 'Arsitektur',
    activity: 'Dinding pasangan bata ringan',
    summary:
      'Pekerjaan dinding pengisi dengan bata ringan AAC, termasuk kolom praktis dan plester.',
    references: [
      'Gambar arsitektur denah dan detail dinding',
      'Spesifikasi bata ringan dan mortar',
      'Detail hubungan dinding dengan struktur',
      'SNI pasangan bata',
    ],
    sequence: [
      'Tandai as dan elevasi dinding pada lantai dan kolom, tarik benang acuan.',
      'Pasang angkur fleksibel ke kolom setiap lapis atau sesuai spesifikasi, jangan diabaikan.',
      'Pasang lapis pertama dengan mortar tipis, cek level dan kelurusan.',
      'Susun bata ringan selang seling, tebal siar 2 sampai 3 mm dengan thin bed mortar.',
      'Pasang kolom praktis dan ring balok sesuai gambar, cor bertahap.',
      'Berhenti 1 cm di bawah balok, isi dengan mortar atau busa elastis setelah dinding stabil.',
      'Biarkan dinding mengering minimum 7 hari sebelum plester.',
      'Plester dengan ketebalan seragam, pasang jaring penguat pada sambungan dinding dan kolom.',
    ],
    crew: [
      { role: 'Mandor arsitektur', qty: 1, unit: 'orang' },
      { role: 'Tukang bata', qty: 6, unit: 'orang' },
      { role: 'Tukang plester', qty: 4, unit: 'orang' },
      { role: 'Pekerja', qty: 4, unit: 'orang' },
    ],
    equipment: [
      'Mixer mortar',
      'Gergaji bata, hand saw',
      'Waterpass, benang, jidar',
      'Scaffolding rendah',
      'Alat plester dan roskam',
    ],
    materials: [
      'Bata ringan AAC 600x200x100 mm',
      'Thin bed mortar',
      'Mortar plester',
      'Jaring penguat fiberglass',
      'Angkur fleksibel',
    ],
    hazards: [
      {
        hazard: 'Debu silika saat pemotongan bata',
        control: 'Potong di area terbuka dengan wet cutting atau masker N95, jangan potong kering di dalam ruangan tertutup.',
      },
      {
        hazard: 'Dinding roboh saat penumpukan bata baru',
        control: 'Batasi tinggi penumpukan maksimum 1,5 meter per hari, pasang penopang sementara.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'Marking as dan elevasi dinding diverifikasi', witness: 'Hold' },
      { code: 'HP-02', description: 'Pemasangan angkur ke kolom sebelum penutupan', witness: 'Hold' },
      { code: 'HP-03', description: 'Kelurusan dan vertikalitas dinding setiap 3 lapis', witness: 'Witness' },
      { code: 'HP-04', description: 'Inspeksi sebelum plester', witness: 'Hold' },
    ],
    durationDays: 4,
    productivityNote:
      'Satu tukang bata berpengalaman memasang 12 sampai 15 meter persegi per hari. Untuk lantai 500 m2 dinding, butuh sekitar 4 hari dengan 6 tukang, belum termasuk plester.',
  },
  {
    id: 'mep-conduit',
    discipline: 'MEP',
    activity: 'Instalasi conduit dan wiring listrik',
    summary:
      'Pemasangan jalur conduit tertanam dan tarik kabel, termasuk box dan aksesori.',
    references: [
      'Gambar single line diagram dan layout titik',
      'Spesifikasi kabel dan conduit',
      'PUIL 2011 persyaratan umum instalasi listrik',
      'Skema panel',
    ],
    sequence: [
      'Verifikasi layout titik terhadap gambar arsitektur dan struktur, cek konflik dengan balok.',
      'Tandai jalur conduit pada bekisting atau dinding, hindari menembus balok struktur utama.',
      'Pasang conduit dan junction box, ikat ke tulangan dengan kawat, jaga jarak antar jalur minimum 20 cm.',
      'Pasang tarik kabel, tandai kedua ujung dengan label sesuai nomor sirkuit.',
      'Pastikan ujung conduit tertutup sebelum pengecoran agar tidak masuk mortar.',
      'Setelah struktur selesai, cek kontinuitas dan tahanan isolasi setiap jalur.',
      'Tarik kabel dengan mesin tarik bila diperlukan, jangan melebihi tegangan tarik kabel.',
      'Terminasi di panel dan titik, pasang label permanen.',
    ],
    crew: [
      { role: 'Mandor elektrikal', qty: 1, unit: 'orang' },
      { role: 'Teknisi listrik', qty: 4, unit: 'orang' },
      { role: 'Pekerja', qty: 2, unit: 'orang' },
    ],
    equipment: [
      'Mesin tekuk conduit',
      'Megger tahanan isolasi',
      'Multimeter, tang ampere',
      'Mesin tarik kabel',
      'Tang, kunci, alat ukur',
    ],
    materials: [
      'Conduit PVC atau rigid steel sesuai spesifikasi',
      'Kabel NYM, NYY, atau FR sesuai gambar',
      'Junction box dan aksesori',
      'Tarik kabel, label, gland',
    ],
    hazards: [
      {
        hazard: 'Sengatan listrik saat terminasi',
        control: 'Lock out tag out pada panel, verifikasi tegangan nol sebelum kerja, gunakan APD isolasi.',
      },
      {
        hazard: 'Kebakaran dari kabel undersize',
        control: 'Cek luas penampang kabel terhadap arus dan panjang jalur. Kabel kurang ukuran adalah kebakaran yang menunggu waktu.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'Layout titik dan jalur disetujui sebelum instalasi', witness: 'Hold' },
      { code: 'HP-02', description: 'Instalasi conduit sebelum pengecoran diverifikasi', witness: 'Hold' },
      { code: 'HP-03', description: 'Uji tahanan isolasi setiap jalur', witness: 'Witness' },
      { code: 'HP-04', description: 'Terminasi panel dan pelabelan', witness: 'Witness' },
    ],
    durationDays: 6,
    productivityNote:
      'Satu teknisi memasang 25 sampai 35 meter jalur conduit tertanam per hari termasuk box. Tarik kabel setelah semua jalur selesai, jangan dicicil per titik.',
  },
  {
    id: 'mep-dukting',
    discipline: 'MEP',
    activity: 'Ducting HVAC dan instalasi FCU',
    summary:
      'Fabrikasi dan pemasangan ducting, termasuk isolasi dan koneksi ke unit.',
    references: [
      'Gambar ducting layout dan riser diagram',
      'Spesifikasi ducting dan isolasi',
      'SMACNA duct construction standards',
      'Koefisien kebocoran yang disyaratkan',
    ],
    sequence: [
      'Verifikasi jalur ducting terhadap gambar, cek elevasi terhadap balok dan jalur MEP lain.',
      'Fabrikasi ducting di workshop sesuai ukuran dan kelas tekanan, tandai setiap segmen.',
      'Pasang hanger dan support dengan jarak sesuai spesifikasi, biasanya 2 sampai 3 meter.',
      'Pasang segmen ducting, sambung dengan flange atau slip joint sesuai desain.',
      'Lakukan uji kebocoran sebelum isolasi dipasang, tutup hold point.',
      'Pasang isolasi dengan sambungan rapat, seal semua celah dengan tape atau adhesive.',
      'Pasang diffuser dan grille, atur damper.',
      'Commissioning: ukur airflow aktual dan bandingkan dengan desain.',
    ],
    crew: [
      { role: 'Mandor mekanikal', qty: 1, unit: 'orang' },
      { role: 'Tukang ducting', qty: 4, unit: 'orang' },
      { role: 'Tukang isolasi', qty: 2, unit: 'orang' },
      { role: 'Pekerja', qty: 2, unit: 'orang' },
    ],
    equipment: [
      'Mesin lipat dan potong sheet metal',
      'Scissor lift atau scaffolding',
      'Alat uji kebocoran duct',
      'Balometer untuk airflow',
      'Bor, rivet gun, sealant gun',
    ],
    materials: [
      'Sheet metal GI sesuai kelas',
      'Flange, gasket, sealant',
      'Isolasi duct dengan foil',
      'Hanger rod, clevis hanger',
      'Diffuser dan damper',
    ],
    hazards: [
      {
        hazard: 'Pekerjaan di ketinggian dengan scissor lift',
        control: 'Operator bersertifikat, guardrail terpasang, area di bawah dibatasi, tidak boleh mengemudi dengan platform naik.',
      },
      {
        hazard: 'Luka potong dari sheet metal',
        control: 'Sarung tangan anti potong wajib, semua tepi dilipat atau diberi proteksi sebelum dipasang.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'Layout dan elevasi ducting disetujui sebelum fabrikasi', witness: 'Hold' },
      { code: 'HP-02', description: 'Uji kebocoran ducting sebelum isolasi', witness: 'Hold' },
      { code: 'HP-03', description: 'Inspeksi isolasi dan seal', witness: 'Witness' },
      { code: 'HP-04', description: 'Pengukuran airflow aktual terhadap desain', witness: 'Witness' },
    ],
    durationDays: 8,
    productivityNote:
      'Satu tim 6 orang memasang 40 sampai 60 meter persegi ducting per hari termasuk support. Uji kebocoran harus selesai sebelum isolasi, kalau tidak kamu akan membongkar isolasi.',
  },
  {
    id: 'sipil-jalan',
    discipline: 'Sipil / Infrastruktur',
    activity: 'Perkerasan jalan dan drainase',
    summary:
      'Pekerjaan badan jalan dari pemadatan subgrade sampai lapis permukaan, termasuk saluran.',
    references: [
      'Gambar jalan dan drainase',
      'Spesifikasi material perkerasan',
      'Spesifikasi umum bina marga',
      'Hasil uji tanah',
    ],
    sequence: [
      'Bersihkan area, buang material organik dan top soil.',
      'Lakukan cut and fill sesuai gambar, kontrol elevasi dengan waterpass setiap 10 meter.',
      'Hampar subgrade per lapis maksimum 20 cm, padatkan dengan vibratory roller.',
      'Uji kepadatan lapangan setiap lapis, tutup hold point.',
      'Hampar base course, padatkan, uji kepadatan dan ketebalan.',
      'Pasang prime coat sebelum lapis permukaan.',
      'Hampar lapis permukaan sesuai spesifikasi, kontrol suhu dan ketebalan.',
      'Kerjakan saluran drainase termasuk galian, lantai kerja, dan pasangan.',
      'Uji aliran dan bersihkan saluran sebelum serah terima.',
    ],
    crew: [
      { role: 'Mandor sipil', qty: 1, unit: 'orang' },
      { role: 'Operator alat berat', qty: 3, unit: 'orang' },
      { role: 'Tukang pasang', qty: 4, unit: 'orang' },
      { role: 'Pekerja', qty: 6, unit: 'orang' },
    ],
    equipment: [
      'Excavator, dozer, vibratory roller, tandem roller',
      'Motor grader',
      'Water truck',
      'Alat uji kepadatan lapangan (sand cone)',
      'Alat ukur elevasi',
    ],
    materials: [
      'Material timbunan terpilih',
      'Base course agregat kelas A atau B',
      'Prime coat dan tack coat',
      'Lapis permukaan aspal atau beton sesuai desain',
      'Material pasangan dan beton untuk saluran',
    ],
    hazards: [
      {
        hazard: 'Tertabrak alat berat saat mundur',
        control: 'Spotter wajib untuk setiap alat yang mundur, alarm mundur berfungsi, jalur pejalan dipisah.',
      },
      {
        hazard: 'Kegagalan lereng galian',
        control: 'Galian lebih dari 1,5 meter wajib shoring atau kemiringan aman, larang pekerja di kaki lereng tanpa proteksi.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'Elevasi subgrade diverifikasi', witness: 'Hold' },
      { code: 'HP-02', description: 'Uji kepadatan setiap lapis timbunan', witness: 'Hold' },
      { code: 'HP-03', description: 'Uji ketebalan dan kepadatan base course', witness: 'Hold' },
      { code: 'HP-04', description: 'Suhu dan ketebalan lapis permukaan', witness: 'Witness' },
      { code: 'HP-05', description: 'Uji aliran drainase sebelum serah terima', witness: 'Witness' },
    ],
    durationDays: 14,
    productivityNote:
      'Untuk jalan 500 meter lebar 6 meter dengan base course 20 cm, satu tim dengan 1 roller butuh 12 sampai 16 hari. Pengujian kepadatan per lapis adalah yang paling sering membuat jadwal mundur, siapkan lab di lokasi.',
  },
];
