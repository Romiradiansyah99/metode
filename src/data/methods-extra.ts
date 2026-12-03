import type { MethodTemplate } from './types'

export const methodsExtra: MethodTemplate[] = [
  {
    id: 'str-pondasi',
    discipline: 'Struktur',
    activity: 'Pondasi bore pile',
    summary:
      'Pekerjaan pondasi tiang bor dari setting out titik sampai pemotongan kepala tiang, termasuk uji integritas.',
    references: [
      'Gambar pondasi dan daftar tiang for construction',
      'Hasil penyelidikan tanah dan rekomendasi geoteknik',
      'Spesifikasi beton dan pembesian pondasi',
      'SNI 8460 persyaratan perancangan geoteknik',
    ],
    sequence: [
      'Setting out titik tiang dari benchmark, verifikasi terhadap as bangunan, catat koordinat aktual.',
      'Pasang casing sementara, bor sampai kedalaman rencana, catat lapisan tanah yang dilewati.',
      'Cek kedalaman dan kebersihan dasar lubang terhadap gambar dan hasil sondir.',
      'Pasang keranjang besi dengan beton decking, pastikan selimut beton minimum 75 mm untuk tiang bor.',
      'Pasang tremie pipe sampai dasar lubang, siapkan cor secara menerus.',
      'Cor beton dengan tremie, jaga ujung pipe selalu terendam minimum 1,5 meter di dalam beton.',
      'Catat volume beton aktual per tiang, bandingkan dengan volume teoretis untuk deteksi overbreak atau necking.',
      'Bongkar casing, jaga tiang baru dari getaran alat berat di sekitarnya.',
      'Potong kepala tiang sampai elevasi cut off, jangan memotong tulangan utama.',
      'Uji integritas tiang (PIT atau sonic logging) sesuai spesifikasi, tutup hold point.',
    ],
    crew: [
      { role: 'Mandor pondasi', qty: 1, unit: 'orang' },
      { role: 'Operator rig bor', qty: 2, unit: 'orang' },
      { role: 'Tukang besi', qty: 3, unit: 'orang' },
      { role: 'Tukang cor', qty: 3, unit: 'orang' },
      { role: 'Pekerja', qty: 6, unit: 'orang' },
    ],
    equipment: [
      'Mesin bor pile dan casing',
      'Tremie pipe dan hopper',
      'Concrete pump atau ready mix langsung',
      'Crane service untuk handling besi',
      'Alat uji integritas tiang',
    ],
    materials: [
      'Beton readymix slump tinggi sesuai spesifikasi tiang bor',
      'Besi tulangan dan spiral',
      'Casing baja sewa',
      'Beton decking khusus tiang bor',
    ],
    hazards: [
      {
        hazard: 'Lubang bor terbuka tanpa penutup menimbulkan orang jatuh',
        control: 'Tutup setiap lubang yang ditinggalkan dengan plat baja, beri pagar dan marka. Larang area tanpa izin.',
      },
      {
        hazard: 'Keruntuhan dinding lubang pada tanah lepas',
        control: 'Gunakan casing atau lumpur bentonit sesuai rekomendasi geoteknik, jangan bor melebihi kedalaman casing terbuka.',
      },
      {
        hazard: 'Terjepit saat handling keranjang besi',
        control: 'Rigging oleh rigger bersertifikat, tag line dipakai, tidak ada pekerja di bawah beban tergantung.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'Setting out titik tiang diverifikasi terhadap as bangunan', witness: 'Hold' },
      { code: 'HP-02', description: 'Kedalaman dan kebersihan dasar lubang sebelum besi masuk', witness: 'Hold' },
      { code: 'HP-03', description: 'Posisi dan selimut keranjang besi sebelum cor', witness: 'Hold' },
      { code: 'HP-04', description: 'Volume beton aktual terhadap volume teoretis', witness: 'Witness' },
      { code: 'HP-05', description: 'Hasil uji integritas tiang', witness: 'Hold' },
    ],
    durationDays: 18,
    productivityNote:
      'Satu rig bor menghasilkan 2 sampai 4 tiang per hari tergantung diameter dan kedalaman. Untuk 60 tiang diameter 600 mm kedalaman 20 m, siapkan 15 sampai 20 hari kerja dengan satu rig, belum termasuk uji integritas.',
  },
  {
    id: 'str-bekisting-plat',
    discipline: 'Struktur',
    activity: 'Perancah dan bekisting plat',
    summary:
      'Pemasangan perancah, gelagar, dan bekisting plat lantai sampai siap tulangan.',
    references: [
      'Gambar struktur dan layout perancah',
      'Perhitungan perancah dan camber',
      'Spesifikasi material bekisting',
      'ITP struktur',
    ],
    sequence: [
      'Bersihkan area di bawah plat, pastikan lantai dasar mampu menahan beban perancah.',
      'Tandai grid perancah pada lantai, jarak sesuai perhitungan, biasanya 900 sampai 1200 mm.',
      'Pasang base plate dan standard perancah, cek vertikalitas setiap batang.',
      'Pasang ledger dan bracing dua arah, bracing diagonal pada setiap 4 sampai 5 bay.',
      'Pasang U head dan gelagar utama, atur elevasi dengan waterpass atau level laser.',
      'Pasang gelagar sekunder dan bekisting plat, cek camber sesuai perhitungan.',
      'Cek kekencangan semua koneksi dan kerataan permukaan bekisting.',
      'Olesi release agent, jangan berlebihan sampai menggenang.',
      'Inspeksi bersama MK sebelum tulangan dipasang, tutup hold point.',
    ],
    crew: [
      { role: 'Mandor struktur', qty: 1, unit: 'orang' },
      { role: 'Tukang perancah', qty: 6, unit: 'orang' },
      { role: 'Tukang bekisting', qty: 4, unit: 'orang' },
      { role: 'Pekerja', qty: 4, unit: 'orang' },
    ],
    equipment: [
      'Perancah sistem dan aksesori',
      'Level laser atau waterpass',
      'Palu, kunci, alat potong',
      'Scaffolding untuk akses',
    ],
    materials: [
      'Perancah dan base plate',
      'Gelagar kayu atau baja',
      'Plywood film faced 18 mm',
      'Release agent',
      'Paku dan sekrup',
    ],
    hazards: [
      {
        hazard: 'Keruntuhan perancah karena base tidak stabil',
        control: 'Base plate wajib di atas permukaan rata dan padat, tidak boleh di atas puing atau tanah lepas.',
      },
      {
        hazard: 'Terjatuh saat pemasangan di tepi plat',
        control: 'Pasang guardrail perimeter sebelum pekerjaan dimulai, full body harness untuk pekerjaan di tepi.',
      },
      {
        hazard: 'Benturan kepala dengan gelagar saat membawa material',
        control: 'Helm wajib, koordinasi dua orang untuk material panjang, area kerja dibatasi.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'Grid dan jarak perancah sesuai perhitungan', witness: 'Hold' },
      { code: 'HP-02', description: 'Bracing terpasang lengkap dua arah', witness: 'Hold' },
      { code: 'HP-03', description: 'Elevasi dan camber bekisting diverifikasi', witness: 'Hold' },
      { code: 'HP-04', description: 'Inspeksi akhir kebersihan dan release agent', witness: 'Witness' },
    ],
    durationDays: 6,
    productivityNote:
      'Satu tim 15 orang memasang perancah dan bekisting untuk 250 sampai 300 meter persegi plat per hari. Perancah adalah pekerjaan paling sering jadi bottleneck karena menunggu material sewa.',
  },
  {
    id: 'str-baja',
    discipline: 'Struktur',
    activity: 'Erection struktur baja',
    summary:
      'Pekerjaan pemasangan kolom dan balok baja dari fabrikasi sampai baut final dan pengelasan.',
    references: [
      'Gambar struktur baja dan shop drawing fabrikasi',
      'Spesifikasi pengelasan dan baut mutu tinggi',
      'Prosedur erection dan rigging plan',
      'SNI 1729 spesifikasi bangunan gedung baja struktural',
    ],
    sequence: [
      'Verifikasi as dan elevasi angkur terhadap shop drawing, catat deviasi.',
      'Cek kondisi material datang: dimensi, mutu, kelurusan, dan kerusakan coating.',
      'Siapkan rigging plan, tentukan titik angkat dan kapasitas crane.',
      'Erection kolom, setel dengan baut sementara, cek vertikalitas dua arah dengan theodolite.',
      'Grouting base plate setelah kolom lurus dan stabil.',
      'Pasang balok utama dan sekunder, gunakan baut sementara minimal 30 persen per sambungan.',
      'Cek kelurusan dan elevasi keseluruhan sebelum baut final.',
      'Kencangkan baut mutu tinggi sesuai prosedur: snug tight lalu final tension dengan torque wrench terkalibrasi.',
      'Lakukan pengelasan sesuai WPS, inspeksi visual dan uji NDT sesuai spesifikasi.',
      'Perbaiki coating pada area las dan baut, tutup hold point.',
    ],
    crew: [
      { role: 'Mandor baja', qty: 1, unit: 'orang' },
      { role: 'Rigger', qty: 2, unit: 'orang' },
      { role: 'Erector / fitter', qty: 4, unit: 'orang' },
      { role: 'Welder bersertifikat', qty: 2, unit: 'orang' },
      { role: 'Pekerja', qty: 4, unit: 'orang' },
    ],
    equipment: [
      'Mobile crane sesuai tonase',
      'Torque wrench terkalibrasi',
      'Theodolite atau total station',
      'Mesin las dan aksesori',
      'Alat uji NDT (UT atau MT)',
      'Scaffolding dan man basket',
    ],
    materials: [
      'Kolom dan balok baja sesuai gambar',
      'Baut mutu tinggi A325 atau sesuai spesifikasi',
      'Elektroda las sesuai WPS',
      'Grout non shrink',
      'Cat dan thinner untuk touch up',
    ],
    hazards: [
      {
        hazard: 'Kecelakaan angkat saat erection kolom',
        control: 'Rigging plan disetujui engineer, rigger bersertifikat, area larangan berdiri di bawah beban, tag line wajib.',
      },
      {
        hazard: 'Pekerja jatuh saat menyambung balok di ketinggian',
        control: 'Lifeline horizontal dipasang sebelum erection, double lanyard, platform kerja atau man basket.',
      },
      {
        hazard: 'Kebakaran dari pekerjaan las',
        control: 'Fire watch wajib, APAR tersedia, material mudah terbakar disingkirkan radius 10 meter.',
      },
      {
        hazard: 'Baut mutu tinggi gagal karena torque tidak terkalibrasi',
        control: 'Kalibrasi torque wrench setiap hari, catat hasil, simpan sertifikat kalibrasi.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'As dan elevasi angkur diverifikasi sebelum erection', witness: 'Hold' },
      { code: 'HP-02', description: 'Vertikalitas kolom sebelum grouting', witness: 'Hold' },
      { code: 'HP-03', description: 'Kelurusan keseluruhan sebelum baut final', witness: 'Hold' },
      { code: 'HP-04', description: 'Hasil pengencangan baut mutu tinggi', witness: 'Witness' },
      { code: 'HP-05', description: 'Hasil NDT pengelasan', witness: 'Hold' },
    ],
    durationDays: 14,
    productivityNote:
      'Untuk struktur gudang bentang 24 meter, satu tim dengan satu crane memasang 8 sampai 12 batang per hari. Fit-up dan baut final biasanya lebih lama dari angkatnya sendiri.',
  },
  {
    id: 'ars-waterproofing',
    discipline: 'Arsitektur',
    activity: 'Waterproofing basemen dan atap',
    summary:
      'Aplikasi membran waterproofing pada area basah dan atap, termasuk persiapan permukaan dan uji rendam.',
    references: [
      'Gambar detail waterproofing dan upturn',
      'Spesifikasi membran dan sistem aplikasi',
      'Detail penetrasi pipa dan drainase',
      'Rekomendasi pabrikan',
    ],
    sequence: [
      'Cek permukaan beton: bersih, kering, tidak ada laitance atau genangan.',
      'Perbaiki honeycomb dan retak dengan mortar non shrink, biarkan cukup umur.',
      'Buat fillet atau cove pada pertemuan dinding dan lantai, radius minimum 25 mm.',
      'Pasang primer sesuai rekomendasi pabrikan, tunggu sampai kering sentuh.',
      'Aplikasi membran per lapis sesuai tebal dan interval waktu pabrikan.',
      'Perkuat area penetrasi pipa dan drainase dengan lapisan tambahan dan sealant.',
      'Pasang upturn minimum 200 mm di dinding, atau sesuai detail gambar.',
      'Uji rendam minimum 24 jam, catat level air awal dan akhir, tutup hold point.',
      'Pasang protection board atau screed pelindung sebelum pekerjaan lanjutan.',
    ],
    crew: [
      { role: 'Mandor arsitektur', qty: 1, unit: 'orang' },
      { role: 'Tukang waterproofing', qty: 4, unit: 'orang' },
      { role: 'Pekerja', qty: 3, unit: 'orang' },
    ],
    equipment: [
      'Roller dan kuas aplikator',
      'Mixer untuk membran semen',
      'Alat uji rendam dan pengukur level',
      'Alat pembersih permukaan',
    ],
    materials: [
      'Primer sesuai sistem',
      'Membran semen polimer atau sheet membrane',
      'Sealant PU untuk detail',
      'Protection board',
      'Mortar non shrink untuk perbaikan',
    ],
    hazards: [
      {
        hazard: 'Terpapar bahan kimia membran tanpa APD',
        control: 'Sarung tangan, masker, dan ventilasi. Bahan solvent mudah terbakar, jauhkan dari sumber api.',
      },
      {
        hazard: 'Terjatuh di area atap tanpa pengaman',
        control: 'Guardrail perimeter, harness ke lifeline, area basah diberi marka.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'Persiapan permukaan dan perbaikan beton disetujui', witness: 'Hold' },
      { code: 'HP-02', description: 'Detail penetrasi dan upturn terpasang', witness: 'Hold' },
      { code: 'HP-03', description: 'Tebal membran aktual terhadap spesifikasi', witness: 'Witness' },
      { code: 'HP-04', description: 'Hasil uji rendam 24 jam tanpa kebocoran', witness: 'Hold' },
    ],
    durationDays: 5,
    productivityNote:
      'Satu tim memasang 80 sampai 120 meter persegi membran semen polimer per hari termasuk primer. Uji rendam harus benar-benar 24 jam, mempercepatnya adalah cara paling umum membuat kebocoran muncul saat serah terima.',
  },
  {
    id: 'ars-keramik',
    discipline: 'Arsitektur',
    activity: 'Pemasangan keramik lantai dan dinding',
    summary:
      'Pemasangan keramik dari marking sampai grouting, termasuk kontrol level dan pola.',
    references: [
      'Gambar layout keramik dan detail pola',
      'Spesifikasi keramik, adhesive, dan grout',
      'Detail pertemuan dengan dinding dan drainase',
      'SNI pemasangan keramik',
    ],
    sequence: [
      'Cek kerataan dan elevasi screed, perbaiki jika deviasi melebihi toleransi 3 mm per 2 meter.',
      'Tentukan titik start dan pola, buat marking garis acuan dua arah.',
      'Pasang keramik per baris dengan adhesive bergerigi, jangan gunakan adukan tebal.',
      'Cek level setiap 4 sampai 5 keping dengan waterpass dan spacer.',
      'Potong keramik di tepi dengan tile cutter, jangan dipatahkan manual.',
      'Pasang keramik dinding dari bawah ke atas dengan penopang sementara.',
      'Bersihkan sisa adhesive sebelum mengering, jangan menunggu sampai kaku.',
      'Biarkan adhesive matang minimum 24 jam sebelum grouting.',
      'Isi nat dengan grout sesuai warna, jangan sampai menggenang di permukaan.',
      'Bersihkan permukaan dan lakukan inspeksi kopong dengan memukul pelan menggunakan batang besi.',
    ],
    crew: [
      { role: 'Mandor arsitektur', qty: 1, unit: 'orang' },
      { role: 'Tukang keramik', qty: 6, unit: 'orang' },
      { role: 'Pekerja', qty: 3, unit: 'orang' },
    ],
    equipment: [
      'Tile cutter dan gerinda basah',
      'Waterpass, spacer, dan leveling clip',
      'Mixer adhesive',
      'Alat grouting dan pembersih',
    ],
    materials: [
      'Keramik sesuai gambar dan spesifikasi',
      'Adhesive semen polimer',
      'Grout dan sealant',
      'Spacer dan leveling system',
    ],
    hazards: [
      {
        hazard: 'Terpapar debu silika saat memotong keramik',
        control: 'Gunakan gerinda basah atau potong di area terbuka dengan masker N95.',
      },
      {
        hazard: 'Lantai licin akibat sisa grout dan air',
        control: 'Bersihkan bertahap, beri marka area basah, sepatu anti slip.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'Elevasi dan kerataan screed diverifikasi', witness: 'Hold' },
      { code: 'HP-02', description: 'Marking pola dan titik start disetujui', witness: 'Hold' },
      { code: 'HP-03', description: 'Inspeksi kopong sebelum grouting', witness: 'Hold' },
      { code: 'HP-04', description: 'Inspeksi akhir kerataan dan nat setelah grouting', witness: 'Review' },
    ],
    durationDays: 6,
    productivityNote:
      'Satu tukang memasang 10 sampai 15 meter persegi per hari untuk ukuran 60x60. Keramik di dinding lebih lambat, sekitar 8 sampai 10 meter persegi per hari karena penopang dan leveling.',
  },
  {
    id: 'mep-plumbing',
    discipline: 'MEP',
    activity: 'Instalasi perpipaan air bersih dan air kotor',
    summary:
      'Pemasangan pipa air bersih PPR dan air kotor PVC, termasuk uji tekan dan grading.',
    references: [
      'Gambar plumbing riser dan layout',
      'Spesifikasi pipa, fitting, dan valve',
      'SNI 8153 sistem plumbing pada bangunan gedung',
      'Skema isometri',
    ],
    sequence: [
      'Verifikasi jalur pipa terhadap gambar dan struktur, cek elevasi terhadap balok dan jalur lain.',
      'Pasang hanger dan support sesuai jarak yang disyaratkan per diameter.',
      'Sambung pipa PPR dengan heat fusion, jaga waktu pemanasan sesuai diameter.',
      'Pasang pipa air kotor PVC dengan kemiringan 1 sampai 2 persen ke arah aliran.',
      'Pasang clean out dan vent pada titik yang disyaratkan.',
      'Pasang valve pada titik isolasi, pastikan aksesibel untuk perawatan.',
      'Uji tekan air bersih minimum 1,5 kali tekanan kerja, tahan 1 jam tanpa penurunan, tutup hold point.',
      'Uji aliran dan kebocoran air kotor dengan air, cek tidak ada genangan balik.',
      'Isolasi pipa air bersih yang berisiko kondensasi, pasang label arah aliran.',
      'Bersihkan dan flushing seluruh sistem sebelum serah terima.',
    ],
    crew: [
      { role: 'Mandor plumbing', qty: 1, unit: 'orang' },
      { role: 'Tukang pipa', qty: 4, unit: 'orang' },
      { role: 'Pekerja', qty: 2, unit: 'orang' },
    ],
    equipment: [
      'Mesin heat fusion PPR',
      'Pompa uji tekan dan pressure gauge',
      'Alat potong dan chamfer',
      'Kunci pipa dan alat threading',
    ],
    materials: [
      'Pipa dan fitting PPR sesuai spesifikasi',
      'Pipa dan fitting PVC',
      'Valve, strainer, dan aksesori',
      'Hanger, support, dan clamp',
      'Isolasi dan sealant',
    ],
    hazards: [
      {
        hazard: 'Luka bakar dari mesin heat fusion',
        control: 'Sarung tangan tahan panas, area kerja ditandai, alat dipanaskan di tempat aman.',
      },
      {
        hazard: 'Uji tekan gagal dan menyembur ke arah pekerja',
        control: 'Jauhkan personel dari sambungan saat penekanan, gunakan gauge di posisi aman, jangan berdiri di depan cap.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'Jalur dan elevasi pipa disetujui sebelum instalasi', witness: 'Hold' },
      { code: 'HP-02', description: 'Uji tekan air bersih 1,5 kali tekanan kerja', witness: 'Hold' },
      { code: 'HP-03', description: 'Uji aliran dan kemiringan pipa air kotor', witness: 'Hold' },
      { code: 'HP-04', description: 'Flushing dan hasil air bersih akhir', witness: 'Witness' },
    ],
    durationDays: 9,
    productivityNote:
      'Satu tukang memasang 15 sampai 25 meter pipa per hari termasuk support. Uji tekan menghentikan seluruh pekerjaan, jadwalkan setelah satu zona selesai bukan di akhir proyek.',
  },
  {
    id: 'mep-sprinkler',
    discipline: 'MEP',
    activity: 'Instalasi fire sprinkler dan hydrant',
    summary:
      'Pemasangan pipa black steel sprinkler, head, dan sistem hydrant termasuk uji tekan dan aliran.',
    references: [
      'Gambar fire protection dan hydraulic calculation',
      'Spesifikasi pipa black steel dan head',
      'SNI 3981 sistem sprinkler otomatik',
      'Persyaratan dinas pemadam kebakaran setempat',
    ],
    sequence: [
      'Verifikasi jalur pipa dan posisi head terhadap gambar dan koordinasi MEP.',
      'Pasang hanger dengan jarak sesuai spesifikasi, biasanya maksimum 3,5 meter untuk pipa 2 inci.',
      'Pasang pipa black steel dengan sambungan ulir atau groove, jaga kelurusan.',
      'Pasang riser dan header, pastikan akses ke valve dan flow switch.',
      'Pasang head sprinkler pada posisi dan jarak sesuai desain, jangan dicat.',
      'Pasang hydrant box, landing valve, dan hose reel.',
      'Uji tekan 1,5 kali tekanan kerja selama 2 jam, catat penurunan tekanan.',
      'Flushing pipa sampai bersih sebelum head final dipasang.',
      'Uji aliran dan tekanan pada titik terjauh terhadap hasil perhitungan hidraulis.',
      'Pasang label zona dan petunjuk operasi di ruang pompa.',
    ],
    crew: [
      { role: 'Mandor fire protection', qty: 1, unit: 'orang' },
      { role: 'Tukang pipa', qty: 4, unit: 'orang' },
      { role: 'Pekerja', qty: 2, unit: 'orang' },
    ],
    equipment: [
      'Alat threading dan grooving',
      'Pompa uji tekan dan pressure gauge terkalibrasi',
      'Scaffolding atau scissor lift',
      'Alat uji aliran',
    ],
    materials: [
      'Pipa black steel dan fitting',
      'Head sprinkler sesuai suhu dan tipe',
      'Valve, flow switch, dan pressure gauge',
      'Hanger dan support',
      'Cat anti karat dan label',
    ],
    hazards: [
      {
        hazard: 'Pekerjaan di ketinggian saat memasang head',
        control: 'Scaffolding dengan guardrail, harness, area di bawah dibatasi.',
      },
      {
        hazard: 'Head sprinkler rusak dan tidak sengaja terbuka saat pekerjaan lain',
        control: 'Pasang cap pelindung, head final dipasang paling akhir setelah pekerjaan langit-langit selesai.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'Jalur dan posisi head disetujui sebelum instalasi', witness: 'Hold' },
      { code: 'HP-02', description: 'Uji tekan 1,5 kali tekanan kerja selama 2 jam', witness: 'Hold' },
      { code: 'HP-03', description: 'Hasil flushing sebelum head final', witness: 'Hold' },
      { code: 'HP-04', description: 'Uji aliran dan tekanan terhadap perhitungan hidraulis', witness: 'Hold' },
    ],
    durationDays: 12,
    productivityNote:
      'Satu tim memasang 40 sampai 60 titik sprinkler per hari termasuk support. Uji tekan 2 jam harus dijadwalkan sekali untuk satu zona lengkap, jangan dicicil karena setiap pengujian menghentikan pekerjaan lain.',
  },
  {
    id: 'sipil-galian',
    discipline: 'Sipil / Infrastruktur',
    activity: 'Galian dan timbunan tanah',
    summary:
      'Pekerjaan cut and fill termasuk proteksi lereng, dewatering, dan pengujian kepadatan.',
    references: [
      'Gambar cut and fill dan section tanah',
      'Hasil penyelidikan tanah',
      'Spesifikasi pemadatan per lapis',
      'Rencana proteksi lereng dan dewatering',
    ],
    sequence: [
      'Pasang patok dan elevasi rencana, verifikasi terhadap benchmark yang disepakati.',
      'Bersihkan area dari vegetasi dan top soil, simpan top soil untuk reuse jika disyaratkan.',
      'Tentukan jalur alat berat dan area penimbunan sementara.',
      'Lakukan galian berjenjang, jangan galian tegak melebihi 1,5 meter tanpa proteksi.',
      'Pasang proteksi lereng: shoring, slope, atau bench sesuai rekomendasi geoteknik.',
      'Lakukan dewatering dengan sump pit atau wellpoint bila muka air tanah tinggi.',
      'Hampar material timbunan per lapis maksimum 20 sampai 30 cm loose.',
      'Padatkan setiap lapis dengan roller sesuai jumlah lintasan yang disyaratkan.',
      'Uji kepadatan lapangan setiap lapis, tutup hold point sebelum lapis berikutnya.',
      'Bentuk permukaan akhir sesuai elevasi dan kemiringan drainase.',
    ],
    crew: [
      { role: 'Mandor sipil', qty: 1, unit: 'orang' },
      { role: 'Operator alat berat', qty: 4, unit: 'orang' },
      { role: 'Surveyor', qty: 1, unit: 'orang' },
      { role: 'Pekerja', qty: 6, unit: 'orang' },
    ],
    equipment: [
      'Excavator dan dozer',
      'Vibratory roller dan tandem roller',
      'Motor grader',
      'Water truck',
      'Pompa dewatering',
      'Alat uji kepadatan lapangan',
    ],
    materials: [
      'Material timbunan terpilih sesuai spesifikasi',
      'Geotekstil pemisah bila disyaratkan',
      'Material proteksi lereng',
      'Air untuk pemadatan',
    ],
    hazards: [
      {
        hazard: 'Lereng galian longsor menimpa pekerja',
        control: 'Galian lebih dari 1,5 meter wajib proteksi, larang pekerja di kaki lereng, inspeksi harian setelah hujan.',
      },
      {
        hazard: 'Tertabrak alat berat saat mundur',
        control: 'Spotter untuk setiap alat mundur, alarm mundur berfungsi, jalur pejalan dipisah dari jalur alat.',
      },
      {
        hazard: 'Tenggelam atau terjebak di area galian berair',
        control: 'Dewatering berjalan terus, area galian dalam diberi pagar dan pelampung, larang akses tanpa izin.',
      },
    ],
    holdPoints: [
      { code: 'HP-01', description: 'Elevasi dan batas galian diverifikasi surveyor', witness: 'Hold' },
      { code: 'HP-02', description: 'Proteksi lereng terpasang sesuai rekomendasi', witness: 'Hold' },
      { code: 'HP-03', description: 'Uji kepadatan setiap lapis timbunan', witness: 'Hold' },
      { code: 'HP-04', description: 'Elevasi dan kemiringan akhir', witness: 'Witness' },
    ],
    durationDays: 16,
    productivityNote:
      'Satu excavator PC200 memindahkan 300 sampai 500 meter kubik per hari tergantung jarak angkut. Pengujian kepadatan per lapis adalah penyebab keterlambatan paling umum, siapkan lab atau alat uji di lokasi sejak hari pertama.',
  },
]
