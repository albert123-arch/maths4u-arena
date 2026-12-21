import { normalCdf } from "./s1-normal-model";

export const cutoff = 66, spread = 6;
export function delayModel(mean: number) {
  const z = (cutoff - mean) / spread;
  return { mean, z, probability: normalCdf(-z) };
}

// Use the same standard normal draws for comparisons at different means.
// Box–Muller with a repeatable stream for a classroom experiment.
export function delaySample(mean: number, trials: number, seed: number) {
  let state = seed >>> 0, count = 0;
  const uniform = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return (state + 0.5) / 4294967296;
  };
  for (let i = 0; i < trials; i++) {
    const z = Math.sqrt(-2 * Math.log(uniform())) * Math.cos(2 * Math.PI * uniform());
    if (mean + spread*z > cutoff) count++;
  }
  return count;
}

function term(x: number) {
  return x === 0 ? "" : x < 0 ? String(x) : "+" + x;
}
export function parabola(k: number) {
  const d = -4*k;
  const roots = k > 0 ? [] : k === 0 ? [2] : [2-Math.sqrt(-k), 2+Math.sqrt(-k)];
  const exact = k >= 0 ? (k === 0 ? "x=2" : "") : Number.isInteger(roots[0])
    ? "x="+roots[0]+"\\ \\text{or}\\ x="+roots[1] : "x=2\\pm\\sqrt{"+(-k)+"}";
  return { k, roots, d, exact, square: "(x-2)^2"+term(k), expanded: "x^2-4x"+term(k+4) };
}
