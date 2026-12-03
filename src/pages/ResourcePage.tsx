import { useMemo } from 'react'
import { Calculator, Package, AlertCircle } from 'lucide-react'
import { usePersisted } from '../lib/usePersisted'

interface ProdRate {
  id: string
  activity: string
  unit: string
  unitLabel: string
  ratePerCrewDay: number
  crew: { role: string; qty: number }[]
  basis: string
  materials: { name: string; leadDays: number; note: string }[]
}

const RATES: ProdRate[] = [
  {
    id: 'kolom',
    activity: 'Kolom beton bertulang',
    unit: 'unit',
    unitLabel: 'jumlah kolom',
    ratePerCrewDay: 7,
    crew: [
      { role: 'Mandor struktur', qty: 1 },
      { role: 'Tukang besi', qty: 4 },
      { role: 'Tukang bekisting', qty: 4 },
      { role: 'Tukang cor', qty: 3 },
      { role: 'Pekerja', qty: 4 },
    ],
    basis: 'Kolom 400x400 mm, tinggi 4 m, termasuk pasang dan bongkar bekisting. Tim 16 orang.',
    materials: [
      { name: 'Besi tulangan', leadDays: 14, note: 'Pesan per lantai, jangan per kolom. Potongan sisa jadi limbah.' },
      { name: 'Bekisting plywood 18 mm', leadDays: 10, note: 'Hitung pemakaian ulang 4 sampai 6 kali sebelum ganti.' },
      { name: 'Beton readymix', leadDays: 2, note: 'Konfirmasi kapasitas batching plant untuk volume besar.' },
    ],
  },
  {
    id: 'plat',
    activity: 'Plat lantai dan balok',
    unit: 'm2',
    unitLabel: 'luas plat (m2)',
    ratePerCrewDay: 30,
    crew: [
      { role: 'Mandor struktur', qty: 1 },
      { role: 'Tukang besi', qty: 6 },
      { role: 'Tukang bekisting', qty: 6 },
      { role: 'Tukang cor', qty: 5 },
      { role: 'Pekerja', qty: 8 },
    ],
    basis: 'Plat tebal 120 mm, perancah sistem, termasuk pembesian. Tim 26 orang.',
    materials: [
      { name: 'Perancah dan scaffolding', leadDays: 21, note: 'Sewa biasanya per bulan. Hitung siklus bongkar untuk menghindari sewa berlebih.' },
      { name: 'Besi tulangan dan wiremesh', leadDays: 14, note: '' },
      { name: 'Beton readymix', leadDays: 2, note: 'Cor plat volume besar sebaiknya malam hari untuk menghindari panas.' },
    ],
  },
  {
    id: 'bata',
    activity: 'Dinding bata ringan',
    unit: 'm2',
    unitLabel: 'luas dinding (m2)',
    ratePerCrewDay: 70,
    crew: [
      { role: 'Mandor arsitektur', qty: 1 },
      { role: 'Tukang bata', qty: 6 },
      { role: 'Pekerja', qty: 4 },
    ],
    basis: 'Satu tukang 12 m2 per hari. Tim 11 orang, belum termasuk plester.',
    materials: [
      { name: 'Bata ringan AAC', leadDays: 14, note: 'Volume besar butuh 2 truk per hari. Pastikan akses masuk truk.' },
      { name: 'Thin bed mortar', leadDays: 10, note: 'Kebutuhan sekitar 4 kg per m2 untuk tebal 100 mm.' },
    ],
  },
  {
    id: 'plester',
    activity: 'Plester dan aci',
    unit: 'm2',
    unitLabel: 'luas plester (m2)',
    ratePerCrewDay: 60,
    crew: [
      { role: 'Mandor arsitektur', qty: 1 },
      { role: 'Tukang plester', qty: 5 },
      { role: 'Pekerja', qty: 3 },
    ],
    basis: 'Satu tukang 12 m2 per hari termasuk aci. Tim 9 orang.',
    materials: [
      { name: 'Mortar plester', leadDays: 10, note: 'Kebutuhan sekitar 20 kg per m2 untuk tebal 15 mm.' },
      { name: 'Jaring penguat fiberglass', leadDays: 7, note: 'Wajib di sambungan dinding dan kolom.' },
    ],
  },
  {
    id: 'conduit',
    activity: 'Jalur conduit listrik',
    unit: 'm',
    unitLabel: 'panjang jalur (m)',
    ratePerCrewDay: 120,
    crew: [
      { role: 'Mandor elektrikal', qty: 1 },
      { role: 'Teknisi listrik', qty: 4 },
      { role: 'Pekerja', qty: 2 },
    ],
    basis: 'Satu teknisi 30 m per hari termasuk box. Tim 7 orang.',
    materials: [
      { name: 'Conduit dan junction box', leadDays: 14, note: 'Pasang sebelum pengecoran. Terlambat satu hari berarti bobok.' },
      { name: 'Kabel', leadDays: 14, note: 'Tarik setelah struktur selesai, jangan dicicil.' },
    ],
  },
  {
    id: 'ducting',
    activity: 'Ducting HVAC',
    unit: 'm2',
    unitLabel: 'luas ducting (m2)',
    ratePerCrewDay: 50,
    crew: [
      { role: 'Mandor mekanikal', qty: 1 },
      { role: 'Tukang ducting', qty: 4 },
      { role: 'Tukang isolasi', qty: 2 },
      { role: 'Pekerja', qty: 2 },
    ],
    basis: 'Termasuk hanger dan support, belum termasuk isolasi. Tim 9 orang.',
    materials: [
      { name: 'Sheet metal GI', leadDays: 21, note: 'Fabrikasi di workshop, bukan di lokasi. Butuh ruang.' },
      { name: 'Isolasi duct', leadDays: 14, note: 'Pasang setelah uji kebocoran lulus.' },
    ],
  },
  {
    id: 'jalan',
    activity: 'Perkerasan jalan base course',
    unit: 'm2',
    unitLabel: 'luas perkerasan (m2)',
    ratePerCrewDay: 400,
    crew: [
      { role: 'Mandor sipil', qty: 1 },
      { role: 'Operator alat berat', qty: 3 },
      { role: 'Pekerja', qty: 6 },
    ],
    basis: 'Tebal 20 cm, satu lapis, termasuk pemadatan. Tim 10 orang plus 3 alat.',
    materials: [
      { name: 'Agregat base course', leadDays: 14, note: 'Kebutuhan sekitar 0,45 ton per m2 untuk tebal 20 cm.' },
      { name: 'Air untuk pemadatan', leadDays: 1, note: 'Water truck harus tersedia sepanjang hari kerja.' },
    ],
  },
]

