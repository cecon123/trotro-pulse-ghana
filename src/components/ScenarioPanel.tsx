import { CloudRain, Clock3, MapPinned, SlidersHorizontal, UsersRound } from 'lucide-react'
import { interventionCopy } from '../lib/data'
import type { InterventionKey, Scenario } from '../lib/types'

interface ScenarioPanelProps {
  scenario: Scenario
  onScenarioChange: (scenario: Scenario) => void
}

const interventionKeys: InterventionKey[] = [
  'staggerDepartures',
  'shiftStop',
  'schoolSmoothing',
]

export function ScenarioPanel({ scenario, onScenarioChange }: ScenarioPanelProps) {
  const setNumber = (key: 'fleetDensity' | 'stopDwellSeconds' | 'rainSlowdown', value: number) =>
    onScenarioChange({ ...scenario, [key]: value })

  const toggleIntervention = (key: InterventionKey) =>
    onScenarioChange({
      ...scenario,
      interventions: { ...scenario.interventions, [key]: !scenario.interventions[key] },
    })

  return (
    <aside className="scenario-panel" id="scenario">
      <p className="panel-label">Scenario controls</p>
      <div className="select-row">
        <MapPinned size={19} />
        <span>
          <small>Corridor</small>
          Kaneshie -&gt; Circle
        </span>
      </div>
      <div className="select-row">
        <Clock3 size={19} />
        <span>
          <small>Time window</small>
          {scenario.timeWindow}
        </span>
      </div>
      <div className="select-row">
        <CloudRain size={19} />
        <span>
          <small>Weather</small>
          {scenario.weather}
        </span>
      </div>
      <div className="select-row">
        <UsersRound size={19} />
        <span>
          <small>Event pulse</small>
          {scenario.eventPulse}
        </span>
      </div>

      <div className="slider-group">
        <Slider
          label="Fleet density"
          max={100}
          min={35}
          unit="%"
          value={scenario.fleetDensity}
          onChange={(value) => setNumber('fleetDensity', value)}
        />
        <Slider
          label="Stop dwell time"
          max={90}
          min={15}
          unit="s"
          value={scenario.stopDwellSeconds}
          onChange={(value) => setNumber('stopDwellSeconds', value)}
        />
        <Slider
          label="Rain slowdown"
          max={30}
          min={0}
          unit="%"
          value={scenario.rainSlowdown}
          onChange={(value) => setNumber('rainSlowdown', value)}
        />
      </div>

      <div className="intervention-list" id="interventions">
        <p className="panel-label">Interventions</p>
        {interventionKeys.map((key) => (
          <button
            className={`intervention-toggle ${scenario.interventions[key] ? 'selected' : ''}`}
            key={key}
            onClick={() => toggleIntervention(key)}
            type="button"
          >
            <SlidersHorizontal size={17} />
            <span>
              <strong>{interventionCopy[key].title}</strong>
              <small>{interventionCopy[key].short}</small>
            </span>
            <i aria-hidden="true" />
          </button>
        ))}
      </div>
      <p className="data-note">Synthetic demo data. It is not official traffic data.</p>
    </aside>
  )
}

interface SliderProps {
  label: string
  min: number
  max: number
  value: number
  unit: string
  onChange: (value: number) => void
}

function Slider({ label, min, max, onChange, unit, value }: SliderProps) {
  return (
    <label className="slider-control">
      <span>
        {label}
        <strong>
          {value}
          {unit}
        </strong>
      </span>
      <input
        max={max}
        min={min}
        onChange={(event) => onChange(Number(event.target.value))}
        type="range"
        value={value}
      />
    </label>
  )
}
