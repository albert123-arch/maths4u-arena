import { components, liftForces } from "./force-lab-model";
import { frictionState } from "./friction-lab-model";

// Scalar path models adapted from the original 9709 Connected Particles package.
export type ConnectedLab = "system-boundary" | "car-trailer" | "train-couplings" | "atwood" | "inclined-pulley"
  | "three-particles" | "constraint-changes" | "lift-loads" | "movable-pulley";
const gravity = 10;
const eps = 1e-9;
const zero = (n: number) => Math.abs(n) < eps ? 0 : n;
const total = (values: readonly number[]) => values.reduce((sum, value) => sum + value, 0);

export function tow(car: number, trailer: number, drive: number, frontResistance: number, rearResistance: number, slope: number, rope: boolean) {
  const [, downhill] = components(gravity, slope);
  const front = drive - frontResistance - car * downhill;
  const rear = -rearResistance - trailer * downhill;
  const acceleration = zero((front + rear) / (car + trailer));
  const connector = zero(trailer * acceleration - rear);
  const slack = rope && connector < 0;
  return { acceleration: slack ? null : acceleration, connector: slack ? 0 : connector, trial: connector,
    front, rear, frontAcceleration: slack ? front / car : acceleration, rearAcceleration: slack ? rear / trailer : acceleration };
}

export function train(masses: number[], resistances: number[], drive: number, slope: number) {
  const [, downhill] = components(gravity, slope);
  const acceleration = (drive - total(resistances)) / total(masses) - downhill;
  const couplings = masses.slice(1).map((_, index) => zero(total(masses.slice(index + 1)) * (acceleration + downhill)
    + total(resistances.slice(index + 1))));
  return { acceleration: zero(acceleration), couplings, downsidePerKg: downhill };
}

export function atwood(a: number, b: number) {
  const acceleration = zero(gravity * (b - a) / (a + b));
  return { acceleration, tension: a * (gravity + acceleration) };
}

export function tableAndHanger(table: number, hanger: number, coefficient: number, slope: number, velocity = 0) {
  const [reaction, downhill] = components(table * gravity, slope);
  const state = frictionState(table + hanger, coefficient, reaction, hanger * gravity - downhill, velocity);
  const trial = zero(hanger * (gravity - state.acceleration!));
  return { ...state, acceleration: trial < 0 ? null : state.acceleration, tension: Math.max(0, trial),
    status: trial < 0 ? "Slack" : state.status,
    lowerMass: Math.max(0, (downhill - state.limit) / gravity), upperMass: (downhill + state.limit) / gravity };
}

export function twoFaces(a: number, b: number, slopeA: number, slopeB: number, muA: number, muB: number, velocity = 0) {
  const [rA, wA] = components(gravity * a, slopeA), [rB, wB] = components(gravity * b, slopeB);
  const capA = muA * rA, capB = muB * rB, drive = wB - wA;
  const direction = Math.abs(velocity) > eps ? Math.sign(velocity) : Math.abs(drive) > capA + capB + eps ? Math.sign(drive) : 0;
  if (direction === 0) {
    const lower = Math.max(0, wA - capA, wB - capB), upper = Math.min(wA + capA, wB + capB);
    const tension = (lower + upper) / 2;
    return { acceleration: 0, tension, interval: [lower, upper] as const,
      frictionA: wA - tension, frictionB: tension - wB, status: "Equilibrium" };
  }
  const frictionA = -direction * capA, frictionB = -direction * capB;
  const acceleration = zero((drive + frictionA + frictionB) / (a + b));
  const tension = zero(wA + a * acceleration - frictionA);
  return { acceleration: tension >= 0 ? acceleration : null, tension: Math.max(0, tension), frictionA, frictionB,
    status: tension >= 0 ? "Sliding" : "Slack" };
}

export function lowerPulley(a: number, b: number, slope: number, muA: number, muB: number, pull: number) {
  const [rA, wA] = components(gravity * a, slope), capA = muA * rA, capB = muB * b * gravity;
  if (wA + pull <= capA + capB + eps) {
    const lower = Math.max(0, pull - capB), upper = Math.min(capA - wA, pull + capB);
    if (upper >= lower - eps) return { acceleration: 0, tension: (lower + Math.max(lower, upper)) / 2,
      interval: [lower, Math.max(lower, upper)] as const, status: "Equilibrium" };
    return { acceleration: null, tension: 0, status: "Slack" };
  }
  const acceleration = (wA + pull - capA - capB) / (a + b);
  const tension = zero(pull - capB - b * acceleration);
  return { acceleration: tension >= 0 ? acceleration : null, tension: Math.max(0, tension), status: tension >= 0 ? "Sliding" : "Slack" };
}

export function threeBodies(left: number, middle: number, right: number, coefficient: number, hanging: boolean) {
  const mass = left + middle + right;
  const state = hanging ? null : frictionState(mass, coefficient, middle * gravity, (right - left) * gravity, 0);
  const acceleration = hanging ? zero((middle + right - left) * gravity / mass) : state!.acceleration!;
  return { acceleration, first: left * (gravity + acceleration), second: right * (gravity - acceleration), friction: state?.friction ?? 0 };
}

export function liftLoads(lift: number, bottom: number, top: number, cable: number) {
  const acceleration = cable / (lift + bottom + top) - gravity;
  return { acceleration: zero(acceleration), interLoad: liftForces(top, acceleration).reaction,
    floor: liftForces(bottom + top, acceleration).reaction };
}

