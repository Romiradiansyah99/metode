import { useState } from 'react'
import { ChevronDown, ShieldAlert, ArrowRight, MessageSquareQuote } from 'lucide-react'
import { clauses } from '../data/clauses'

export default function ContractPage() {
  const [open, setOpen] = useState<string | null>('c1')

  return (
    <div className="page">
      <div className="ph">
        <div className="ph-eyebrow">Modul 05</div>
        <h1>Kontrak 101</h1>
        <p>
          Delapan klausul yang paling sering membuat kontraktor kehilangan uang. Untuk setiap klausul: apa isinya,
          apa risikonya, langkah konkret sebelum tanda tangan, dan satu skenario nyata.
        </p>
      </div>

      {clauses.map((c) => {
        const isOpen = open === c.id
        return (
          <div className="clause" key={c.id}>
            <button className="clause-head" onClick={() => setOpen(isOpen ? null : c.id)}>
              <span className="clause-n num">{c.no}</span>
              <span className="clause-t">{c.title}</span>
              <ChevronDown
                size={15}
                style={{
                  marginLeft: 'auto',
                  transform: isOpen ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s',
                  color: 'var(--ink-3)',
                  flex: '0 0 auto',
                }}
              />
            </button>

            {isOpen && (
              <div className="clause-body">
                <div className="clause-3">
                  <div>
                    <div className="k">Isinya</div>
                    <div className="v">{c.what}</div>
                  </div>
                  <div>
                    <div className="k">
                      <ShieldAlert size={9} style={{ marginRight: 3, verticalAlign: -1 }} />
                      Risikonya
                    </div>
                    <div className="v">{c.risk}</div>
                  </div>
                  <div>
                    <div className="k">
                      <ArrowRight size={9} style={{ marginRight: 3, verticalAlign: -1 }} />
                      Yang harus kamu lakukan
                    </div>
                    <div className="v">{c.action}</div>
                  </div>
                </div>

                <div
                  style={{
                    borderLeft: '2px solid var(--amber)',
                    paddingLeft: 14,
                    display: 'flex',
                    gap: 10,
                    alignItems: 'flex-start',
                  }}
                >
                  <MessageSquareQuote size={14} style={{ color: 'var(--amber)', flex: '0 0 auto', marginTop: 2 }} />
                  <div>
                    <div className="label" style={{ marginBottom: 4 }}>Skenario yang sering terjadi</div>
                    <div style={{ fontSize: 12.8, color: 'var(--ink-2)', lineHeight: 1.55 }}>{c.scenario}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )
      })}

      <div
        className="panel panel-pad"
        style={{ marginTop: 18, background: 'var(--bg-inset)', borderColor: 'rgba(224,163,60,0.22)' }}
      >
        <div className="label" style={{ marginBottom: 7, color: 'var(--amber)' }}>Aturan tunggal</div>
        <p style={{ fontSize: 13.2, color: 'var(--ink-2)', maxWidth: '76ch' }}>
          Kalau sesuatu tidak tertulis, itu tidak ada. Bukan soal tidak percaya. Ini soal enam bulan lagi ingatan
          orang berbeda, dan yang akan dipakai adalah dokumen. Kontraktor yang menang klaim bukan yang paling benar,
          tapi yang punya kertas paling rapi.
        </p>
      </div>
    </div>
  )
}
