import { useMemo } from 'react'
import { Calendar, RotateCcw, Download, Info } from 'lucide-react'
import { submissions } from '../data/submissions'
import { timing } from '../data/timing'
import { usePersisted, addWorkDays, fmtDate, daysBetween } from '../lib/usePersisted'

interface Row {
  id: string
  name: string
  phase: string
  from: string
  to: string
  sla: number
  window: 'before' | 'during' | 'end'
  due: Date
  prepare: Date
  status: 'lewat' | 'mendesak' | 'aman'
  phaseLabel: string
}

const allItems = submissions.flatMap((p) =>
  p.items.map((i) => ({ ...i, phaseNo: p.no, phaseTitle: p.title }))
)

const WINDOW_LABEL: Record<Row['window'], string> = {
  before: 'Sebelum mulai',
  during: 'Selama konstruksi',
  end: 'Menjelang serah terima',
}

export default function CalendarPage() {
  const [startStr, setStartStr] = usePersisted('metode.cal.start2', '')
  const [duration, setDuration] = usePersisted('metode.cal.dur', '180')
  const [done, setDone] = usePersisted<Record<string, boolean>>('metode.cal.done2', {})
  const [filter, setFilter] = usePersisted<'all' | Row['window']>('metode.cal.filter', 'all')

  const today = useMemo(() => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
  }, [])

  const workStart = useMemo(() => {
    if (!startStr) return null
    const d = new Date(startStr + 'T00:00:00')
    return isNaN(d.getTime()) ? null : d
  }, [startStr])

  const durDays = Math.max(1, parseInt(duration) || 180)
  const workEnd = useMemo(() => (workStart ? addWorkDays(workStart, durDays) : null), [workStart, durDays])

  const rows = useMemo<Row[]>(() => {
    if (!workStart || !workEnd) return []
    return allItems
      .map((item) => {
        const t = timing[item.id] ?? { when: 'before' as const, days: 14 }
        let due: Date
        if (t.when === 'before') due = addWorkDays(workStart, -t.days)
        else if (t.when === 'during') due = addWorkDays(workStart, t.days)
        else due = addWorkDays(workEnd, -t.days)

        const prepare = addWorkDays(due, -Math.max(2, Math.ceil(item.sla * 0.8)))
        const dLeft = daysBetween(today, due)
        const status: Row['status'] = dLeft < 0 ? 'lewat' : dLeft <= 3 ? 'mendesak' : 'aman'
        return {
          id: item.id,
          name: item.name,
          phase: item.phaseNo,
          from: item.from,
          to: item.to,
          sla: item.sla,
          window: t.when,
          due,
          prepare,
          status,
          phaseLabel: item.phaseTitle,
        }
      })
      .sort((a, b) => a.due.getTime() - b.due.getTime())
  }, [workStart, workEnd, today])

  const visible = useMemo(
    () => (filter === 'all' ? rows : rows.filter((r) => r.window === filter)),
    [rows, filter]
  )

  const counts = useMemo(() => {
    const open = rows.filter((r) => !done[r.id])
    return {
      total: rows.length,
      lewat: open.filter((r) => r.status === 'lewat').length,
      mendesak: open.filter((r) => r.status === 'mendesak').length,
      selesai: rows.filter((r) => done[r.id]).length,
    }
  }, [rows, done])

  const exportCsv = () => {
    const head = ['Fase', 'Dokumen', 'Dari', 'Ke', 'Periode', 'SLA (hari)', 'Mulai siapkan', 'Batas kirim', 'Status']
    const body = visible.map((r) => [
      `${r.phase} ${r.phaseLabel}`,
      r.name,
      r.from,
      r.to,
      WINDOW_LABEL[r.window],
      String(r.sla),
      fmtDate(r.prepare),
      fmtDate(r.due),
      done[r.id] ? 'selesai' : r.status,
    ])
    const csv = [head, ...body]
      .map((line) => line.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\r\n')
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `jadwal-submission-${startStr || 'kosong'}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="page">
      <div className="ph">
        <div className="ph-eyebrow">Modul 02</div>
        <h1>Jadwal Submission</h1>
        <p>
          Masukkan tanggal mulai kerja dan durasi program. Setiap submission ditempatkan di titik yang benar
          dalam siklus proyek: sebelum mulai, selama konstruksi, atau menjelang serah terima. Hasilnya tanggal
          nyata, bukan daftar yang harus kamu tafsirkan sendiri.
        </p>
      </div>

      <div className="panel panel-pad" style={{ marginBottom: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 14, alignItems: 'end' }}>
          <div className="field" style={{ marginBottom: 0 }}>
            <span className="label">
              <Calendar size={10} style={{ marginRight: 4, verticalAlign: -1 }} />
              Tanggal mulai kerja
            </span>
            <input
              className="inp"
              type="date"
              value={startStr}
              onChange={(e) => setStartStr(e.target.value)}
            />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <span className="label">Durasi program (hari kerja)</span>
            <input
              className="inp"
              type="number"
              min="1"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn" onClick={exportCsv} disabled={!visible.length}>
              <Download size={13} /> CSV
            </button>
            <button
              className="btn"
              onClick={() => {
                setStartStr('')
                setDone({})
              }}
              title="Hapus tanggal dan centang"
            >
              <RotateCcw size={13} />
            </button>
          </div>
        </div>

        {workStart && workEnd && (
          <div
            style={{
              marginTop: 14,
              paddingTop: 12,
              borderTop: '1px solid var(--line)',
              display: 'flex',
              gap: 26,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div className="label" style={{ fontSize: 8.5 }}>Mulai</div>
              <div className="num" style={{ fontSize: 12 }}>{fmtDate(workStart)}</div>
            </div>
            <div>
              <div className="label" style={{ fontSize: 8.5 }}>Selesai</div>
              <div className="num" style={{ fontSize: 12 }}>{fmtDate(workEnd)}</div>
            </div>
            <div>
              <div className="label" style={{ fontSize: 8.5 }}>Hari kalender</div>
              <div className="num" style={{ fontSize: 12 }}>{daysBetween(workStart, workEnd)}</div>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: 7, alignItems: 'flex-start', marginTop: 14 }}>
          <Info size={12} style={{ color: 'var(--ink-4)', flex: '0 0 auto', marginTop: 2 }} />
          <p style={{ fontSize: 11.5, color: 'var(--ink-4)', lineHeight: 1.55 }}>
            Item konstruksi seperti inspeksi dan laporan harian ditempatkan selama pekerjaan berjalan, bukan
            sebelum. Hitungan memakai hari kerja, Minggu dilewati.
          </p>
        </div>
      </div>

      {!workStart && (
        <div className="panel panel-pad" style={{ textAlign: 'center', padding: '54px 24px' }}>
          <Calendar size={22} style={{ color: 'var(--ink-4)', marginBottom: 12 }} />
          <div style={{ fontSize: 13.5, color: 'var(--ink-2)', marginBottom: 6 }}>
            Belum ada tanggal mulai
          </div>
          <div style={{ fontSize: 12.3, color: 'var(--ink-4)', maxWidth: '48ch', margin: '0 auto' }}>
            Isi tanggal mulai dan durasi program di atas. Jadwal 15 dokumen langsung dihitung.
          </div>
        </div>
      )}

      {workStart && (
        <>
          <div className="thesis" style={{ marginBottom: 14 }}>
            <div>
              <div className="k">Total dokumen</div>
              <div className="v num" style={{ fontSize: 21 }}>{counts.total}</div>
            </div>
            <div>
              <div className="k">Lewat tanggal</div>
              <div className="v num" style={{ fontSize: 21, color: counts.lewat ? 'var(--red)' : 'var(--ink)' }}>
                {counts.lewat}
              </div>
            </div>
            <div>
              <div className="k">Mendesak, 3 hari</div>
              <div className="v num" style={{ fontSize: 21, color: counts.mendesak ? 'var(--amber)' : 'var(--ink)' }}>
                {counts.mendesak}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
            {(
              [
                ['all', `Semua (${rows.length})`],
                ['before', `Sebelum mulai (${rows.filter((r) => r.window === 'before').length})`],
                ['during', `Selama konstruksi (${rows.filter((r) => r.window === 'during').length})`],
                ['end', `Serah terima (${rows.filter((r) => r.window === 'end').length})`],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                className={`btn btn-sm${filter === k ? ' btn-primary' : ''}`}
                onClick={() => setFilter(k)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="panel" style={{ overflow: 'hidden' }}>
            {visible.map((r, i) => {
              const isDone = done[r.id]
              return (
                <div
                  key={r.id}
                  className="cal-row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'auto 1fr 96px 96px 24px',
                    gap: 13,
                    padding: '11px 18px',
                    borderBottom: i === visible.length - 1 ? 'none' : '1px solid var(--line)',
                    alignItems: 'center',
                    opacity: isDone ? 0.4 : 1,
                  }}
                >
                  <span
                    className={`tag${
                      isDone
                        ? ' tag-green'
                        : r.status === 'lewat'
                        ? ' tag-red'
                        : r.status === 'mendesak'
                        ? ' tag-amber'
                        : ''
                    }`}
                    style={{ minWidth: 62, justifyContent: 'center' }}
                  >
                    {isDone ? 'selesai' : r.status}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12.7, marginBottom: 2 }}>{r.name}</div>
                    <div className="mono" style={{ fontSize: 9.5, color: 'var(--ink-4)' }}>
                      {r.phase} · {WINDOW_LABEL[r.window]} · SLA {r.sla} hari
                    </div>
                  </div>
                  <div className="cal-dates" style={{ display: 'contents' }}>
                    <div className="cal-date" style={{ textAlign: 'right' }}>
                      <div className="label" style={{ fontSize: 8 }}>Mulai siapkan</div>
                      <div className="num" style={{ fontSize: 11 }}>{fmtDate(r.prepare)}</div>
                    </div>
                    <div className="cal-date" style={{ textAlign: 'right' }}>
                      <div className="label" style={{ fontSize: 8 }}>Batas kirim</div>
                      <div className="num" style={{ fontSize: 11 }}>{fmtDate(r.due)}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setDone({ ...done, [r.id]: !done[r.id] })}
                    aria-label={isDone ? 'Tandai belum selesai' : 'Tandai selesai'}
                    style={{
                      width: 17,
                      height: 17,
                      borderRadius: 2,
                      border: `1px solid ${isDone ? 'var(--green)' : 'var(--line-strong)'}`,
                      background: isDone ? 'var(--green)' : 'transparent',
                      display: 'grid',
                      placeItems: 'center',
                      color: '#0A0B0C',
                      fontSize: 10,
                      flex: '0 0 auto',
                    }}
                  >
                    {isDone ? '✓' : ''}
                  </button>
                </div>
              )
            })}
          </div>

          <p style={{ fontSize: 12, color: 'var(--ink-4)', marginTop: 14, maxWidth: '80ch', lineHeight: 1.6 }}>
            Status dihitung terhadap hari ini, {fmtDate(today)}. Centang dan tanggal tersimpan di browser ini,
            jadi jadwalnya masih ada besok tanpa mengisi ulang.
          </p>
        </>
      )}
    </div>
  )
}
