import { Pause, Play } from 'lucide-react'
import type { SimulationResult } from '../lib/types'

interface TimelineStripProps {
  mode: 'before' | 'after'
  onModeChange: (mode: 'before' | 'after') => void
  result: SimulationResult
}

export function TimelineStrip({ mode, onModeChange, result }: TimelineStripProps) {
  return (
    <footer className="timeline-strip">
      <div className="timeline-control">
        <span className="live-dot">Live</span>
        <button aria-label="Pause simulation playback" type="button">
          <Pause size={15} />
        </button>
        <button aria-label="Play simulation playback" className="play-control" type="button">
          <Play size={18} fill="currentColor" />
        </button>
        <strong>07:42</strong>
      </div>
      <div className="timeline-chart" aria-label="Morning pressure timeline">
        {result.timeline.map((point) => (
          <span className="time-bar" key={point.label}>
            <i
              className={mode === 'before' ? 'before' : 'after'}
              style={{ height: `${mode === 'before' ? point.before : point.after}%` }}
            />
            <small>{point.label}</small>
          </span>
        ))}
      </div>
      <div className="mode-switch" aria-label="Simulation mode">
        <button
          className={mode === 'before' ? 'selected' : ''}
          onClick={() => onModeChange('before')}
          type="button"
        >
          Before
        </button>
        <button
          className={mode === 'after' ? 'selected' : ''}
          onClick={() => onModeChange('after')}
          type="button"
        >
          After
        </button>
      </div>
    </footer>
  )
}
