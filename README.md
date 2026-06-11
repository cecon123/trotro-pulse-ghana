# TroTroPulse

TroTroPulse is a traffic mitigation simulator for Accra-style trotro corridors. It focuses on low-cost interventions for informal transit pressure instead of acting like a generic map dashboard.

The demo uses synthetic data only. It does not claim official Ghana traffic data.

## Why It Fits TechHub Africa

- Track: Traffic Mitigation
- Judging fit: design, technical implementation, impact, and originality
- Original angle: models informal stop dwell time, market pulses, school release pulses, rain slowdown, and intervention tradeoffs
- Reproducible artifact: deterministic simulation engine with tests and a runnable web demo

## What It Does

- Simulates pressure on a Kaneshie to Circle corridor
- Compares before and after intervention states
- Ranks interventions by pressure reduction
- Shows delay saved and estimated person-minutes saved
- Exposes assumptions clearly so judges can inspect the model

## Demo Assets

- Demo video: `docs/demo.webm`
- Submission logo: `docs/logo.png`
- Design concept: `docs/design-concept.png`

## Run Locally

```bash
npm install
npm test
npm run build
npm run dev
```

## Project Structure

- `src/lib/data.ts`: synthetic corridor dataset and intervention copy
- `src/lib/simulation.ts`: deterministic simulation engine
- `src/lib/simulation.test.ts`: reproducibility and behavior tests
- `src/components/*`: app shell, scenario controls, corridor map, outputs, timeline
- `docs/design-concept.png`: visual concept generated before implementation

## Submission Notes

This project is designed for the TechHub Africa Hackathon 2026 Challenge on DoraHacks.

Suggested submission summary:

> TroTroPulse is a synthetic traffic mitigation simulator for Accra-style trotro corridors. It helps planners compare low-cost interventions such as staggered departures, temporary stop shifts, and school release smoothing before deploying them in the real world.

## License

MIT
