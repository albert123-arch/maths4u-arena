import { commonDivisor } from "./rational-answer";

export const evaluateRemainderCurve = (x: number) => ((x - 1) * x - 7) * x + 3;

function fractionText(numerator: number, denominator: number) {
  const divisor = Number(commonDivisor(BigInt(numerator), BigInt(denominator)));
  const reduced = denominator / divisor;
  return reduced === 1 ? String(numerator / divisor) : (numerator / divisor) + "/" + reduced;
}

/** For a nonzero multiple of 2x-k, only the quotient changes with scaling. */
export function remainderAtHalfInteger(k: number) {
  if (!Number.isInteger(k) || k < -6 || k > 6) return;
  const numerator = ((k - 2) * k - 28) * k + 24;
  return { x: k / 2, exactX: fractionText(k, 2), y: numerator / 8, exactY: fractionText(numerator, 8) };
}

export function scaledLinearDivisor(k: number, scale: number) {
  const term = scale === 1 ? "" : scale === -1 ? "-" : String(scale);
  const shift = -scale * k;
  return term + "x" + (shift > 0 ? " + " + fractionText(shift, 2) : shift < 0 ? " − " + fractionText(-shift, 2) : "");
}
