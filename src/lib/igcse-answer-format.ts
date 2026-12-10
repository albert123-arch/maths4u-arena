import { z } from "zod";

export const igcseAnswerFormat = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("ordered-list") }).strict(),
  z.object({ kind: z.literal("simplest-fraction") }).strict(),
  z.object({ kind: z.literal("decimal-form"), places: z.number().int().min(1).max(20).optional() }).strict(),
  z.object({ kind: z.literal("prime-product"), indexForm: z.boolean() }).strict(),
]);

export type IgcseAnswerFormat = z.infer<typeof igcseAnswerFormat>;

export function positiveFactors(n: number) {
  const smaller: number[] = [], larger: number[] = [];
  for (let d = 1; d * d <= n; d++) {
    if (n % d !== 0) continue;
    smaller.push(d);
    if (d !== n / d) larger.push(n / d);
  }
  return [...smaller, ...larger.reverse()];
}

export function prime(n: number) {
  return Number.isInteger(n) && n >= 2 && positiveFactors(n).length === 2;
}

export function commonDivisor(a: bigint, b: bigint) {
  a = a < BigInt(0) ? -a : a;
  b = b < BigInt(0) ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
}

export function checkIgcseFormat(
  format: IgcseAnswerFormat, input: string, expected: string, equivalent: (a: string, b: string) => boolean,
) {
  const raw = input.trim().replace(/[−–]/g, "-");
  switch (format.kind) {
    case "ordered-list": {
      const entries = raw.replace(/^\[([^\]]*)\]$|^\(([^()]*)\)$/g, "$1$2").split(/\s*[,;]\s*/);
      const values = expected.split(",");
      return entries.length === values.length && entries.every((entry, index) => equivalent(entry, values[index]));
    }
    case "simplest-fraction": {
      const match = /^([+-]?\d+)\s*\/\s*(\d+)$/.exec(raw);
      return !!match && BigInt(match[2]) > BigInt(0) && commonDivisor(BigInt(match[1]), BigInt(match[2])) === BigInt(1)
        && equivalent(raw, expected);
    }
    case "decimal-form": {
      const match = /^[+-]?\d*\.(\d+)$/.exec(raw);
      return !!match && (format.places === undefined || match[1].length === format.places) && equivalent(raw, expected);
    }
    case "prime-product": {
      if (raw.length > 200) return false;
      const unicodeDigits = "⁰¹²³⁴⁵⁶⁷⁸⁹";
      const entries = raw.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, group => "^" + Array.from(group, c => unicodeDigits.indexOf(c)).join(""))
        .split(/\s*[×*x]\s*/i);
      const bases = new Set<number>();
      let product = BigInt(1);
      for (const entry of entries) {
        const match = /^(\d{1,7})(?:\s*\^\s*(\d{1,2}))?$/.exec(entry);
        if (!match) return false;
        const base = Number(match[1]), power = Number(match[2] ?? 1);
        if (base > 1_000_000 || power < 1 || power > 32 || !prime(base)
          || format.indexForm && bases.has(base)) return false;
        bases.add(base);
        product *= BigInt(base) ** BigInt(power);
        if (product > BigInt(expected)) return false;
      }
      return product === BigInt(expected);
    }
  }
}
