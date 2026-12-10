export type MomentumLab = "signed" | "rebound" | "collision" | "coalesce" | "compatibility" | "sequence";
type Condition = "stick" | "given" | "loss";
const epsilon = 1e-9;
const g = 10;
const kinetic = (m: number, v: number) => m * v ** 2 / 2;

export function signedMomentum(m: number, n: number, u: number, w: number) {
  if (m <= 0 || n <= 0 || ![m, n, u, w].every(Number.isFinite)) throw Error("Use positive masses and finite velocities.");
  return { first: m * u, second: n * w, total: m * u + n * w, energy: kinetic(m, u) + kinetic(n, w) };
}

export function compatibleImpact(m: number, n: number, u: number, w: number, a: number, b: number) {
  const before = signedMomentum(m, n, u, w), after = signedMomentum(m, n, a, b);
  const residual = after.total - before.total, loss = before.energy - after.energy;
  const approach = u - w, separation = b - a;
  const reason = approach <= epsilon ? "No initial approach."
    : Math.abs(residual) > epsilon * Math.max(1, Math.abs(before.total), Math.abs(after.total)) ? "Total momentum does not balance."
    : separation < -epsilon ? "The particles would still approach after the claimed impact."
    : loss < -epsilon * Math.max(1, before.energy) ? "Kinetic energy increases without a specified energy source." : "";
  return { before, after, residual, loss, approach, separation, reason, valid: !reason };
}

export function directImpact(m: number, n: number, u: number, w: number, condition: Condition, value = 0) {
  const before = signedMomentum(m, n, u, w);
  const common = before.total / (m + n), reduced = m * n / (m + n);
  const maxLoss = kinetic(reduced, u - w);
  if (u - w <= epsilon) return { valid: false as const, reason: "No initial approach.", maxLoss };
  if (condition === "loss" && !(value >= 0 && value <= 1)) {
    return { valid: false as const, reason: "Specified energy loss is outside the passive-collision range.", maxLoss };
  }
  const relative = condition === "stick" ? 0 : (u - w) * Math.sqrt(1 - (condition === "loss" ? value : 0));
  const first = condition === "given" ? value : common - n / (m + n) * relative;
  const second = condition === "given" ? (before.total - m * first) / n : common + m / (m + n) * relative;
  const check = compatibleImpact(m, n, u, w, first, second);
  if (!check.valid) return { valid: false as const, reason: check.reason, maxLoss };
  const reason = condition === "stick" ? "Particles coalesce."
    : relative === 0 || Math.abs(second - first) <= epsilon ? "Equal outgoing velocities. Permanent attachment needs a separate condition."
    : "Completed separating impact.";
  return { ...check, valid: true as const, reason, maxLoss, first, second };
}

export function internalRelease(frontMass: number, rearMass: number, initial: number, front: number) {
  const rear = ((frontMass + rearMass) * initial - frontMass * front) / rearMass;
  const before = signedMomentum(frontMass, rearMass, initial, initial), after = signedMomentum(frontMass, rearMass, front, rear);
  return { front, rear, energyGain: after.energy - before.energy, total: before.total, valid: front > rear + epsilon };
}

export function floorRebound(mass: number, height: number, speedFraction: number) {
  if (mass <= 0 || height < 0 || !(speedFraction >= 0 && speedFraction <= 1) || ![mass, height].every(Number.isFinite)) {
    throw Error("Invalid drop or rebound data.");
  }
  const incidentSpeed = Math.sqrt(2 * g * height), outgoing = incidentSpeed * speedFraction;
  const contact = incidentSpeed / g, end = contact + outgoing / g;
  return { incidentSpeed, outgoing, contact, end, rise: outgoing ** 2 / (2 * g),
    change: mass * (incidentSpeed + outgoing), loss: kinetic(mass, incidentSpeed) - kinetic(mass, outgoing),
    at(time: number) {
      if (!Number.isFinite(time) || time < 0 || time > end) throw Error("Time outside the modelled flight.");
      if (time < contact) return { height: height - g * time ** 2 / 2, velocity: -g * time };
      const elapsed = time - contact;
      return { height: Math.max(0, outgoing * elapsed - g * elapsed ** 2 / 2), velocity: outgoing - g * elapsed };
    } };
}

