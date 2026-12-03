import { useMemo, useState } from 'react'
import { Printer, Check, FileDown, Lock } from 'lucide-react'
import { methods, disciplines } from '../data/methods'
import { usePersisted } from '../lib/usePersisted'

export default function MethodPage() {
  const [disc, setDisc] = useState(disciplines[0])
  const [methodId, setMethodId] = useState(methods.find((m) => m.discipline === disciplines[0])!.id)
  const [project, setProject] = usePersisted('metode.ms.project', '')
  const [location, setLocation] = usePersisted('metode.ms.loc', '')
  const [prepared, setPrepared] = usePersisted('metode.ms.by', '')
  const [revision, setRevision] = usePersisted('metode.ms.rev', 'R0')

  const filtered = useMemo(() => methods.filter((m) => m.discipline === disc), [disc])
  const method = useMemo(() => methods.find((m) => m.id === methodId) ?? filtered[0], [methodId, filtered])

  const pickDisc = (d: string) => {
    setDisc(d)
    const first = methods.find((m) => m.discipline === d)
    if (first) setMethodId(first.id)
  }

  const today = new Date().toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="page page-wide">
      <div className="ph no-print">
        <div className="ph-eyebrow">Modul 03</div>
        <h1>Method Statement</h1>
        <p>
          Pilih disiplin dan aktivitas. Dokumen di sebelah kanan terisi otomatis: urutan kerja, kebutuhan tenaga,
          alat, material, identifikasi bahaya, dan hold point QC. Isi kolom proyek, lalu cetak atau simpan PDF.
        </p>
      </div>

      <div className="build-grid">
        <div className="build-side no-print">
          <div className="panel panel-pad">
            <div className="pick-group">
              <span className="label">Disiplin</span>
              {disciplines.map((d) => (
                <button
                  key={d}
                  className={`pick${disc === d ? ' on' : ''}`}
                  onClick={() => pickDisc(d)}
                >
                  {disc === d && <Check size={12} />}
                  {d}
                  <span className="mono" style={{ marginLeft: 'auto', fontSize: 9.5, color: 'var(--ink-4)' }}>
                    {methods.filter((m) => m.discipline === d).length}
                  </span>
                </button>
              ))}
            </div>

            <div className="pick-group">
              <span className="label">Aktivitas</span>
              {filtered.map((m) => (
                <button
                  key={m.id}
                  className={`pick${methodId === m.id ? ' on' : ''}`}
                  onClick={() => setMethodId(m.id)}
                >
                  {methodId === m.id && <Check size={12} />}
                  {m.activity}
                </button>
              ))}
            </div>

            <hr className="rule" style={{ margin: '18px 0' }} />

            <div className="label" style={{ marginBottom: 10 }}>Data proyek</div>
            <div className="field">
              <span className="label">Nama proyek</span>
              <input
                className="inp"
                value={project}
                onChange={(e) => setProject(e.target.value)}
                placeholder="Gedung kantor 8 lantai"
              />
            </div>
            <div className="field">
              <span className="label">Lokasi / zona</span>
              <input
                className="inp"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Zona A, lantai 3"
              />
            </div>
            <div className="field">
              <span className="label">Disusun oleh</span>
              <input
                className="inp"
                value={prepared}
                onChange={(e) => setPrepared(e.target.value)}
                placeholder="Nama pelaksana"
              />
            </div>
            <div className="field">
              <span className="label">Revisi</span>
              <input className="inp" value={revision} onChange={(e) => setRevision(e.target.value)} />
            </div>

            <button
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: 6 }}
              onClick={() => window.print()}
            >
              <Printer size={13} /> Cetak / Simpan PDF
            </button>
          </div>
        </div>

        <div>
          <div className="doc" id="method-doc">
            <div className="doc-head">
              <div className="dtitle">Method statement</div>
              <h2>{method.activity}</h2>
              <div className="doc-meta">
                <div>
                  <div className="m-k">Proyek</div>
                  <div className="m-v">{project || 'N/A'}</div>
                </div>
                <div>
                  <div className="m-k">Lokasi</div>
                  <div className="m-v">{location || 'N/A'}</div>
                </div>
                <div>
                  <div className="m-k">Tanggal</div>
                  <div className="m-v">{today}</div>
                </div>
                <div>
                  <div className="m-k">Revisi</div>
                  <div className="m-v">{revision || 'R0'}</div>
                </div>
              </div>
            </div>

            <div className="doc-sec">
              <h3>1. Lingkup pekerjaan</h3>
              <p>{method.summary}</p>
            </div>

            <div className="doc-sec">
              <h3>2. Referensi</h3>
              <ul>
                {method.references.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="doc-sec">
              <h3>3. Urutan pelaksanaan</h3>
              <ol>
                {method.sequence.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>

            <div className="doc-sec">
              <h3>4. Kebutuhan tenaga</h3>
              <table className="doc-table">
                <thead>
                  <tr>
                    <th style={{ width: '55%' }}>Posisi</th>
                    <th style={{ width: '20%' }}>Jumlah</th>
                    <th style={{ width: '25%' }}>Satuan</th>
                  </tr>
                </thead>
                <tbody>
                  {method.crew.map((c) => (
                    <tr key={c.role}>
                      <td>{c.role}</td>
                      <td>{c.qty}</td>
                      <td>{c.unit}</td>
                    </tr>
                  ))}
                  <tr>
                    <td style={{ fontWeight: 600 }}>Total</td>
                    <td style={{ fontWeight: 600 }}>{method.crew.reduce((a, b) => a + b.qty, 0)}</td>
                    <td style={{ fontWeight: 600 }}>orang</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="doc-sec">
              <h3>5. Peralatan</h3>
              <ul>
                {method.equipment.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>

            <div className="doc-sec">
              <h3>6. Material</h3>
              <ul>
                {method.materials.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>

            <div className="doc-sec">
              <h3>7. Identifikasi bahaya dan pengendalian</h3>
              <table className="doc-table">
                <thead>
                  <tr>
                    <th style={{ width: '40%' }}>Bahaya</th>
                    <th>Pengendalian</th>
                  </tr>
                </thead>
                <tbody>
                  {method.hazards.map((h) => (
                    <tr key={h.hazard}>
                      <td>{h.hazard}</td>
                      <td>{h.control}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="doc-sec">
              <h3>8. Hold point dan inspeksi</h3>
              <table className="doc-table">
                <thead>
                  <tr>
                    <th style={{ width: '12%' }}>Kode</th>
                    <th style={{ width: '63%' }}>Titik inspeksi</th>
                    <th style={{ width: '25%' }}>Kategori</th>
                  </tr>
                </thead>
                <tbody>
                  {method.holdPoints.map((h) => (
                    <tr key={h.code}>
                      <td style={{ fontFamily: 'var(--mono)', fontSize: 9.5 }}>{h.code}</td>
                      <td>{h.description}</td>
                      <td>
                        <span className={`hold${h.witness === 'Hold' ? ' hold-w' : ''}`}>
                          {h.witness === 'Hold' && <Lock size={7} style={{ marginRight: 3, verticalAlign: 0 }} />}
                          {h.witness}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize: 10, color: '#6B6B66', marginTop: 8 }}>
                Hold berarti pekerjaan tidak boleh lanjut tanpa persetujuan. Witness berarti kehadiran dicatat
                tetapi pekerjaan boleh lanjut.
              </p>
            </div>

            <div className="doc-sec">
              <h3>9. Durasi dan produktivitas</h3>
              <p>
                Estimasi durasi: <strong>{method.durationDays} hari kerja</strong> per zona.
              </p>
              <p>{method.productivityNote}</p>
            </div>

            <div className="doc-sign">
              <div>
                <div className="s-k">Disusun oleh</div>
                <div className="s-line">{prepared || 'Nama dan tanda tangan'}</div>
              </div>
              <div>
                <div className="s-k">Diperiksa, site engineer</div>
                <div className="s-line">Nama dan tanda tangan</div>
              </div>
              <div>
                <div className="s-k">Disetujui, MK / konsultan</div>
                <div className="s-line">Nama dan tanda tangan</div>
              </div>
            </div>
          </div>

          <div className="no-print" style={{ marginTop: 14, display: 'flex', gap: 10 }}>
            <button className="btn" onClick={() => window.print()}>
              <FileDown size={13} /> Simpan sebagai PDF
            </button>
            <span style={{ fontSize: 12, color: 'var(--ink-4)', alignSelf: 'center' }}>
              Pilih "Save as PDF" pada dialog cetak.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
