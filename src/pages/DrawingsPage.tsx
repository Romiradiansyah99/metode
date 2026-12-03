import { useState } from 'react'
import { Check, FileText, ListChecks } from 'lucide-react'
import { drawingTypes, readingSteps, prelimChecks } from '../data/drawings'
import { usePersisted } from '../lib/usePersisted'

export default function DrawingsPage() {
  const [done, setDone] = usePersisted<Record<string, boolean>>('metode.checks', {})
  const [tab, setTab] = useState<'steps' | 'checks'>('steps')

  const toggle = (id: string) => setDone((d) => ({ ...d, [id]: !d[id] }))
  const count = prelimChecks.filter((c) => done[c.id]).length

  return (
    <div className="page">
      <div className="ph">
        <div className="ph-eyebrow">Modul 04</div>
        <h1>Baca Gambar</h1>
        <p>
          Gambar yang salah dibaca menghasilkan pekerjaan yang dibongkar. Tiga bagian: jenis gambar dan statusnya,
          cara membaca sepuluh langkah, dan sepuluh pemeriksaan wajib sebelum mulai kerja.
        </p>
      </div>

      <div className="label" style={{ marginBottom: 10 }}>Jenis gambar dan statusnya</div>
      <div className="panel" style={{ overflow: 'hidden', marginBottom: 26 }}>
        {drawingTypes.map((d, i) => (
          <div
            key={d.code}
            style={{
              display: 'grid',
              gridTemplateColumns: '58px 1fr 164px',
              gap: 14,
              padding: '14px 18px',
              borderBottom: i === drawingTypes.length - 1 ? 'none' : '1px solid var(--line)',
              alignItems: 'start',
            }}
          >
            <div className="mono" style={{ fontSize: 10.5, color: 'var(--amber)', paddingTop: 2 }}>{d.code}</div>
            <div>
              <div style={{ fontSize: 13, marginBottom: 3 }}>{d.name}</div>
              <div style={{ fontSize: 12.3, color: 'var(--ink-2)', marginBottom: 4 }}>{d.purpose}</div>
              <div style={{ fontSize: 11.8, color: 'var(--ink-3)' }}>{d.use}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className={`tag${d.status.includes('Untuk pelaksanaan') ? ' tag-amber' : ''}`}>
                {d.status}
              </span>
              <div className="mono" style={{ fontSize: 9.5, color: 'var(--ink-4)', marginTop: 5 }}>
                {d.issuedBy}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, alignItems: 'center' }}>
        <button
          className={`btn btn-sm${tab === 'steps' ? ' btn-primary' : ''}`}
          onClick={() => setTab('steps')}
        >
          <FileText size={12} /> Cara membaca
        </button>
        <button
          className={`btn btn-sm${tab === 'checks' ? ' btn-primary' : ''}`}
          onClick={() => setTab('checks')}
        >
          <ListChecks size={12} /> Checklist pra-kerja
        </button>
        {tab === 'checks' && (
          <span className="mono" style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--ink-3)' }}>
            {count} / {prelimChecks.length} selesai
          </span>
        )}
      </div>

      {tab === 'steps' && (
        <div className="panel panel-pad">
          <div className="steps-list">
            {readingSteps.map((s) => (
              <div className="step-row" key={s.no}>
                <span className="step-n num">{s.no}</span>
                <div>
                  <div className="step-t">{s.title}</div>
                  <div className="step-d">{s.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'checks' && (
        <div className="panel panel-pad">
          <div style={{ marginBottom: 14 }}>
            <div className="meter">
              <i style={{ width: `${(count / prelimChecks.length) * 100}%`, transition: 'width 0.3s' }} />
            </div>
          </div>
          {prelimChecks.map((c) => (
            <button
              key={c.id}
              className={`check-item${done[c.id] ? ' done' : ''}`}
              onClick={() => toggle(c.id)}
            >
              <span className="check-box">{done[c.id] && <Check size={10} strokeWidth={3} />}</span>
              <div>
                <div className="check-t">{c.title}</div>
                <div className="check-d">{c.detail}</div>
              </div>
            </button>
          ))}
          <p style={{ fontSize: 12, color: 'var(--ink-4)', marginTop: 16, borderTop: '1px solid var(--line)', paddingTop: 12 }}>
            Semua sepuluh harus tercentang sebelum pekerjaan dimulai. Kalau ada yang belum, itu bukan alasan untuk
            mulai dan berharap. Itu alasan untuk mengirim RFI hari ini.
          </p>
        </div>
      )}
    </div>
  )
}
