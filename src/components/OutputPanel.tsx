import { Activity, Clock4, Route, TrendingDown } from 'lucide-react'
import { interventionCopy } from '../lib/data'
import type { SimulationResult } from '../lib/types'

interface OutputPanelProps {
  result: SimulationResult
}

export function OutputPanel({ result }: OutputPanelProps) {
  const best = interventionCopy[result.bestIntervention]

  return (
    <aside className="output-panel" id="evidence">
      <p className="panel-label">Simulation output</p>
      <MetricCard
        icon={<Activity size={18} />}
        label="Pressure score"
        note={`Baseline ${result.pressureBefore}`}
        trend="peak index"
        value={`${result.pressureAfter}`}
      />
      <MetricCard
        icon={<Clock4 size={18} />}
        label="Delay saved"
        note={`${result.personMinutesSaved.toLocaleString()} person-min saved`}
        trend="morning total"
        value={`${result.delaySavedMinutes} min`}
      />
      <section className="best-box">
        <div className="best-icon">
          <TrendingDown size={20} />
        </div>
        <div>
          <small>Best intervention</small>
          <strong>{best.title}</strong>
          <span>{best.short}</span>
        </div>
      </section>
      <section className="ranking">
        <p className="panel-label">Intervention ranking</p>
        {result.interventionScores.map((item, index) => (
          <div className="rank-row" key={item.key}>
            <b>{index + 1}</b>
            <span>
              <strong>{item.title}</strong>
              <small>{item.score}/100 pressure after</small>
            </span>
            <MiniSpark score={item.score} />
          </div>
        ))}
      </section>
      <section className="evidence-note">
        <Route size={18} />
        <span>Synthetic demo dataset; no official Ghana traffic data is claimed.</span>
      </section>
    </aside>
  )
}

interface MetricCardProps {
  icon: React.ReactNode
  label: string
  note: string
  trend: string
  value: string
}

function MetricCard({ icon, label, note, trend, value }: MetricCardProps) {
  return (
    <section className="metric-card">
      <div className="metric-heading">
        <span>{icon}</span>
        <small>{trend}</small>
      </div>
      <p>{label}</p>
      <strong>{value}</strong>
      <small>{note}</small>
    </section>
  )
}

function MiniSpark({ score }: { score: number }) {
  const bars = [22, 31, 45, 38, 62, 71, 54]
  return (
    <span className="mini-spark" aria-label={`Score ${score}`}>
      {bars.map((bar, index) => (
        <i key={index} style={{ height: `${Math.max(10, bar - (score - 62) * 0.25)}%` }} />
      ))}
    </span>
  )
}