export function movablePulley(supported: number, free: number) {
  const acceleration = zero(gravity * (supported - 2 * free) / (supported + 4 * free));
  return { supportedAcceleration: acceleration, freeAcceleration: -2 * acceleration, tension: free * (gravity + 2 * acceleration) };
}

export function particleAt(position: number, speed: number, acceleration: number, time: number) {
  return { position: zero(position + speed * time + 0.5 * acceleration * time ** 2),
    velocity: zero(speed + acceleration * time), acceleration };
}

function arrival(speed: number, acceleration: number, distance: number) {
  if (distance <= eps) return 0;
  const discriminant = speed ** 2 + 2 * acceleration * distance;
  if (discriminant < -eps) return Infinity;
  const denominator = speed + Math.sqrt(Math.max(0, discriminant));
  return denominator > eps ? 2 * distance / denominator : Infinity;
}

export type ConstraintEvent = "floor" | "cut" | "surface";
type Particle = ReturnType<typeof particleAt>;
type Snapshot = { a: Particle; b: Particle; tension: number; phase: string };

export function constraintChange(massA: number, massB: number, coefficient: number, fall: number, runway: number,
  mode: ConstraintEvent, cutTime: number, nextCoefficient: number, slope = 0): {
    duration: number; eventTime?: number; phaseEvent: string; at: (time: number) => Snapshot;
  } {
  const first = tableAndHanger(massA, massB, coefficient, slope);
  if (first.acceleration === null || first.acceleration <= eps) {
    const rest = particleAt(0, 0, 0, 0);
    return { duration: 1, phaseEvent: "No forward release", at: () => ({ a: rest, b: rest, tension: first.tension, phase: first.status }) };
  }
  const acceleration = first.acceleration;
  const floorTime = Math.sqrt(2 * fall / acceleration), pulleyTime = Math.sqrt(2 * runway / acceleration);
  const planned = mode === "cut" ? cutTime : mode === "surface" ? Math.sqrt(Math.min(fall, runway) / acceleration) : floorTime;
  const eventTime = Math.min(floorTime, pulleyTime, planned);
  const mid = particleAt(0, 0, acceleration, eventTime);
  const initial = (time: number, phase = "Connected motion"): Snapshot => {
    const state = particleAt(0, 0, acceleration, time);
    return { a: state, b: state, tension: first.tension, phase };
  };
  if (Math.abs(pulleyTime - eventTime) < eps) {
    return { duration: eventTime, eventTime, phaseEvent: "Pulley reached", at: time => initial(time,
      time >= eventTime - eps ? "Pulley boundary" : "Connected motion") };
  }
  const floorFirst = Math.abs(floorTime - eventTime) < eps;
  if (!floorFirst && mode === "surface") {
    const second = tableAndHanger(massA, massB, nextCoefficient, slope, mid.velocity);
    if (second.acceleration === null) return { duration: eventTime, eventTime, phaseEvent: "Taut model invalid", at: time => initial(time) };
    const after = second.acceleration;
    const stop = after < 0 ? mid.velocity / -after : Infinity;
    const duration = eventTime + Math.min(stop, arrival(mid.velocity, after, fall - mid.position), arrival(mid.velocity, after, runway - mid.position));
    return { duration, eventTime, phaseEvent: "Surface changes", at(time) {
      if (time < eventTime) return initial(time);
      const state = particleAt(mid.position, mid.velocity, after, time - eventTime);
      return { a: state, b: state, tension: second.tension, phase: time >= duration - eps ? "Next boundary · reassess" : "Connected on second surface" };
    } };
  }
  const [normal, downhill] = components(gravity, slope);
  const deceleration = downhill + coefficient * normal;
  const stopA = deceleration > eps ? mid.velocity / deceleration : Infinity;
  const pulleyA = arrival(mid.velocity, -deceleration, runway - mid.position);
  const floorB = floorFirst ? 0 : arrival(mid.velocity, gravity, fall - mid.position);
  const reversalAcceleration = downhill - coefficient * normal;
  const returns = floorFirst && reversalAcceleration > eps && stopA < pulleyA - eps;
  const top = mid.position + mid.velocity * stopA / 2;
  const returnTime = returns ? Math.sqrt(2 * (top - mid.position) / reversalAcceleration) : 0;
  const reachesPulley = Number.isFinite(pulleyA) && pulleyA <= stopA + eps;
  const duration = eventTime + (reachesPulley ? pulleyA : returns ? stopA + returnTime : Math.max(stopA, floorB));
  const aStopsAt = eventTime + stopA;
  const bLandsAt = eventTime + floorB;
  return { duration, eventTime, phaseEvent: floorFirst ? "Floor impact" : "String cut", at(time) {
    if (time < eventTime) return initial(time);
    const dt = time - eventTime;
    const a = time < aStopsAt ? particleAt(mid.position, mid.velocity, -deceleration, dt)
      : returns ? particleAt(top, 0, -reversalAcceleration, time - aStopsAt) : particleAt(top, 0, 0, 0);
    const b = time < bLandsAt ? particleAt(mid.position, mid.velocity, gravity, dt) : particleAt(fall, 0, 0, 0);
    const phase = time >= duration - eps ? reachesPulley ? "Pulley boundary" : returns ? "Re-tension boundary · stop" : "At rest"
      : returns && time >= aStopsAt ? "A returns downhill" : floorFirst ? "Independent motion · slack string" : "Independent motion · string cut";
    return { a, b, tension: 0, phase };
  } };
}
