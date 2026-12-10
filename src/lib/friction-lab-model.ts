import { components } from "./force-lab-model";

// Analytical models adapted from the owner-supplied 9709 Friction package.
export type FrictionLab = "static" | "ramp" | "contact" | "pushpull" | "range" | "return" | "wire" | "multi";
export type ForceRange = { lower: number; upper: number };
const epsilon = 1e-9;
const gravity = 10;
const clean = (value: number) => Math.abs(value) < epsilon ? 0 : value;

export function frictionState(mass: number, coefficient: number, required: number, drive: number, velocity: number) {
  const contact = required >= -epsilon;
  const reaction = Math.max(0, required);
  const limit = coefficient * reaction;
  const sliding = Math.abs(velocity) > epsilon;
  const holds = !sliding && Math.abs(drive) <= limit + epsilon;
  const friction = clean(holds ? -drive : -Math.sign(sliding ? velocity : drive) * limit);
  const limiting = holds && limit > epsilon && Math.abs(Math.abs(drive) - limit) < epsilon;
  const status = !contact ? "Separated" : sliding ? "Sliding" : limiting ? "Limiting equilibrium"
    : holds ? "Equilibrium" : "Begins sliding";
  return { contact, reaction, limit, friction: contact ? friction : 0, required, status,
    acceleration: contact ? holds ? 0 : clean((drive + friction) / mass) : null };
}

export function frictionIncline(mass: number, coefficient: number, slope: number, force: number, angle: number, velocity = 0) {
  const weight = mass * gravity;
  const [weightNormal, downhill] = components(weight, slope);
  const [along, away] = components(force, angle);
  return { ...frictionState(mass, coefficient, weightNormal - away, along - downhill, velocity), weight };
}

function linearRange(conditions: readonly (readonly [number, number])[]): ForceRange | undefined {
  let lower = 0, upper = Infinity;
  for (const [factor, constant] of conditions) {
    if (Math.abs(factor) < epsilon) {
      if (constant < -epsilon) return undefined;
    } else if (factor > 0) upper = Math.min(upper, constant / factor);
    else lower = Math.max(lower, constant / factor);
  }
  if (upper < lower - epsilon) return undefined;
  return { lower: clean(lower), upper: Math.max(lower, upper) };
}

export function equilibriumRange(mass: number, coefficient: number, slope: number, angle: number) {
  const [normal, downhill] = components(mass * gravity, slope);
  const [along, away] = components(1, angle);
  return linearRange([[away, normal], [along + coefficient * away, downhill + coefficient * normal],
    [-along + coefficient * away, coefficient * normal - downhill]]);
}

export function roughWire(mass: number, coefficient: number, tension: number, angle: number) {
  const [along, up] = components(tension, angle);
  const weight = mass * gravity;
  const signedReaction = clean(weight - up);
  return { ...frictionState(mass, coefficient, Math.abs(signedReaction), along, 0), weight, signedReaction };
}

export function wireRanges(mass: number, coefficient: number, angle: number) {
  const weight = mass * gravity;
  const [along, up] = components(1, angle);
  const above = linearRange([[up, weight], [along + coefficient * up, coefficient * weight]]);
  const below = linearRange([[-up, -weight], [along - coefficient * up, -coefficient * weight]]);
  if (above && below && below.lower <= above.upper + epsilon) return [{ lower: above.lower, upper: below.upper }];
  return [above, below].filter((range): range is ForceRange => range !== undefined);
}

export function contactResultant(reaction: number, friction: number) {
  const magnitude = Math.hypot(reaction, friction);
  return { magnitude, angle: magnitude ? Math.atan2(Math.abs(friction), reaction) * 180 / Math.PI : null };
}

function uniform(position: number, velocity: number, acceleration: number, time: number) {
  return { position: clean(position + velocity * time + acceleration * time ** 2 / 2),
    velocity: clean(velocity + acceleration * time), acceleration };
}

export function uphillAndReturn(coefficient: number, slope: number, initialSpeed: number) {
  const [normal, downhill] = components(gravity, slope);
  const ascentDeceleration = downhill + coefficient * normal;
  const descentAcceleration = downhill - coefficient * normal;
  const turn = initialSpeed / ascentDeceleration;
  const top = initialSpeed * turn / 2;
  const returns = descentAcceleration > epsilon;
  const duration = turn + (returns ? Math.sqrt(2 * top / descentAcceleration) : 3);
  return { duration, turn, returns, top, at(time: number) {
    if (time < turn) return { ...uniform(0, initialSpeed, -ascentDeceleration, time), phase: "Ascending" };
    if (!returns) return { ...uniform(top, 0, 0, 0), phase: "At rest" };
    const phase = time === turn ? "Turning point" : time >= duration - epsilon ? "Returned" : "Descending";
    return { ...uniform(top, 0, -descentAcceleration, Math.min(time, duration) - turn), phase };
  } };
}

function coast(position: number, speed: number, coefficient: number, start: number) {
  const acceleration = -coefficient * gravity;
  const stop = speed === 0 ? start : acceleration < -epsilon ? start + speed / -acceleration : Infinity;
  const duration = Number.isFinite(stop) ? stop + 2 : start + 5;
  return { stop, duration, at(time: number, movingPhase: string) {
    const sample = uniform(position, speed, acceleration, Math.min(time, stop) - start);
    return time >= stop ? { ...sample, velocity: 0, acceleration: 0, phase: "At rest" }
      : { ...sample, phase: movingPhase };
  } };
}

export function frictionDriveCoast(mass: number, coefficient: number, force: number, switchTime: number) {
  const acceleration = frictionIncline(mass, coefficient, 0, force, 0).acceleration ?? 0;
  const mid = uniform(0, 0, acceleration, switchTime);
  const next = coast(mid.position, mid.velocity, coefficient, switchTime);
  return { duration: next.duration, stop: next.stop, switchTime, at(time: number) {
    return time < switchTime ? { ...uniform(0, 0, acceleration, time), phase: "Pull applied" }
      : next.at(time, "Pull removed");
  } };
}

export function changeSurface(first: number, second: number, speed: number, boundary: number) {
  const acceleration = -first * gravity;
  const speedSquared = speed ** 2 + 2 * acceleration * boundary;
  const stopsBefore = speedSquared <= epsilon;
  const nextSpeed = stopsBefore ? 0 : Math.sqrt(speedSquared);
  const switchTime = stopsBefore ? speed / -acceleration : 2 * boundary / (speed + nextSpeed);
  const position = stopsBefore ? speed * switchTime / 2 : boundary;
  const next = coast(position, nextSpeed, second, switchTime);
  return { duration: next.duration, stop: next.stop, switchTime, stopsBefore, at(time: number) {
    return time < switchTime ? { ...uniform(0, speed, acceleration, time), phase: "First surface" }
      : next.at(time, "Second surface");
  } };
}
