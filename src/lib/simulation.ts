import { interventionCopy, routeSegments } from './data'
import type {
  EventPulse,
  InterventionKey,
  InterventionState,
  RouteSegment,
  Scenario,
  SegmentResult,
  SimulationResult,
  TimelinePoint,
  Weather,
} from './types'

const interventionOrder: InterventionKey[] = [
  'staggerDepartures',
  'shiftStop',
  'schoolSmoothing',
]

const clamp = (value: number, min = 0, max = 100) => Math.min(max, Math.max(min, value))

const weatherMultiplier = (weather: Weather) => {
  if (weather === 'Heavy rain') return 1.14
  if (weather === 'Light rain') return 1.06
  return 1
}

const eventPressure = (segment: RouteSegment, eventPulse: EventPulse) => {
  if (eventPulse === 'Market + school release') {
    return segment.marketPulse * 8 + segment.schoolPulse * 9
  }

  if (eventPulse === 'Market surge') return segment.marketPulse * 11
  if (eventPulse === 'School release') return segment.schoolPulse * 12
  return 0
}

const interventionRelief = (segment: RouteSegment, interventions: InterventionState) => {
  let relief = 0

  if (interventions.staggerDepartures) {
    relief += 12 + segment.stopLoad * 8
  }

  if (interventions.shiftStop) {
    relief += segment.marketPulse * 7 + segment.stopLoad * 5
  }

  if (interventions.schoolSmoothing) {
    relief += segment.schoolPulse * 10
  }

  return relief
}

const computeSegment = (segment: RouteSegment, scenario: Scenario): SegmentResult => {
  const fleetLoad = (scenario.fleetDensity - 50) * 0.22
  const dwellLoad = (scenario.stopDwellSeconds - 30) * segment.stopLoad * 0.35
  const rainLoad =
    scenario.rainSlowdown * segment.rainExposure * 0.62 * weatherMultiplier(scenario.weather)
  const before = clamp(
    segment.basePressure + fleetLoad + dwellLoad + rainLoad + eventPressure(segment, scenario.eventPulse),
    8,
    99,
  )
  const after = clamp(before - interventionRelief(segment, scenario.interventions), 5, 99)

  return {
    ...segment,
    pressureBefore: Math.round(before),
    pressureAfter: Math.round(after),
    minutesSaved: Math.max(0, Math.round((before - after) * segment.flow * 0.035)),
  }
}

const pressureScore = (segments: SegmentResult[], key: 'pressureBefore' | 'pressureAfter') => {
  const weighted = segments.reduce((sum, segment) => sum + segment[key] * segment.flow, 0)
  const flow = segments.reduce((sum, segment) => sum + segment.flow, 0)
  return Math.round(weighted / flow)
}

const timelineShape = [
  ['06:00', 36],
  ['06:30', 48],
  ['07:00', 66],
  ['07:30', 83],
  ['08:00', 92],
  ['08:30', 76],
  ['09:00', 54],
  ['09:30', 34],
] as const

const buildTimeline = (beforeScore: number, afterScore: number): TimelinePoint[] =>
  timelineShape.map(([label, base]) => {
    const before = Math.round((base / 92) * beforeScore)
    const after = Math.round(before - ((beforeScore - afterScore) * (base > 62 ? 0.95 : 0.48)))
    return { label, before: clamp(before), after: clamp(after) }
  })

export const simulateScenario = (scenario: Scenario): SimulationResult => {
  const segments = routeSegments.map((segment) => computeSegment(segment, scenario))
  const pressureBefore = pressureScore(segments, 'pressureBefore')
  const pressureAfter = pressureScore(segments, 'pressureAfter')
  const delaySavedMinutes = Math.max(0, Math.round((pressureBefore - pressureAfter) * 1.45))
  const personMinutesSaved = segments.reduce(
    (sum, segment) => sum + segment.minutesSaved * Math.round(segment.flow * 4.2),
    0,
  )

  const interventionScores = interventionOrder
    .map((key) => {
      const soloScenario: Scenario = {
        ...scenario,
        interventions: {
          staggerDepartures: false,
          shiftStop: false,
          schoolSmoothing: false,
          [key]: true,
        },
      }
      const soloSegments = routeSegments.map((segment) => computeSegment(segment, soloScenario))
      const score = pressureScore(soloSegments, 'pressureAfter')
      return {
        key,
        title: interventionCopy[key].title,
        score,
        savedMinutes: Math.max(0, Math.round((pressureBefore - score) * 1.45)),
      }
    })
    .sort((a, b) => a.score - b.score)

  return {
    pressureBefore,
    pressureAfter,
    delaySavedMinutes,
    personMinutesSaved,
    bestIntervention: interventionScores[0].key,
    interventionScores,
    segments,
    timeline: buildTimeline(pressureBefore, pressureAfter),
  }
}
