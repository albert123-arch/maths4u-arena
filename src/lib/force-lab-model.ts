// Analytic models adapted from the owner-supplied 9709 Forces package.
export type ForceLab = "fbd" | "newton" | "lift" | "resolve" | "incline" | "strings" |
  "compass" | "equilibrium" | "drag" | "stages" | "triangle";

const radians = Math.PI / 180;
const gravity = 10;
const clean = (value: number) => Math.abs(value) < 1e-9 ? 0 : value;
const bearingOf = (east: number, north: number) => (Math.atan2(east, north) / radians + 360) % 360;

export function components(force: number, angle: number) {
  return [clean(force * Math.cos(angle * radians)), clean(force * Math.sin(angle * radians))] as const;
}

export function resultantFromBearings(forces: readonly (readonly [number, number])[]) {
  const vectors = forces.map(([force, bearing]) => components(force, 90 - bearing));
  const east = clean(vectors.reduce((sum, [x]) => sum + x, 0));
  const north = clean(vectors.reduce((sum, [, y]) => sum + y, 0));
  const magnitude = Math.hypot(east, north);
  return { east, north, magnitude, bearing: magnitude ? bearingOf(east, north) : null };
}

export function liftForces(mass: number, requested: number) {
  const weight = mass * gravity;
  const reaction = mass * (gravity + requested);
  return { weight, reaction: Math.max(0, reaction), contact: reaction >= 0, actual: Math.max(-gravity, requested) };
}

export function inclineForces(mass: number, slope: number, pullAngle: number, force: number) {
  const [normalWeight, downSlope] = components(mass * gravity, slope);
  const [alongPlane, awayFromPlane] = components(force, pullAngle);
  const required = clean(normalWeight - awayFromPlane);
  return { reaction: Math.max(0, required), contact: required >= 0,
    acceleration: required >= 0 ? (alongPlane - downSlope) / mass : null,
    normalAcceleration: Math.max(0, -required) / mass };
}

export function supportTensions(weight: number, drop: number, left: number, right: number) {
  const denominator = drop * (left + right);
  return { left: weight * right * Math.hypot(left, drop) / denominator,
    right: weight * left * Math.hypot(right, drop) / denominator };
}

function uniform(position: number, velocity: number, acceleration: number, time: number) {
  return { position: position + velocity * time + acceleration * time ** 2 / 2,
    velocity: clean(velocity + acceleration * time), acceleration };
}

export function horizontalMotion(mass: number, driving: number, resistance: number, speed: number) {
  const acceleration = (driving - resistance) / mass;
  const rest = acceleration < 0 ? speed / -acceleration : Infinity;
  const duration = Math.min(8, rest);
  return { acceleration, rest, duration, at: (time: number) => uniform(0, speed, acceleration, time) };
}

export function driveAndCoast(mass: number, excessDrive: number, resistance: number, switchTime: number) {
  const driving = excessDrive / mass;
  const coasting = -resistance / mass;
  const mid = uniform(0, 0, driving, switchTime);
  const duration = switchTime + mid.velocity / -coasting;
  return { duration, at: (time: number) => time < switchTime ? uniform(0, 0, driving, time)
    : uniform(mid.position, mid.velocity, coasting, time - switchTime) };
}

export function verticalMotion(speed: number, releaseHeight: number, resistanceRatio: number) {
  const upward = -gravity * (1 + resistanceRatio);
  const downward = -gravity * (1 - resistanceRatio);
  const turn = speed / -upward;
  const top = uniform(releaseHeight, speed, upward, turn).position;
  const duration = turn + Math.sqrt(-2 * top / downward);
  return { duration, turn, at: (time: number) => time < turn ? uniform(releaseHeight, speed, upward, time)
    : uniform(top, 0, downward, time - turn) };
}

export function triangleForces(first: number, second: number, angle: number, third: number) {
  const [x, y] = components(second, angle);
  const required = Math.hypot(first + x, y);
  const possible = third <= first + second && third >= Math.abs(first - second);
  return { x, y, required, possible };
}

export const forceDirections = {
  weight: "Weight", reaction: "Normal reaction", drive: "Driving force", resistance: "Resistance",
  tension: "Tension", friction: "Friction", resultant: "Resultant", acceleration: "Acceleration",
};
export type ForceName = keyof typeof forceDirections;
export type DiagramChoices = Partial<Record<ForceName, number>>;

export const forceScenarios: Record<string, { label: string; title: string; slope: number | null; forces: DiagramChoices }> = {
  table: { label: "Book on a table", title: "Book on a smooth table", slope: 0, forces: { weight: 270, reaction: 90 } },
  cart: { label: "Powered cart", title: "Powered cart moving right against resistance", slope: 0,
    forces: { weight: 270, reaction: 90, drive: 0, resistance: 180 } },
  suspended: { label: "Hanging load", title: "Load hanging from a taut vertical string", slope: null, forces: { weight: 270, tension: 90 } },
  lift: { label: "Passenger in a lift", title: "Passenger standing in an upward-accelerating lift", slope: 0, forces: { weight: 270, reaction: 90 } },
  slope: { label: "Particle on a slope", title: "Particle held by a string parallel to a smooth 30° plane", slope: 30,
    forces: { weight: 270, reaction: 120, tension: 30 } },
  drag: { label: "Rising ball", title: "Ball rising with air resistance", slope: null, forces: { weight: 270, resistance: 270 } },
};

export function checkForceDiagram(required: DiagramChoices, chosen: DiagramChoices) {
  const forces = Object.keys(forceDirections) as ForceName[];
  return {
    missing: forces.filter(name => required[name] !== undefined && chosen[name] === undefined),
    wrong: forces.filter(name => required[name] !== undefined && chosen[name] !== undefined && required[name] !== chosen[name]),
    extra: forces.filter(name => required[name] === undefined && chosen[name] !== undefined),
  };
}
