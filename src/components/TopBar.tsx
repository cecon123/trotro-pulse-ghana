import { BarChart3, BusFront, Map, Play, ShieldCheck } from 'lucide-react'

interface TopBarProps {
  onRun: () => void
  runCount: number
}

export function TopBar({ onRun, runCount }: TopBarProps) {
  return (
    <header className="top-bar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          <BusFront size={21} strokeWidth={2.3} />
        </span>
        <span>TroTroPulse</span>
      </div>
      <nav className="main-nav" aria-label="Primary">
        <a className="nav-item active" href="#scenario">
          <Map size={17} />
          Scenario
        </a>
        <a className="nav-item" href="#interventions">
          <ShieldCheck size={17} />
          Interventions
        </a>
        <a className="nav-item" href="#evidence">
          <BarChart3 size={17} />
          Evidence
        </a>
      </nav>
      <button className="run-button" onClick={onRun} type="button">
        <Play size={16} fill="currentColor" />
        Run simulation
        <span>{runCount}</span>
      </button>
    </header>
  )
}