export type Body = { id: string; mass: number; velocity: number; x: number };
type Frame = { time: number; bodies: Body[]; label: string };

/** Only adjacent pairs can make contact. Stop where the supplied model no
 * longer determines the next outcome. Frames store post-contact states. */
export function collisionSequence(masses: [number, number, number], velocities: [number, number, number],
  gaps: [number, number], loss: number, furtherStick: boolean, horizon = 12) {
  if ([...masses, ...gaps, horizon].some(v => !(v > 0) || !Number.isFinite(v)) || velocities.some(v => !Number.isFinite(v))) {
    throw Error("Use positive gaps, masses and a finite observation interval.");
  }
  let bodies: Body[] = masses.map((mass, i) => ({ id: "ABC"[i], mass, velocity: velocities[i],
    x: [0, gaps[0], gaps[0] + gaps[1]][i] }));
  let time = 0, status = "End of observation.";
  const frames: Frame[] = [{ time, bodies, label: "Release" }];
  const segments: { start: number; end: number; bodies: Body[] }[] = [];
  const initialMomentum = bodies.reduce((total, b) => total + b.mass * b.velocity, 0);
  function advance(delta: number) {
    segments.push({ start: time, end: time + delta, bodies });
    bodies = bodies.map(body => ({ ...body, x: body.x + delta * body.velocity }));
    time += delta;
  }
  function stop(message: string) {
    status = message;
    frames.push({ time, bodies, label: status });
  }
  for (let event = 0; event < 14 && time < horizon - epsilon; event++) {
    const contacts = bodies.slice(0, -1).flatMap((left, i) => {
      const right = bodies[i + 1], closing = left.velocity - right.velocity;
      return closing > epsilon ? [{ i, delay: Math.max(0, right.x - left.x) / closing }] : [];
    }).sort((a, b) => a.delay - b.delay);
    const [next, other] = contacts;
    if (!next || next.delay > horizon - time) {
      status = next ? "Next contact lies beyond the observation interval." : "No further contact under constant velocities.";
      advance(horizon - time);
      break;
    }
    advance(next.delay);
    if (next.delay <= epsilon || other && Math.abs(next.delay - other.delay) <= epsilon) {
      stop("Simultaneous contacts require a separate impact model.");
      break;
    }
    const left = bodies[next.i], right = bodies[next.i + 1], pair = left.id + "–" + right.id;
    const stick = pair === "B–C" || pair !== "A–B" && furtherStick;
    if (pair !== "A–B" && !stick) {
      stop("Further contact " + pair + ". Its outcome is unspecified.");
      break;
    }
    const result = directImpact(left.mass, right.mass, left.velocity, right.velocity, stick ? "stick" : "loss", loss);
    if (!result.valid) { stop(result.reason); break; }
    const replaced = stick ? [{ id: left.id + right.id, mass: left.mass + right.mass, velocity: result.first, x: left.x }]
      : [{ ...left, velocity: result.first }, { ...right, velocity: result.second }];
    bodies = [...bodies.slice(0, next.i), ...replaced, ...bodies.slice(next.i + 2)];
    frames.push({ time, bodies, label: "Impact " + pair + (stick ? " · coalescence" : " · specified kinetic-energy loss") });
    if (!stick && Math.abs(result.first - result.second) < epsilon) {
      status = "Equal outgoing velocities. Attachment is unspecified.";
      break;
    }
    if (event === 13) status = "Event limit reached.";
  }
  return { end: time, frames, segments, status, initialMomentum, at(t: number): Body[] {
    if (!Number.isFinite(t) || t < 0 || t > time) throw Error("Time outside the modelled sequence.");
    const frame = frames.findLast(frame => Math.abs(frame.time - t) < epsilon);
    if (frame) return frame.bodies;
    const segment = segments.find(s => t >= s.start && t <= s.end);
    if (!segment) throw Error("Missing trajectory segment.");
    return segment.bodies.map(body => ({ ...body, x: body.x + body.velocity * (t - segment.start) }));
  } };
}
