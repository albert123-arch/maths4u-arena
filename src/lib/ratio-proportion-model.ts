import { terminatingDecimal } from "./equivalent-forms-model";
import { calculateRational, commonDenominator, rationalText } from "./four-operations-model";
import { checkIgcseFormat, commonDivisor, compareRationalValues, rationalValue } from "./igcse-answer-format";

export type RatioLab = "strip" | "equivalent" | "share" | "difference" | "recipe" | "linked" | "mixture" | "map" | "value" | "method";
export type RatioControl = { key: string; label: string } & (
  { options: [string, string][]; value: string } | { min: number; max: number; step: number; value: number }
);
export type RatioMethod = [question: string, answer: string, explanation: string];

export const twoPartRatio = [2, 3] as const;
export type ItemPair = readonly [first: number, second: number];

export function completeRatioSets(stock: ItemPair, recipe: ItemPair) {
  if (![...stock, ...recipe].every(Number.isSafeInteger) || stock.some(amount => amount < 0)
    || recipe.some(amount => amount <= 0)) return;

  const capacities = [Math.floor(stock[0] / recipe[0]), Math.floor(stock[1] / recipe[1])] as const;
  const sets = Math.min(...capacities);
  const leftovers = [stock[0] - sets * recipe[0], stock[1] - sets * recipe[1]] as const;
  return { capacities, sets, leftovers };
}

export function splitWholeItems(total: number, firstParts: number, secondParts: number) {
  const parts = firstParts + secondParts;
  if (![total, firstParts, secondParts, parts].every(Number.isSafeInteger)
    || total <= 0 || firstParts <= 0 || secondParts <= 0 || total % parts !== 0) return;
  const perPart = total / parts;
  const divisor = commonDivisor(BigInt(firstParts), BigInt(parts));
  return {
    perPart,
    first: firstParts * perPart,
    second: secondParts * perPart,
    firstFraction: rationalText({ n: BigInt(firstParts) / divisor, d: BigInt(parts) / divisor }),
  };
}

export type RatioFigure =
  | { kind: "strip"; parts: number[]; shares?: number[] }
  | { kind: "table"; headings: string[]; values: string[] }
  | { kind: "scale"; centimetres: string; kilometres: string }
  | { kind: "value"; prices: [string, string]; lengths: [number, number] };

type Prediction = {
  prompt: string;
  answer: string;
  explanation: string;
  format?: "ordered-values" | "integer-ratio";
  options?: string[];
  figure?: RatioFigure;
};

function quotient(numerator: number, denominator: number) {
  const result = calculateRational(String(numerator), String(denominator), "÷")!;
  return terminatingDecimal(result.n, result.d) ?? rationalText(result);
}

export function ratioSharingFigure(parts: number[], perPart: number) {
  return { kind: "strip" as const, parts, shares: parts.map(part => part * perPart) };
}

export type MassUnit = "g" | "kg";
export function massInUnit(grams: number, unit: MassUnit) {
  return unit === "g" ? String(grams) : quotient(grams, 1000);
}

export function checkMassInUnit(answer: string, grams: number, unit: MassUnit) {
  return !answer.includes("%") && compareRationalValues(answer, massInUnit(grams, unit)) === 0;
}

export function checkMassRatio(answer: string, firstGrams: number, secondGrams: number) {
  const terms = answer.split(/[:∶;]|\bto\b/i);
  if (terms.length !== 2 || answer.includes("%")) return false;
  const first = rationalValue(terms[0]), second = rationalValue(terms[1]);
  const zero = BigInt(0);
  if (!first || !second || first.numerator <= zero || second.numerator <= zero) return false;
  return first.numerator * second.denominator * BigInt(secondGrams)
    === second.numerator * first.denominator * BigInt(firstGrams);
}

function simplestRatio(terms: number[]) {
  const divisor = terms.reduce((gcd, term) => commonDivisor(gcd, BigInt(term)), BigInt(0));
  return terms.map(term => String(BigInt(term) / divisor)).join(":");
}

