/** Analytic segment model adapted from the Chapter 6 source. Numerical roots
 * are used for the explorers only. Areas use the exact-form antiderivatives. */
export type GeneralMotionLab = "linked" | "initial-conditions" | "reversal" | "signed-area" | "maximum"
  | "piecewise" | "event-finder" | "two-particle" | "variable-force";

const tolerance = 1e-9;
export const motionNear = (a: number, b: number) => Math.abs(a - b) <= tolerance * Math.max(1, Math.abs(a), Math.abs(b));
const distinct = (values: number[]) => values.sort((a, b) => a - b).filter((a, i, all) => !i || !motionNear(a, all[i - 1]));
const bounded = (t: number, start: number, end: number) => Math.max(start, Math.min(end, t));
export const evaluateMotionPolynomial = (poly: number[], t: number) => poly.reduceRight((sum, a) => sum * t + a, 0);
export const derivative = (poly: number[]) => poly.length <= 1 ? [0] : poly.slice(1).map((a, i) => a * (i + 1));
export const primitive = (poly: number[], constant = 0) => [constant, ...poly.map((a, i) => a / (i + 1))];

export function motionRoots(poly: number[], start: number, end: number): number[] {
  const degree = poly.findLastIndex(a => a !== 0);
  if (degree <= 0) return [];
  if (degree === 1) {
    const t = -poly[0] / poly[1];
    return t >= start - tolerance && t <= end + tolerance ? [bounded(t, start, end)] : [];
  }
  const value = (t: number) => evaluateMotionPolynomial(poly, t);
  const cuts = distinct([start, ...motionRoots(derivative(poly), start, end), end]);
  const scale = Math.max(1, ...cuts.map(t => Math.abs(value(t))));
  const roots = cuts.filter(t => Math.abs(value(t)) < 1e-11 * scale);
  for (let i = 1; i < cuts.length; i++) {
    let a = cuts[i - 1], b = cuts[i], left = value(a);
    if (left * value(b) >= 0 || roots.some(t => motionNear(t, a) || motionNear(t, b))) continue;
    for (let j = 0; j < 54; j++) {
      const middle = (a + b) / 2, y = value(middle);
      if (left * y <= 0) b = middle;
      else { a = middle; left = y; }
    }
    roots.push((a + b) / 2);
  }
  return distinct(roots);
}

type Segment = { start: number; end: number; velocity(t: number): number; acceleration(t: number): number;
  integral(t: number): number; roots: number[]; critical: number[]; stationary?: boolean };

export function polynomialMotion(poly: number[], start: number, end: number): Segment {
  const a = derivative(poly), s = primitive(poly);
  return { start, end, velocity: t => evaluateMotionPolynomial(poly, t),
    acceleration: t => evaluateMotionPolynomial(a, t), integral: t => evaluateMotionPolynomial(s, t),
    roots: motionRoots(poly, start, end), critical: motionRoots(a, start, end), stationary: poly.every(v => v === 0) };
}

export function nonPolynomialMotion(form: "radical" | "reciprocal", scale: number, offset: number, end: number): Segment {
  if (!(scale > 0 && offset > 0 && end > 0)) throw Error("Invalid velocity model");
  const radical = form === "radical", ratio = offset / scale;
  const root = (radical ? ratio ** 2 : Math.sqrt(1 / ratio)) - 1;
  return { start: 0, end,
    velocity: t => scale * (radical ? Math.sqrt(t + 1) : (t + 1) ** -2) - offset,
    acceleration: t => radical ? scale / (2 * Math.sqrt(t + 1)) : -2 * scale / (t + 1) ** 3,
    integral: t => (radical ? 2 * scale * (t + 1) ** 1.5 / 3 : -scale / (t + 1)) - offset * t,
    roots: root >= 0 && root <= end ? [root] : [], critical: [] };
}

export function factoredVelocity(scale: number, first: number, second: number, double = false) {
  const quadratic = [first * second * scale, -(first + second) * scale, scale];
  return double ? [-first * quadratic[0], quadratic[0] - first * quadratic[1],
    quadratic[1] - first * quadratic[2], quadratic[2]] : quadratic;
}

type Areas = { positive: number; negative: number; signed: number; distance: number };