export default function ResourcePage() {
  const [rateId, setRateId] = usePersisted('metode.res.rate', RATES[0].id)
  const [volume, setVolume] = usePersisted('metode.res.vol', '120')
  const [crews, setCrews] = usePersisted('metode.res.crews', '1')

  const rate = RATES.find((r) => r.id === rateId)!
  const vol = Math.max(0, parseFloat(volume) || 0)
  const nCrew = Math.max(1, parseInt(crews) || 1)

  const result = useMemo(() => {
    const days = vol > 0 ? Math.ceil(vol / (rate.ratePerCrewDay * nCrew)) : 0
    const crew = rate.crew.map((c) => ({ ...c, total: c.qty * nCrew }))
    const manDays = crew.reduce((a, b) => a + b.total, 0) * days
    return { days, crew, manDays, headcount: crew.reduce((a, b) => a + b.total, 0) }
  }, [vol, nCrew, rate])

  return (
    <div className="page">
      <div className="ph">
        <div className="ph-eyebrow">Modul 06</div>
        <h1>Tenaga & Material</h1>
        <p>
          Hitung kebutuhan tenaga dari volume pekerjaan, bukan dari perasaan. Kalau durasi dan jumlah tukang sudah
          masuk akal, urutan pengadaan material bisa diturunkan dari situ.
        </p>
      </div>

      <div className="calc-grid">
        <div>
          <div className="panel panel-pad" style={{ marginBottom: 14 }}>
            <div className="label" style={{ marginBottom: 10 }}>
              <Calculator size={10} style={{ marginRight: 4, verticalAlign: -1 }} />
              Kalkulator tenaga
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="field" style={{ gridColumn: '1 / -1' }}>
                <span className="label">Jenis pekerjaan</span>
                <select
                  className="inp"
                  value={rateId}
                  onChange={(e) => setRateId(e.target.value)}
                  style={{ cursor: 'pointer' }}
                >
                  {RATES.map((r) => (
                    <option key={r.id} value={r.id} style={{ background: '#101214' }}>
                      {r.activity}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <span className="label">{rate.unitLabel}</span>
                <input
                  className="inp"
                  type="number"
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  min="0"
                />
              </div>
              <div className="field">
                <span className="label">Jumlah tim / zona</span>
                <input
                  className="inp"
                  type="number"
                  value={crews}
                  onChange={(e) => setCrews(e.target.value)}
                  min="1"
                />
              </div>
            </div>

            <div style={{ fontSize: 11.5, color: 'var(--ink-4)', lineHeight: 1.5, marginTop: 4 }}>
              Basis produktivitas: {rate.basis}
            </div>
          </div>

          <div className="panel panel-pad">
            <div className="label" style={{ marginBottom: 12 }}>Susunan tim per zona</div>
            {result.crew.map((c) => (
              <div className="crew-row" key={c.role}>
                <div>{c.role}</div>
                <div className="num mono" style={{ textAlign: 'right', color: 'var(--ink-3)' }}>{c.qty}</div>
                <div className="num mono" style={{ textAlign: 'right', color: 'var(--ink)' }}>{c.total}</div>
              </div>
            ))}
            <div className="crew-row" style={{ borderTop: '1px solid var(--line-strong)', borderBottom: 'none', marginTop: 4, paddingTop: 10 }}>
              <div style={{ fontWeight: 500 }}>Total orang</div>
              <div />
              <div className="num mono" style={{ textAlign: 'right', fontWeight: 500 }}>{result.headcount}</div>
            </div>
          </div>

          <div className="panel panel-pad" style={{ marginTop: 14 }}>
            <div className="label" style={{ marginBottom: 10 }}>Kalau kamu tambah tim</div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {[1, 2, 3, 4].map((n) => {
                const d = vol > 0 ? Math.ceil(vol / (rate.ratePerCrewDay * n)) : 0
                const hc = rate.crew.reduce((a, b) => a + b.qty, 0) * n
                const active = n === nCrew
                return (
                  <div
                    key={n}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '70px 1fr 60px 70px',
                      gap: 10,
                      padding: '8px 0',
                      borderBottom: '1px solid var(--line)',
                      alignItems: 'center',
                      fontSize: 12.3,
                      opacity: active ? 1 : 0.72,
                    }}
                  >
                    <span className="mono" style={{ fontSize: 10.5, color: active ? 'var(--amber)' : 'var(--ink-4)' }}>
                      {n} tim
                    </span>
                    <div className="meter" style={{ height: 4 }}>
                      <i
                        style={{
                          width: `${Math.min(100, (d / (vol > 0 ? Math.ceil(vol / rate.ratePerCrewDay) : 1)) * 100)}%`,
                          background: active ? 'var(--amber)' : 'var(--ink-4)',
                        }}
                      />
                    </div>
                    <span className="num mono" style={{ textAlign: 'right', color: 'var(--ink-2)' }}>{d} hr</span>
                    <span className="num mono" style={{ textAlign: 'right', color: 'var(--ink-4)' }}>{hc} org</span>
                  </div>
                )
              })}
            </div>
            <p style={{ fontSize: 11.5, color: 'var(--ink-4)', marginTop: 10, lineHeight: 1.5 }}>
              Menambah tim tidak selalu memotong durasi separuh. Area kerja terbatas, alat dan pengawasan jadi
              penghambat baru. Di atas 3 tim per zona, produktivitas biasanya mulai turun.
            </p>
          </div>
        </div>

        <div>
          <div className="panel panel-pad" style={{ marginBottom: 14, background: 'var(--bg-raise)' }}>
            <div className="label" style={{ marginBottom: 10 }}>Estimasi durasi</div>
            <div className="result-big">
              {result.days || 0}
              <span style={{ fontSize: 15, color: 'var(--ink-3)', marginLeft: 8 }}>hari kerja</span>
            </div>
            <div className="meter" style={{ marginTop: 14 }}>
              <i style={{ width: `${Math.min(100, (result.days || 0) * 2)}%` }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--line)' }}>
              <div>
                <div className="label">Orang-hari</div>
                <div className="num" style={{ fontSize: 17, marginTop: 2 }}>{result.manDays}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="label">Volume per hari</div>
                <div className="num" style={{ fontSize: 17, marginTop: 2 }}>
                  {result.days > 0 ? Math.round(vol / result.days) : 0}
                  <span style={{ fontSize: 11, color: 'var(--ink-4)' }}> {rate.unit}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="panel panel-pad">
            <div className="label" style={{ marginBottom: 12 }}>
              <Package size={10} style={{ marginRight: 4, verticalAlign: -1 }} />
              Jalur kritis pengadaan
            </div>
            <div style={{ marginBottom: 16 }}>
              {rate.materials.map((m, i) => {
                const maxLead = Math.max(...rate.materials.map((x) => x.leadDays), rate.materials[0].leadDays)
                const total = Math.max(maxLead, result.days, 21)
                const w = (m.leadDays / total) * 100
                return (
                  <div key={m.name} style={{ marginBottom: 11 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, gap: 8 }}>
                      <span style={{ fontSize: 12, color: 'var(--ink-2)' }}>{m.name}</span>
                      <span className="mono" style={{ fontSize: 10, color: 'var(--ink-4)' }}>H-{m.leadDays}</span>
                    </div>
                    <div className="meter" style={{ height: 5 }}>
                      <i
                        style={{
                          width: `${w}%`,
                          background: m.leadDays >= 14 ? 'var(--amber)' : 'var(--green)',
                        }}
                      />
                    </div>
                  </div>
                )
              })}
              <div style={{ marginBottom: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, gap: 8 }}>
                  <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>Durasi pekerjaan</span>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--ink-4)' }}>{result.days} hari</span>
                </div>
                <div className="meter" style={{ height: 5 }}>
                  <i
                    style={{
                      width: `${Math.min(100, (result.days / Math.max(result.days, rate.materials[0].leadDays)) * 100)}%`,
                      background: 'var(--ink-4)',
                    }}
                  />
                </div>
              </div>
            </div>
            <div
              style={{
                borderTop: '1px solid var(--line)',
                paddingTop: 14,
                display: 'flex',
                gap: 8,
                alignItems: 'flex-start',
              }}
            >
              <AlertCircle size={13} style={{ color: 'var(--amber)', flex: '0 0 auto', marginTop: 2 }} />
              <div style={{ fontSize: 11.8, color: 'var(--ink-3)', lineHeight: 1.5 }}>
                Material terlama butuh {Math.max(...rate.materials.map((x) => x.leadDays))} hari. Approval material
                sendiri butuh 7 hari di sisi konsultan. Total pesan {Math.max(...rate.materials.map((x) => x.leadDays)) + 7} hari
                sebelum pekerjaan dimulai.
              </div>
            </div>
          </div>

          <div className="panel panel-pad" style={{ marginTop: 14 }}>
            <div className="label" style={{ marginBottom: 10 }}>Catatan per material</div>
            {rate.materials.map((m) => (
              <div key={m.name} style={{ paddingBottom: 10, marginBottom: 10, borderBottom: '1px solid var(--line)' }}>
                <div style={{ fontSize: 12.3, marginBottom: 2 }}>{m.name}</div>
                {m.note ? (
                  <div style={{ fontSize: 11.5, color: 'var(--ink-3)', lineHeight: 1.45 }}>{m.note}</div>
                ) : (
                  <div style={{ fontSize: 11.5, color: 'var(--ink-4)' }}>N/A</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="panel panel-pad" style={{ marginTop: 14 }}>
        <div className="label" style={{ marginBottom: 8 }}>Cara pakai angka ini</div>
        <p style={{ fontSize: 12.8, color: 'var(--ink-2)', maxWidth: '84ch', lineHeight: 1.6 }}>
          Angka produktivitas di sini adalah basis perencanaan, bukan janji. Selalu kalibrasi dengan catatan lapangan
          sendiri setelah dua minggu pertama: catat volume aktual per hari, lalu koreksi basisnya. Kontraktor yang
          memakai angka optimis terus menerus akan selalu terlambat dan tidak pernah tahu kenapa.
        </p>
      </div>
    </div>
  )
}
