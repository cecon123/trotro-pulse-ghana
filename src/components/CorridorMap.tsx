import { Bus, GraduationCap, Landmark, LocateFixed, Store } from 'lucide-react'
import { nodes } from '../lib/data'
import type { SimulationResult } from '../lib/types'

interface CorridorMapProps {
  result: SimulationResult
  mode: 'before' | 'after'
}

const pressureColor = (value: number) => {
  if (value >= 88) return '#dc1f42'
  if (value >= 74) return '#f5b51b'
  return '#059669'
}

const nodeIcon = (type: string) => {
  if (type === 'market') return <Store size={13} />
  if (type === 'school') return <GraduationCap size={13} />
  if (type === 'junction') return <Landmark size={13} />
  return <Bus size={13} />
}

export function CorridorMap({ mode, result }: CorridorMapProps) {
  return (
    <section className="map-stage" aria-label="Synthetic corridor map">
      <div className="map-meta">
        <span>
          Pressure index
          <strong>
            {mode === 'before' ? result.pressureBefore : result.pressureAfter}
            /100
          </strong>
        </span>
        <span className="compass">
          <LocateFixed size={16} />
          N
        </span>
      </div>
      <svg className="corridor-svg" viewBox="0 0 1000 640" role="img">
        <title>Kaneshie to Circle corridor pressure simulation</title>
        <defs>
          <linearGradient id="shore" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#e9f7ff" />
            <stop offset="100%" stopColor="#d5f1ff" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="9" floodColor="#10243d" floodOpacity="0.12" stdDeviation="12" />
          </filter>
        </defs>
        <rect fill="#f8fbfd" height="640" width="1000" />
        <path d="M0 520 C180 500 225 544 340 520 C470 492 548 548 686 514 C820 481 880 522 1000 494 L1000 640 L0 640 Z" fill="url(#shore)" />
        <g className="map-grid">
          {Array.from({ length: 16 }).map((_, index) => (
            <path
              d={`M${index * 72 - 60} 0 C${index * 67} 170 ${index * 74 - 90} 350 ${index * 70} 640`}
              key={`v-${index}`}
            />
          ))}
          {Array.from({ length: 10 }).map((_, index) => (
            <path d={`M0 ${index * 64 + 24} C280 ${index * 54} 680 ${index * 76} 1000 ${index * 62}`} key={`h-${index}`} />
          ))}
        </g>
        <path className="ghost-route" d="M168 112 C116 202 248 253 310 286 C396 333 428 322 515 367 C628 425 588 515 735 530 C830 540 839 603 895 556" />
        {result.segments.map((segment, index) => {
          const start = nodes.find((node) => node.id === segment.from)!
          const end = nodes.find((node) => node.id === segment.to)!
          const pressure = mode === 'before' ? segment.pressureBefore : segment.pressureAfter
          const midX = (start.x + end.x) * 5
          const midY = (start.y + end.y) * 3.1
          const curve = index % 2 === 0 ? 42 : -36
          return (
            <g key={segment.id}>
              <path
                className="route-halo"
                d={`M${start.x * 10} ${start.y * 6.4} Q${midX + curve} ${midY - 28} ${end.x * 10} ${end.y * 6.4}`}
              />
              <path
                className="route-pressure"
                d={`M${start.x * 10} ${start.y * 6.4} Q${midX + curve} ${midY - 28} ${end.x * 10} ${end.y * 6.4}`}
                style={{ stroke: pressureColor(pressure), strokeWidth: 18 - index * 0.6 }}
              />
              <path
                className="route-flow"
                d={`M${start.x * 10} ${start.y * 6.4} Q${midX + curve} ${midY - 28} ${end.x * 10} ${end.y * 6.4}`}
              />
            </g>
          )
        })}
        <g>
          {nodes.map((node) => (
            <g className="node" key={node.id} transform={`translate(${node.x * 10} ${node.y * 6.4})`}>
              <circle r={node.type === 'terminal' ? 17 : 12} />
              <foreignObject height="28" width="28" x="-14" y="-14">
                <span className="node-icon">{nodeIcon(node.type)}</span>
              </foreignObject>
              {node.type !== 'market' && node.type !== 'school' ? (
                <text x={node.type === 'terminal' ? 22 : 17} y="5">
                  {node.name}
                </text>
              ) : null}
            </g>
          ))}
        </g>
        <g className="callout" filter="url(#softShadow)" transform="translate(420 125)">
          <rect height="76" rx="8" width="154" />
          <text x="18" y="27">Market Gate</text>
          <text className="hot" x="18" y="54">High pressure</text>
        </g>
        <g className="callout" filter="url(#softShadow)" transform="translate(620 306)">
          <rect height="76" rx="8" width="162" />
          <text x="18" y="27">School Zone</text>
          <text className="hot" x="18" y="54">Release pulse</text>
        </g>
      </svg>
      <div className="map-legend">
        <span>Low</span>
        <i />
        <span>High</span>
      </div>
    </section>
  )
}
