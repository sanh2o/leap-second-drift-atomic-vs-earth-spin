import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { deltaTSeconds } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.eras.map(e=>({ ...e, sec: deltaTSeconds(e.cy, 1.7) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['era,centuries,delta_t_sec,delta_t_hr', ...rows.map(r=>`${r.id},${r.cy},${r.sec.toFixed(0)},${(r.sec/3600).toFixed(2)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Leap-Second Earth-Spin Drift', '',
  `Because Moon-driven tidal braking slows Earth’s day by **~1.7 ms/day per century**, clock drift accumulates **quadratically**: **${rows[0].sec.toFixed(0)} s** in 1 century, **${(rows[2].sec/60).toFixed(0)} minutes** in 1,000 years, and **${(rows[4].sec/3600).toFixed(1)} hours** in 3,000 years — explaining why ancient Babylonian eclipses occurred far west of uniform-clock predictions.`, '',
  '## What This Calculation Cannot Say',
  '- Post-glacial rebound and melting polar ice momentarily *alter* spin rate over decades (delaying new leap seconds in 2020–2026).',
  '- CGPM voted to suspend routine leap-second jumps by 2035.', ''
].join('\n'));
console.log('Wrote leap-second ΔT results');
