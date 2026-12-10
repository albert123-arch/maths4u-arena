import { commonDivisor } from "./igcse-answer-format";

export type EquivalentFormsLab = "bar" | "eq" | "mix" | "grid" | "cv" | "rec" | "ld" | "method";

export function reducedFraction(n: bigint, d: bigint) {
  const divisor = commonDivisor(n, d);
  return { n: n / divisor, d: d / divisor };
}

export function terminatingDecimal(n: bigint, d: bigint) {
  const whole = n / d;
  let remainder = n % d;
  let digits = "";
  while (remainder && digits.length < 32) {
    const value = remainder * BigInt(10);
    digits += String(value / d);
    remainder = value % d;
  }
  return remainder ? undefined : String(whole) + (digits ? "." + digits : "");
}

export function decimalFraction(value: string) {
  const percent = value.endsWith("%");
  const [whole, decimals = ""] = value.replace(/%$/, "").split(".");
  return reducedFraction(BigInt(whole + decimals), BigInt(10) ** BigInt(decimals.length + (percent ? 2 : 0)));
}

export function divisionStep(remainder: number, divisor: number) {
  const dividend = remainder * 10;
  return { digit: Math.floor(dividend / divisor), remainder: dividend % divisor };
}
