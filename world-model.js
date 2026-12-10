// A small, trainable world model. Run with: node world-model.js
// Deterministic random numbers make the experiment repeatable.
let seed = 42;
function random() { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; }
function scene() { return { distance: random(), force: random(), stability: random() }; }
// Simulated physics: a push transfers force through an object. The second
// object falls when the transferred impulse exceeds its stability.
function falls(s) { return s.force * (1 - s.distance) > 0.15 + 0.65 * s.stability ? 1 : 0; }
function features(s) { return [s.distance, s.force, s.stability]; }
const hidden = 12, rate = 0.08;
const w = Array.from({length:hidden}, () => Array.from({length:3}, () => (random() - 0.5)));
const b = Array(hidden).fill(0), v = Array.from({length:hidden}, () => (random() - 0.5)), c = [0];
function forward(x) {
  const h = w.map((row, j) => Math.tanh(row.reduce((sum, a, i) => sum + a*x[i], b[j])));
  const z = h.reduce((sum, a, j) => sum + a*v[j], c[0]);
  return {h, p: 1 / (1 + Math.exp(-z))};
}
function train(s) {
  const x = features(s), y = falls(s), {h, p} = forward(x), error = p-y;
  for (let j=0; j<hidden; j++) {
    const delta = error * v[j] * (1-h[j]*h[j]);
    for (let i=0; i<3; i++) w[j][i] -= rate * delta * x[i];
    b[j] -= rate * delta;
    v[j] -= rate * error * h[j];
  }
  c[0] -= rate * error;
}
// Separate, previously unseen examples for evaluation.
const training = Array.from({length:8000}, scene);
const test = Array.from({length:2000}, scene);
for (let epoch=0; epoch<16; epoch++) for (const s of training) train(s);
let correct=0, positives=0, detected=0;
for (const s of test) {
  const actual=falls(s), predicted=forward(features(s)).p >= 0.5 ? 1 : 0;
  correct += actual === predicted ? 1 : 0;
  positives += actual;
  detected += actual && predicted ? 1 : 0;
}
console.log(`Held-out accuracy: ${(100*correct/test.length).toFixed(1)}%`);
console.log(`Falls detected: ${detected}/${positives} (${(100*detected/positives).toFixed(1)}%)`);
const example = {distance:0.2, stability:0.3};
const actions = [0.2, 0.5, 0.9].map(force => {
  const s = {...example, force};
  return {force, risk:forward(features(s)).p, actual:falls(s)};
});
console.log('\nExample: distance=0.2, stability=0.3');
for (const a of actions) console.log(`Push ${a.force}: predicted fall risk ${(100*a.risk).toFixed(1)}%, simulator: ${a.actual ? 'falls' : 'stays'}`);
const safe = actions.filter(a => a.risk < 0.3);
console.log(safe.length ? `Selected strongest low-risk push: ${safe[safe.length-1].force}` : 'No push passed the risk threshold; stop.');
