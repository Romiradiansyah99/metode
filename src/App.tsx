import { useEffect, useState } from 'react'
import {
  HardHat,
  Network,
  FileSignature,
  Ruler,
  Scale,
  Users,
  ChevronRight,
  Home,
  CalendarDays,
} from 'lucide-react'

import HomePage from './pages/HomePage'
import SubmissionsPage from './pages/SubmissionsPage'
import MethodPage from './pages/MethodPage'
import DrawingsPage from './pages/DrawingsPage'
import ContractPage from './pages/ContractPage'
import ResourcePage from './pages/ResourcePage'
import CalendarPage from './pages/CalendarPage'

export type PageKey =
  | 'home'
  | 'submission'
  | 'calendar'
  | 'method'
  | 'drawing'
  | 'contract'
  | 'resource'

const NAV: { key: PageKey; label: string; group: string; icon: any; idx: string }[] = [
  { key: 'home', label: 'Ikhtisar', group: 'Ringkasan', icon: Home, idx: '' },
  { key: 'submission', label: 'Peta Submission', group: 'Alur Kerja', icon: Network, idx: '01' },
  { key: 'calendar', label: 'Jadwal Submission', group: 'Alur Kerja', icon: CalendarDays, idx: '02' },
  { key: 'method', label: 'Method Statement', group: 'Alur Kerja', icon: FileSignature, idx: '03' },
  { key: 'drawing', label: 'Baca Gambar', group: 'Alur Kerja', icon: Ruler, idx: '04' },
  { key: 'contract', label: 'Kontrak 101', group: 'Bisnis', icon: Scale, idx: '05' },
  { key: 'resource', label: 'Tenaga & Material', group: 'Bisnis', icon: Users, idx: '06' },
]

const TITLES: Record<PageKey, string> = {
  home: 'Ikhtisar',
  submission: 'Peta Submission',
  calendar: 'Jadwal Submission',
  method: 'Method Statement',
  drawing: 'Baca Gambar',
  contract: 'Kontrak 101',
  resource: 'Tenaga & Material',
}

export default function App() {
  const [page, setPage] = useState<PageKey>(() => {
    const hash = window.location.hash.replace('#/', '') as PageKey
    return hash && TITLES[hash] ? hash : 'home'
  })

  useEffect(() => {
    const read = () => {
      const hash = window.location.hash.replace('#/', '') as PageKey
      if (hash && TITLES[hash]) setPage(hash)
    }
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])

  const navigate = (p: PageKey) => {
    setPage(p)
    if (window.location.hash !== `#/${p}`) window.history.replaceState(null, '', `#/${p}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  let group = ''
  const nav: JSX.Element[] = []
  NAV.forEach((item) => {
    if (item.group !== group) {
      group = item.group
      nav.push(
        <div className="rail-group" key={`g-${group}`}>
          {group}
        </div>
      )
    }
    const Icon = item.icon
    nav.push(
      <button
        key={item.key}
        className={`nav-item${page === item.key ? ' active' : ''}`}
        onClick={() => navigate(item.key)}
      >
        <Icon size={15} strokeWidth={1.6} />
        <span>{item.label}</span>
        {item.idx && <span className="idx">{item.idx}</span>}
      </button>
    )
  })

  return (
    <div className="shell">
      <aside className="rail">
        <div className="rail-brand">
          <div className="rail-mark">
            <HardHat size={19} strokeWidth={1.7} />
            <span>Metode</span>
          </div>
          <div className="rail-sub">Contractor OS</div>
        </div>
        <nav className="rail-nav">{nav}</nav>
        <div className="rail-foot">
          v0.1 demo
          <br />
          Prototype
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div className="crumb">
            <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.1em' }}>
              METODE
            </span>
            <ChevronRight size={12} style={{ opacity: 0.4 }} />
            <b>{TITLES[page]}</b>
          </div>
          <div className="topbar-right">
            <span className="badge-demo">Demo</span>
          </div>
        </div>

        {page === 'home' && <HomePage onNavigate={navigate} />}
        {page === 'submission' && <SubmissionsPage />}
        {page === 'calendar' && <CalendarPage />}
        {page === 'method' && <MethodPage />}
        {page === 'drawing' && <DrawingsPage />}
        {page === 'contract' && <ContractPage />}
        {page === 'resource' && <ResourcePage />}
      </main>
    </div>
  )
}
