export function commonDivisor(a: bigint, b: bigint) {
  a = a < BigInt(0) ? -a : a;
  b = b < BigInt(0) ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
}

export function recurringFraction(input: string) {
  const keyboard = input.trim()
    .replace(/\\overline\{(\d+)\}/g, "($1)")
    .replace(/\\dot\{(\d)\}(\d*)\\dot\{(\d)\}/g, "($1$2$3)")
    .replace(/\\dot\{(\d)\}/g, "($1)");
  const match = /^([+-]?)(\d*)\.(\d*)\((\d+)\)$/.exec(keyboard);
  if (!match || input.length > 200) return;
  const [, sign, whole, prefix, repeat] = match;
  const numerator = BigInt((whole || "0") + prefix + repeat) - BigInt((whole || "0") + prefix);
  const denominator = (BigInt(10) ** BigInt(repeat.length) - BigInt(1)) * BigInt(10) ** BigInt(prefix.length);
  const divisor = commonDivisor(numerator, denominator);
  return { numerator: (sign === "-" ? -numerator : numerator) / divisor, denominator: denominator / divisor };
}

export function rationalValue(input: string) {
  const raw = input.trim().replace(/[−–]/g, "-").replace(/⁄/g, "/");
  if (!raw || raw.length > 200) return undefined;
  const recurring = recurringFraction(raw);
  if (recurring) return recurring;
  const fractional = /^([+-]?)(?:(\d+)\s+)?(\d+)\s*\/\s*([+-]?\d+)$/.exec(raw);
  if (fractional) {
    const [, sign, whole, top, bottom] = fractional;
    let numerator = BigInt(top), denominator = BigInt(bottom);
    if (!denominator || whole !== undefined && (denominator < BigInt(0) || numerator >= denominator)) return undefined;
    numerator += BigInt(whole ?? 0) * denominator;
    if (sign === "-") numerator = -numerator;
    if (denominator < BigInt(0)) { denominator = -denominator; numerator = -numerator; }
    return { numerator, denominator };
  }
  const decimal = /^([+-]?)(\d*)(?:\.(\d+))?\s*(%)?$/.exec(raw);
  if (!decimal || !(decimal[2] || decimal[3])) return undefined;
  const [, sign, whole, places = "", percent] = decimal;
  return {
    numerator: BigInt((sign === "-" ? "-" : "") + (whole || "0") + places),
    denominator: BigInt(10) ** BigInt(places.length + (percent ? 2 : 0)),
  };
}

export function compareRationalValues(left: string, right: string) {
  const a = rationalValue(left), b = rationalValue(right);
  if (!a || !b) return undefined;
  const difference = a.numerator * b.denominator - b.numerator * a.denominator;
  return difference < BigInt(0) ? -1 : difference > BigInt(0) ? 1 : 0;
}
