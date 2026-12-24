# Leap-Second Earth-Spin Drift

**Question:** Why does atomic time keep pulling away from Earth’s sunrise — and how fast does the gap grow over millennia?

> Quadratic tidal-braking accumulation ΔT ≈ 31.8 · (centuries)² showing why 1.7 ms/day/century adds hours of clock drift over 3,000 years!

Part of the open-calculation Tier 3 series (`#375`, `Ancient tech, sky & deep time`). Parent scaffold: `PanchangAudit`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/leap-second-drift-atomic-vs-earth-spin/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Decadal core-mantle coupling fluctuations briefly reverse the long-term slowing trend.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