export function trajectory(segments: Segment[], origin = 0, impacts: number[] = []) {
  const start = segments[0].start, end = segments[segments.length - 1].end;
  const joins = segments.slice(1).map((right, i) => {
    const left = segments[i], time = right.start;
    const jump = !motionNear(left.velocity(time), right.velocity(time));
    if (!motionNear(left.end, time) || jump && !impacts.some(t => motionNear(t, time))) throw Error("Invalid motion join");
    return { time, jump, undefinedAcceleration: jump || !motionNear(left.acceleration(time), right.acceleration(time)) };
  });
  function areas(from: number, to: number): Areas {
    if (from > to || from < start - tolerance || to > end + tolerance) throw Error("Invalid integration interval");
    let positive = 0, negative = 0;
    for (const segment of segments) {
      const l = Math.max(segment.start, from), r = Math.min(segment.end, to);
      if (l >= r) continue;
      const cuts = [l, ...segment.roots.filter(t => t > l && t < r), r];
      for (let i = 1; i < cuts.length; i++) {
        const delta = segment.integral(cuts[i]) - segment.integral(cuts[i - 1]);
        if (delta > 0) positive += delta;
        else negative -= delta;
      }
    }
    return { positive, negative, signed: positive - negative, distance: positive + negative };
  }
  function state(t: number, side: "left" | "right" = "right") {
    if (t < start - tolerance || t > end + tolerance) throw Error("Time outside the motion interval");
    const index = joins.findIndex(join => motionNear(t, join.time));
    const segment = index >= 0 ? segments[index + (side === "right" ? 1 : 0)]
      : segments.find(segment => t < segment.end) ?? segments[segments.length - 1];
    const area = areas(start, t);
    const oneSidedAcceleration = segment.acceleration(t);
    return { position: origin + area.signed, velocity: segment.velocity(t), oneSidedAcceleration,
      acceleration: joins[index]?.undefinedAcceleration ? null : oneSidedAcceleration, ...area };
  }
  const rest = distinct(segments.flatMap(segment => segment.roots))
    .filter(t => !joins.some(join => join.jump && motionNear(t, join.time)) && Math.abs(state(t).velocity) < 1e-7);
  const cuts = distinct([start, ...rest, ...joins.map(join => join.time), end]);
  const reversals = cuts.slice(1, -1).filter((t, i) => state((cuts[i] + t) / 2).velocity * state((t + cuts[i + 2]) / 2).velocity < 0);
  const candidates = segments.flatMap(segment => distinct([segment.start, ...segment.critical, segment.end])
    .map(time => ({ time, velocity: segment.velocity(time) })));
  const max = candidates.reduce((a, b) => a.velocity >= b.velocity ? a : b);
  const speed = candidates.reduce((a, b) => Math.abs(a.velocity) >= Math.abs(b.velocity) ? a : b);
  return { start, end, segments, joins, areas, state, rest, reversals, candidates, max, speed,
    restIntervals: segments.filter(segment => segment.stationary).map(({ start, end }) => [start, end] as const) };
}

export function piecewiseMotion(scale: number, hold: number, duration: number, final: number, impact: boolean) {
  const startLast = 4 + hold, opening = polynomialMotion(factoredVelocity(scale, 1, 3), 0, 4);
  const constant = opening.velocity(4), initial = impact ? -constant : constant;
  const slope = (final - initial) / duration;
  return { constant, motion: trajectory([opening, polynomialMotion([constant], 4, startLast),
    polynomialMotion([initial - slope * startLast, slope], startLast, startLast + duration)],
  0, impact ? [startLast] : []) };
}

export function pairedMotion(curvature: number, vertex: number, gap: number, end = 6) {
  const a = trajectory([polynomialMotion([3, 0, 0.45], 0, end)]);
  const difference = [gap + curvature * vertex ** 2, -2 * curvature * vertex, curvature];
  const b = trajectory([polynomialMotion([3 + difference[1], 2 * curvature, 0.45], 0, end)], difference[0]);
  const meetings = motionRoots(difference, 0, end);
  const signed = (t: number) => evaluateMotionPolynomial(difference, t);
  const candidates = distinct([0, end, ...meetings, ...(vertex > 0 && vertex < end ? [vertex] : [])]);
  const closest = candidates.reduce((x, y) => Math.abs(signed(x)) <= Math.abs(signed(y)) + tolerance ? x : y);
  return { a, b, signed, meetings, closest, distance: Math.abs(signed(closest)) };
}
