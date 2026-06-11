import { describe, expect, it } from 'vitest'
import { defaultScenario } from './data'
import { simulateScenario } from './simulation'

describe('simulateScenario', () => {
  it('reduces pressure when interventions are enabled', () => {
    const baseline = simulateScenario({
      ...defaultScenario,
      interventions: {
        staggerDepartures: false,
        shiftStop: false,
        schoolSmoothing: false,
      },
    })
    const improved = simulateScenario(defaultScenario)

    expect(improved.pressureAfter).toBeLessThan(baseline.pressureAfter)
    expect(improved.delaySavedMinutes).toBeGreaterThan(0)
  })

  it('increases pressure for heavier rain', () => {
    const clear = simulateScenario({ ...defaultScenario, weather: 'Clear', rainSlowdown: 0 })
    const storm = simulateScenario({ ...defaultScenario, weather: 'Heavy rain', rainSlowdown: 30 })

    expect(storm.pressureBefore).toBeGreaterThan(clear.pressureBefore)
  })

  it('ranks every intervention with a reproducible score', () => {
    const result = simulateScenario(defaultScenario)

    expect(result.interventionScores).toHaveLength(3)
    expect(result.interventionScores[0].score).toBeLessThanOrEqual(
      result.interventionScores[1].score,
    )
    expect(result.timeline).toHaveLength(8)
  })
})
