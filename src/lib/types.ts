export type Weather = 'Clear' | 'Light rain' | 'Heavy rain'
export type EventPulse = 'None' | 'Market + school release' | 'Market surge' | 'School release'

export type InterventionKey = 'staggerDepartures' | 'shiftStop' | 'schoolSmoothing'

export type InterventionState = Record<InterventionKey, boolean>

export interface Scenario {
  corridorId: string
  timeWindow: string
  weather: Weather
  eventPulse: EventPulse
  fleetDensity: number
  stopDwellSeconds: number
  rainSlowdown: number
  interventions: InterventionState
}

export interface RouteNode {
  id: string
  name: string
  x: number
  y: number
  type: 'terminal' | 'stop' | 'market' | 'school' | 'junction'
}

export interface RouteSegment {
  id: string
  from: string
  to: string
  basePressure: number
  stopLoad: number
  marketPulse: number
  schoolPulse: number
  rainExposure: number
  flow: number
}

export interface SegmentResult extends RouteSegment {
  pressureBefore: number
  pressureAfter: number
  minutesSaved: number
}

export interface TimelinePoint {
  label: string
  before: number
  after: number
}

export interface SimulationResult {
  pressureBefore: number
  pressureAfter: number
  delaySavedMinutes: number
  personMinutesSaved: number
  bestIntervention: InterventionKey
  interventionScores: Array<{
    key: InterventionKey
    title: string
    score: number
    savedMinutes: number
  }>
  segments: SegmentResult[]
  timeline: TimelinePoint[]
}
