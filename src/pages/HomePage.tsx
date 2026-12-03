import { Network, FileSignature, Ruler, Scale, Users, ArrowRight, ArrowUpRight, CalendarDays } from 'lucide-react'
import type { PageKey } from '../App'

const MODULES = [
  {
    key: 'submission' as PageKey,
    icon: Network,
    title: 'Peta Submission',
    sub: 'Alur dokumen',
    desc: 'Urutan lengkap submission dari pre-construction sampai handover. Siapa submit ke siapa, berapa hari SLA, dan alasan penolakan yang paling sering terjadi.',
    stat: [['4', 'fase'], ['15', 'dokumen'], ['34', 'alasan tolak']],
  },
  {
    key: 'calendar' as PageKey,
    icon: CalendarDays,
    title: 'Jadwal Submission',
    sub: 'Kalender kerja',
    desc: 'Masukkan tanggal mulai kerja, seluruh 15 submission dihitung mundur jadi tanggal nyata. Kapan harus mulai menyiapkan, kapan batas kirim, mana yang sudah lewat.',
    stat: [['15', 'tanggal'], ['CSV', 'ekspor'], ['auto', 'tersimpan']],
  },
  {
    key: 'method' as PageKey,
    icon: FileSignature,
    title: 'Method Statement',
    sub: 'Pembangun dokumen',
    desc: 'Pilih disiplin dan aktivitas, keluar method statement lengkap: urutan kerja, tenaga, alat, material, JSA, dan hold point QC. Siap dicetak dan diserahkan.',
    stat: [['14', 'template'], ['4', 'disiplin'], ['PDF', 'siap']],
  },
  {
    key: 'drawing' as PageKey,
    icon: Ruler,
    title: 'Baca Gambar',
    sub: 'Literasi teknis',
    desc: 'Anatomi drawing set, cara membaca title block sampai detail, dan 10 pemeriksaan wajib sebelum pekerjaan dimulai.',
    stat: [['5', 'jenis gambar'], ['10', 'langkah'], ['10', 'checklist']],
  },
  {
    key: 'contract' as PageKey,
    icon: Scale,
    title: 'Kontrak 101',
    sub: 'Perlindungan bisnis',
    desc: 'Delapan klausul yang paling sering membunuh kontraktor, apa risikonya, dan langkah konkret yang harus diambil sebelum tanda tangan.',
    stat: [['8', 'klausul'], ['8', 'skenario'], ['1', 'halaman']],
  },
  {
    key: 'resource' as PageKey,
    icon: Users,
    title: 'Tenaga & Material',
    sub: 'Perencanaan sumber daya',
    desc: 'Hitung kebutuhan mandor, tukang, dan pekerja dari volume pekerjaan. Plus urutan pengadaan material terhadap jadwal.',
    stat: [['6', 'kru'], ['7', 'aktivitas'], ['1', 'kalkulator']],
  },
]

export default function HomePage({ onNavigate }: { onNavigate: (p: PageKey) => void }) {
  return (
    <div className="page">
      <div className="hero">
        <div className="ph-eyebrow">Contractor operating system</div>
        <h1>
          Kontraktor kecil, standar <em>GC besar</em>.
        </h1>
        <p>
          Sembilan dari sepuluh kegagalan proyek bukan soal teknis. Itu soal dokumen yang tidak pernah dibuat,
          urutan kerja yang tidak dipahami, dan kontrak yang ditandatangani tanpa dibaca. Metode menutup celah itu,
          dan menyimpannya di browser kamu supaya tidak perlu mengisi ulang besok.
        </p>
      </div>

      <div className="thesis">
        <div>
          <div className="k">Masalah</div>
          <div className="v">
            Kontraktor yang lemah membuat <b>MK jadi GC</b>, dan MK yang lemah membuat <b>client jadi GC</b>.
          </div>
        </div>
        <div>
          <div className="k">Penyebab</div>
          <div className="v">
            Bukan kurang alat atau modal. Kurang <b>metode</b>: apa yang harus dibuat, kapan, dan dengan standar apa.
          </div>
        </div>
        <div>
          <div className="k">Pendekatan</div>
          <div className="v">
            Enam modul yang dipakai <b>sambil bekerja</b>, bukan kursus yang selesai lalu dilupakan.
          </div>
        </div>
      </div>

      <div className="ph-eyebrow" style={{ marginBottom: 12 }}>Modul</div>
      <div className={`mod-grid${MODULES.length % 2 ? ' odd' : ''}`}>
        {MODULES.map((m) => {
          const Icon = m.icon
          return (
            <button key={m.key} className="mod" onClick={() => onNavigate(m.key)}>
              <div className="mod-top">
                <div className="mod-ico">
                  <Icon size={15} strokeWidth={1.6} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3>{m.title}</h3>
                  <div className="sub">{m.sub}</div>
                </div>
                <ArrowUpRight size={15} style={{ color: 'var(--ink-4)', flex: '0 0 auto', marginTop: 2 }} />
              </div>
              <p>{m.desc}</p>
              <div className="mod-stat">
                {m.stat.map(([v, k]) => (
                  <span key={k}>
                    <b className="num">{v}</b> {k}
                  </span>
                ))}
              </div>
            </button>
          )
        })}
      </div>

      <div className="panel panel-pad" style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 18 }}>
        <div style={{ flex: 1 }}>
          <div className="label" style={{ marginBottom: 6 }}>Mulai dari sini</div>
          <div style={{ fontSize: 13.5, color: 'var(--ink-2)' }}>
            Kalau kamu baru masuk satu proyek, isi tanggal mulai kerja di Jadwal Submission. Dalam satu menit
            kamu tahu dokumen mana yang harus disiapkan minggu ini, dan mana yang sudah lewat.
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => onNavigate('calendar')}>
          Buka Jadwal Submission <ArrowRight size={14} />
        </button>
      </div>
    </div>
  )
}
