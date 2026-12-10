import { commonDivisor, positiveFactors, prime } from "./igcse-answer-format";

export type NumberTypesLab = "classifier" | "place" | "pairs" | "sieve" | "tree" | "shared" | "powers" | "reciprocal";

export function primeFactors(n: number) {
  const factors: number[] = [];
  for (let d = 2; d * d <= n; d++) {
    while (n % d === 0) {
      factors.push(d);
      n /= d;
    }
  }
  if (n > 1) factors.push(n);
  return factors;
}

export function sharedFactors(a: number, b: number) {
  const hcf = Number(commonDivisor(BigInt(a), BigInt(b)));
  return { hcf, lcm: a / hcf * b };
}

export function reciprocal(a: number, b: number) {
  if (a === 0) return null;
  const divisor = Number(commonDivisor(BigInt(a), BigInt(b)));
  return [Math.sign(a) * b / divisor, Math.abs(a) / divisor] as const;
}

export function splitFactor(n: number, divisor: number) {
  return Number.isInteger(divisor) && divisor > 1 && divisor < n && n % divisor === 0
    ? [divisor, n / divisor] as const
    : null;
}

export function factorPairs(n: number) {
  return positiveFactors(n).filter(d => d * d <= n).map(d => [d, n / d] as const);
}

export function sieveSteps() {
  const primes = [2, 3, 5, 7];
  const values = Array.from({ length: 100 }, (_, index) => index + 1);
  return [[], [1], ...primes.map((_, index) => values.filter(n => n === 1
    || primes.slice(0, index + 1).some(p => n > p && n % p === 0)))];
}

export const numberCards = [
  { label: "0", families: ["Integer", "Even", "Rational", "Square", "Cube"], reason: "Zero equals 0² and 0³ and is divisible by 2." },
  { label: "−7", families: ["Integer", "Odd", "Rational"], reason: "A negative whole number can be written over 1." },
  { label: "√49", families: ["Natural", "Integer", "Odd", "Rational"], reason: "The exact root is 7." },
  { label: "√10", families: ["Irrational"], reason: "10 is not a perfect square." },
  { label: "3/8", families: ["Rational"], reason: "The fraction is a ratio of integers." },
  { label: "8", families: ["Natural", "Integer", "Even", "Rational", "Cube"], reason: "8 equals 2³ and is not a square." },
] as const;

export const numberFamilies = [...new Set(numberCards.flatMap(card => card.families))];
export const isPrimeLeaf = prime;
