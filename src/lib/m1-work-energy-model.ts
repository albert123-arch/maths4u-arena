export type WorkEnergyLab = "projection" | "energy" | "height" | "balance";

const gravity = 10;
const kinetic = (mass: number, speed: number) => mass * speed ** 2 / 2;

export function workProjection(force: number, distance: number, forceDirection: number, travelDirection: number) {
  if (force < 0 || distance < 0 || ![force, distance, forceDirection, travelDirection].every(Number.isFinite)) {
    throw Error("Use finite directions and nonnegative magnitudes.");
  }
  const turn = ((forceDirection - travelDirection) % 360 + 360) % 360;
  const angle = Math.min(turn, 360 - turn);
  const component = angle === 90 ? 0 : force * Math.cos(angle * Math.PI / 180);
  return { angle, component, work: distance === 0 ? 0 : component * distance };
}

export function energyOnTrack(mass: number, speed: number, length: number, rise: number, drive: number, resistance: number) {
  if (!(mass > 0 && length > 0 && Math.abs(rise) <= length && speed >= 0 && drive >= 0 && resistance >= 0)
    || ![mass, speed, length, rise, drive, resistance].every(Number.isFinite)) throw Error("Invalid track or force data.");
  const initial = kinetic(mass, speed), net = drive - resistance - mass * gravity * rise / length;
  const appliedWork = (drive - resistance) * length, potentialChange = mass * gravity * rise;
  const requested = initial + appliedWork - potentialChange;
  const tolerance = 32 * Number.EPSILON * Math.max(initial, Math.abs(appliedWork), Math.abs(potentialChange));
  const canStart = speed > 0 || net > 0;
  const reached = canStart && requested >= -tolerance;
  const distance = reached ? length : !canStart ? 0 : initial / -net;
  const final = reached && requested > tolerance ? requested : 0;
  const height = rise * distance / length;
  return { reached, canStart, distance, height, initial, final, requested,
    speed: Math.sqrt(2 * final / mass), driveWork: drive * distance, resistanceLoss: resistance * distance,
    potentialChange: mass * gravity * height, acceleration: net / mass };
}

export function smoothDescent(mass: number, height: number, incoming: number, datum: number) {
  const length = 2 * height;
  const result = energyOnTrack(mass, incoming, length, -height, 0, 0);
  if (!Number.isFinite(datum)) throw Error("The datum height must be finite.");
  const end = 2 * length / (incoming + result.speed);
  const total = result.initial + mass * gravity * (height - datum);
  return { end, total, at(time: number) {
    if (!Number.isFinite(time) || time < 0 || time > end) throw Error("Time outside the descent interval.");
    const distance = time === end ? length : Math.min(length, incoming * time + result.acceleration * time ** 2 / 2);
    const elevation = height - distance / 2, speed = Math.sqrt(incoming ** 2 + 2 * result.acceleration * distance);
    return { height: elevation, progress: distance / length, speed, kinetic: kinetic(mass, speed),
      potential: mass * gravity * (elevation - datum) };
  } };
}

export function compareEnergyPaths(mass: number, drop: number, initial: number, first: number, second: number, resistance: number) {
  return [first, second].map(length => energyOnTrack(mass, initial, length, -drop, 0, resistance));
}
