export type PowerLab = "average" | "vehicle" | "balance";

const gravity = 10;

export function averagePower(first: number, firstDuration: number, second: number, secondDuration: number) {
  if (![first, second, firstDuration, secondDuration].every(Number.isFinite) ||
      first < 0 || second < 0 || firstDuration <= 0 || secondDuration <= 0) {
    throw Error("Use nonnegative engine powers and positive phase durations.");
  }
  const firstWork = first * firstDuration, secondWork = second * secondDuration;
  const time = firstDuration + secondDuration, work = firstWork + secondWork;
  return { firstWork, secondWork, work, time, average: work / time };
}

export function vehiclePower(mass: number, power: number, speed: number, resistance: number, signedAngle: number) {
  if (![mass, power, speed, resistance, signedAngle].every(Number.isFinite) ||
      mass <= 0 || power < 0 || speed < 0 || resistance < 0 || Math.abs(signedAngle) >= 90) {
    throw Error("Use positive mass, nonnegative engine power and a road angle between −90° and 90°.");
  }
  const weightAlong = mass * gravity * Math.sin(signedAngle * Math.PI / 180);
  const requiredForce = resistance + weightAlong;
  const tolerance = 32 * Number.EPSILON * Math.max(resistance, Math.abs(weightAlong));
  const balanced = Math.abs(requiredForce) <= tolerance;
  const steadySpeed = requiredForce > tolerance && power > 0 ? power / requiredForce : null;
  const everyPositiveSpeed = balanced && power === 0;
  if (speed === 0) return { requiredForce, steadySpeed, everyPositiveSpeed, instant: null };
  const driving = power / speed;
  const potentialPower = weightAlong * speed, dissipatedPower = resistance * speed;
  const kineticPower = power - (balanced ? 0 : requiredForce * speed);
  return { requiredForce, steadySpeed, everyPositiveSpeed,
    instant: { driving, resultant: kineticPower / speed, acceleration: kineticPower / (mass * speed),
      potentialPower, dissipatedPower, kineticPower } };
}