export function ratioPrediction(lab: RatioLab, values: Record<string, string | number>, methods: RatioMethod[]): Prediction {
  const a = Number(values.a), b = Number(values.b), k = Number(values.k);
  switch (lab) {
    case "strip":
      return { prompt: `For A:B = ${a}:${b}, what fraction of the total is A?`,
        answer: quotient(a, a+b), explanation: `A has ${a} of the ${a+b} equal parts in the total.`,
        figure: { kind: "strip", parts: [a,b] } };
    case "equivalent":
      return { prompt: `Complete ${a}:${b} = ${a*k}:x. Find x.`, answer: String(b*k),
        explanation: `Multiply both terms by ${k}.`,
        figure: { kind: "table", headings: ["Original", "Scale factor", "Equivalent"],
          values: [`${a}:${b}`, `×${k}`, `${a*k}:${b*k}`] } };
    case "share": {
      const c = Number(values.c), total = a+b+c, figure = ratioSharingFigure([a,b,c],k);
      return { prompt: `Share ${total*k} tokens in ratio ${a}:${b}:${c}. Enter A; B; C.`, answer: figure.shares.join("; "),
        format: "ordered-values", explanation: `Divide ${total*k} by ${total}. One part is ${k}. Multiply each part count by ${k}.`,
        figure };
    }
    case "difference": {
      const delta = Number(values.delta), larger = a+delta, fromDifference = values.mode === "diff";
      const shares = [a*k,larger*k];
      const condition = fromDifference ? `B exceeds A by ${delta*k}.` : `B = ${larger*k}.`;
      return { prompt: `A:B = ${a}:${larger}. ${condition} Enter A; B.`, answer: shares.join("; "), format: "ordered-values",
        explanation: `Divide ${fromDifference ? `the difference by ${delta}` : `B's share by ${larger}`} to find ${k} per part.`,
        figure: { kind: "strip", parts: [a,larger], shares } };
    }
    case "recipe": {
      const people = Number(values.p), grams = Number(values.g), target = Number(values.n);
      return { prompt: `A recipe for ${people} people needs ${grams*people} g of flour. Find the flour for ${target} people, in grams.`,
        answer: String(grams*target), explanation: `One person needs ${grams} g. Multiply by ${target}.`,
        figure: { kind: "table", headings: [`${people} people`, "1 person", `${target} ${target===1 ? "person" : "people"}`],
          values: [`${grams*people} g`, `${grams} g`, `${grams*target} g`] } };
    }
    case "linked": {
      const c = Number(values.c), d = Number(values.d), common = commonDenominator(b,c);
      const left = a*(common/b), right = d*(common/c), answer = simplestRatio([left,common,right]);
      return { prompt: `A:B = ${a}:${b} and B:C = ${c}:${d}. Find A:B:C in simplest form.`, answer, format: "integer-ratio",
        explanation: `Match the shared term B at ${common}. Then simplify all three terms together.`,
        figure: { kind: "table", headings: ["Scaled A:B", "Scaled B:C", "Combined, simplified"],
          values: [`${left}:${common}`, `${common}:${right}`, answer] } };
    }
    case "mixture": {
      const moved = Number(values.m), first = a+moved, second = b-moved;
      return { prompt: `Move ${moved} counters from the second container (${b}) to the first (${a}). Find the new simplest first:second ratio.`,
        answer: simplestRatio([first,second]), format: "integer-ratio",
        explanation: `After the transfer, the counts are ${first} and ${second}. Their total is still ${a+b}.`,
        figure: { kind: "table", headings: ["Before", "Transfer", "After"], values: [`${a}:${b}`, `${moved} to first`, `${first}:${second}`] } };
    }
    case "map": {
      const centimetres = String(values.cm), scale = Number(values.s), ground = Number(centimetres)*scale;
      const kilometres = quotient(ground,100000);
      return { prompt: `A map uses scale 1:${scale.toLocaleString("en-GB").replaceAll(",", " ")}. Find the real distance for ${centimetres} cm, in kilometres.`,
        answer: kilometres, explanation: `Multiply by ${scale} to get ${ground} cm. Divide by 100 000 to convert to kilometres.`,
        figure: { kind: "scale", centimetres, kilometres } };
    }
    case "value": {
      const pa = Number(values.pa), pb = Number(values.pb);
      const unitA = quotient(pa*10,a), unitB = quotient(pb*10,b);
      const comparison = compareRationalValues(unitA,unitB);
      return { prompt: `Compare pack A (${a} g for $${(pa/100).toFixed(2)}) and pack B (${b} g for $${(pb/100).toFixed(2)}). Which is cheaper per kilogram?`,
        answer: comparison === -1 ? "A" : comparison === 1 ? "B" : "Equal", options: ["A","B","Equal"],
        explanation: comparison === 0 ? "Both packs have the same unit price." : "The pack with the lower cost per kilogram is better value.",
        figure: { kind: "value", prices: [unitA,unitB], lengths: [pa*10/a,pb*10/b] } };
    }
    case "method": {
      const [prompt,answer,explanation] = methods[Number(values.q)];
      return { prompt, answer, explanation, options: methods.map(method => method[1]) };
    }
  }
}

export function checkRatioPrediction(prediction: Prediction, value: string) {
  if (prediction.options) return value === prediction.answer;
  const expected = prediction.format === "ordered-values" ? JSON.stringify(prediction.answer.split("; ")) : prediction.answer;
  return checkIgcseFormat({kind:prediction.format ?? "exact-rational"}, value, expected,
    (left,right) => compareRationalValues(left,right) === 0);
}
