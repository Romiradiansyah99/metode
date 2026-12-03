import { useState } from 'react'
import { ChevronDown, AlertTriangle, Clock } from 'lucide-react'
import { submissions } from '../data/submissions'

export default function SubmissionsPage() {
  const [openPhase, setOpenPhase] = useState<string | null>('p0')
  const [openItem, setOpenItem] = useState<string | null>('p0-1')

  return (
    <div className="page">
      <div className="ph">
        <div className="ph-eyebrow">Modul 01</div>
        <h1>Peta Submission</h1>
        <p>
          Urutan dokumen yang harus kamu serahkan sepanjang proyek. Empat fase, 15 dokumen. Setiap baris
          menunjukkan siapa menyerahkan ke siapa, SLA harinya, dan alasan penolakan yang paling sering terjadi.
        </p>
      </div>

      {submissions.map((phase) => {
        const isOpen = openPhase === phase.id
        return (
          <div className="phase" key={phase.id}>
            <button
              className="phase-head"
              onClick={() => setOpenPhase(isOpen ? null : phase.id)}
            >
              <span className="phase-no num">{phase.no}</span>
              <span className="phase-title">{phase.title}</span>
              <span className="phase-meta">
                <span className="win">{phase.window}</span>
                <span className="tag">{phase.items.length} dokumen</span>
                <ChevronDown
                  size={15}
                  style={{
                    transform: isOpen ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.2s',
                    color: 'var(--ink-3)',
                  }}
                />
              </span>
            </button>

            {isOpen && (
              <>
                <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--line)' }}>
                  <p style={{ fontSize: 12.8, color: 'var(--ink-2)', maxWidth: '78ch' }}>{phase.intent}</p>
                </div>
                {phase.items.map((item) => {
                  const itemOpen = openItem === item.id
                  return (
                    <div key={item.id}>
                      <div
                        className={`sub-row${itemOpen ? ' open' : ''}`}
                        onClick={() => setOpenItem(itemOpen ? null : item.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') setOpenItem(itemOpen ? null : item.id)
                        }}
                      >
                        <span className="sub-dot" />
                        <div>
                          <div className="sub-name">{item.name}</div>
                          <div className="sub-role">{item.from} ke {item.to}</div>
                        </div>
                        <span className="sub-hide">
                          <span className={`tag${item.status === 'kondisional' ? '' : ' tag-amber'}`}>
                            {item.status}
                          </span>
                        </span>
                        <span className="sub-hide mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>
                          <Clock size={10} style={{ marginRight: 4, verticalAlign: -1 }} />
                          {item.sla} hari
                        </span>
                      </div>

                      {itemOpen && (
                        <div className="sub-detail">
                          <div className="label" style={{ marginBottom: 4 }}>Pemicu</div>
                          <p style={{ fontSize: 12.8, color: 'var(--ink)', marginBottom: 14 }}>{item.trigger}</p>

                          <div className="label" style={{ marginBottom: 6 }}>Dokumen yang harus disiapkan</div>
                          <ul style={{ paddingLeft: 16, marginBottom: 16 }}>
                            {item.documents.map((d) => (
                              <li key={d} style={{ fontSize: 12.5, color: 'var(--ink-2)', marginBottom: 3 }}>
                                {d}
                              </li>
                            ))}
                          </ul>

                          <div className="label" style={{ marginBottom: 2 }}>
                            <AlertTriangle size={10} style={{ marginRight: 4, verticalAlign: -1 }} />
                            Kenapa biasanya ditolak
                          </div>
                          <div className="defect-list">
                            {item.rejections.map((r, i) => (
                              <div className="defect" key={r.reason}>
                                <span className="n num">{String(i + 1).padStart(2, '0')}</span>
                                <div>
                                  <div style={{ color: 'var(--ink)', marginBottom: 2 }}>{r.reason}</div>
                                  <div style={{ color: 'var(--ink-3)', fontSize: 12 }}>{r.fix}</div>
                                </div>
                              </div>
                            ))}
                          </div>

                          {item.note && (
                            <div
                              style={{
                                marginTop: 14,
                                paddingTop: 12,
                                borderTop: '1px solid var(--line)',
                                fontSize: 12.5,
                                color: 'var(--ink-2)',
                                fontStyle: 'italic',
                              }}
                            >
                              {item.note}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}
