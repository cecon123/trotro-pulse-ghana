import type { InterventionKey, RouteNode, RouteSegment, Scenario } from './types'

export const nodes: RouteNode[] = [
  { id: 'kaneshie', name: 'Kaneshie', x: 18, y: 17, type: 'terminal' },
  { id: 'market-gate', name: 'Market Gate', x: 38, y: 28, type: 'market' },
  { id: 'mallam', name: 'Mallam', x: 53, y: 42, type: 'stop' },
  { id: 'school-zone', name: 'School Zone', x: 66, y: 56, type: 'school' },
  { id: 'accra-station', name: 'Accra Station', x: 72, y: 72, type: 'junction' },
  { id: 'circle', name: 'Circle', x: 86, y: 86, type: 'terminal' },
]

export const routeSegments: RouteSegment[] = [
  {
    id: 'kaneshie-market',
    from: 'kaneshie',
    to: 'market-gate',
    basePressure: 58,
    stopLoad: 0.62,
    marketPulse: 0.8,
    schoolPulse: 0.1,
    rainExposure: 0.55,
    flow: 68,
  },
  {
    id: 'market-mallam',
    from: 'market-gate',
    to: 'mallam',
    basePressure: 72,
    stopLoad: 0.84,
    marketPulse: 0.95,
    schoolPulse: 0.25,
    rainExposure: 0.75,
    flow: 81,
  },
  {
    id: 'mallam-school',
    from: 'mallam',
    to: 'school-zone',
    basePressure: 69,
    stopLoad: 0.77,
    marketPulse: 0.34,
    schoolPulse: 0.86,
    rainExposure: 0.68,
    flow: 77,
  },
  {
    id: 'school-station',
    from: 'school-zone',
    to: 'accra-station',
    basePressure: 77,
    stopLoad: 0.91,
    marketPulse: 0.28,
    schoolPulse: 0.94,
    rainExposure: 0.82,
    flow: 88,
  },
  {
    id: 'station-circle',
    from: 'accra-station',
    to: 'circle',
    basePressure: 82,
    stopLoad: 0.97,
    marketPulse: 0.52,
    schoolPulse: 0.48,
    rainExposure: 0.9,
    flow: 93,
  },
]

export const interventionCopy: Record<
  InterventionKey,
  { title: string; short: string; detail: string }
> = {
  staggerDepartures: {
    title: 'Stagger departures',
    short: '+2-3 min headway bands',
    detail:
      'Spreads trotro departures around the morning build to reduce bunching at terminal exits.',
  },
  shiftStop: {
    title: 'Shift stop 120m',
    short: 'Move busy stop upstream',
    detail:
      'Temporarily relocates the heaviest informal boarding point away from a choke point.',
  },
  schoolSmoothing: {
    title: 'School release smoothing',
    short: 'Spread release over 15 min',
    detail:
      'Uses school-zone release windows to avoid synchronized pedestrian and trotro demand.',
  },
}

export const defaultScenario: Scenario = {
  corridorId: 'kaneshie-circle',
  timeWindow: '07:00 - 09:00',
  weather: 'Light rain',
  eventPulse: 'Market + school release',
  fleetDensity: 72,
  stopDwellSeconds: 48,
  rainSlowdown: 15,
  interventions: {
    staggerDepartures: true,
    shiftStop: false,
    schoolSmoothing: false,
  },
}
