export type TrigStudioMode = "wave" | "modulus" | "interval" | "quadratic";
export type WaveFunction = "sin" | "cos" | "tan";
const degreesPerTurn = 360;
export const radians = (degrees: number) => degrees * Math.PI / 180;
const degrees = (angle: number) => angle * 180 / Math.PI;
const snap = (value: number) => Math.abs(value - Math.round(value)) < 1e-9 ? Math.round(value) + 0 : value;
export const displayAngle = (x: number) => Number(x.toFixed(3));

export function trigArgumentSolutions(fn: WaveFunction, value: number, bounds: [number, number],
  b = 1, shift = 0, includes: [boolean, boolean] = [true, true]) {
  if (!b || !Number.isFinite(value) || (fn !== "tan" && Math.abs(value) > 1)) return [];
  const period = fn === "tan" ? 180 : degreesPerTurn;
  const principal = degrees(fn === "sin" ? Math.asin(value) : fn === "cos" ? Math.acos(value) : Math.atan(value));
  const seeds = fn === "sin" ? [principal, 180 - principal] : fn === "cos" ? [principal, -principal] : [principal];
  const [lo, hi] = bounds;
  const [u0, u1] = [b * lo + shift, b * hi + shift].sort((a, z) => a - z);
  const values = seeds.flatMap(seed => {
    const begin = Math.floor((u0 - seed) / period);
    const end = Math.ceil((u1 - seed) / period);
    return Array.from({ length: end - begin + 1 }, (_, i) => snap((seed + period * (begin + i) - shift) / b));
  }).filter(x => (includes[0] ? x >= lo : x > lo) && (includes[1] ? x <= hi : x < hi)).sort((a, z) => a - z);
  return values.filter((value, index) => index === 0 || Math.abs(value - values[index - 1]) > 1e-10);
}

export function tangentPoles(b: number, left: number, right: number) {
  return trigArgumentSolutions("cos", 0, [left, right], b);
}
