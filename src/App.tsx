import { useMemo, useState } from 'react'
import { CorridorMap } from './components/CorridorMap'
import { OutputPanel } from './components/OutputPanel'
import { ScenarioPanel } from './components/ScenarioPanel'
import { TimelineStrip } from './components/TimelineStrip'
import { TopBar } from './components/TopBar'
import { defaultScenario } from './lib/data'
import { simulateScenario } from './lib/simulation'
import type { Scenario } from './lib/types'

export function App() {
  const [scenario, setScenario] = useState<Scenario>(defaultScenario)
  const [runCount, setRunCount] = useState(3)
  const [mode, setMode] = useState<'before' | 'after'>('after')
  const result = useMemo(() => simulateScenario(scenario), [scenario])

  return (
    <div className="app-shell">
      <TopBar onRun={() => setRunCount((count) => count + 1)} runCount={runCount} />
      <main className="workspace">
        <ScenarioPanel onScenarioChange={setScenario} scenario={scenario} />
        <div className="center-column">
          <CorridorMap mode={mode} result={result} />
          <TimelineStrip mode={mode} onModeChange={setMode} result={result} />
        </div>
        <OutputPanel result={result} />
      </main>
    </div>
  )
}
