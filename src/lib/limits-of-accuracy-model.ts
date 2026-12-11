import { terminatingDecimal } from "./equivalent-forms-model";
import { roundDecimalPlaces } from "./estimation-model";
import { calculateRational, rationalText, type Operation } from "./four-operations-model";
import { compareRationalValues } from "./igcse-answer-format";

export type LimitsLab = "rounding-window" | "precision-ladder" | "endpoint" | "endpoint-ops" | "rect-bounds" | "quotient" | "fit" | "method";
export type LimitsControl = { key: string; label: string } & (
  { options: [string, string][]; value: string } | { min: number; max: number; step: number; value: number }
);
export type LimitsMethod = [question: string, answer: string, explanation: string];
type Bounds = [lower: string, upper: string];
type Diagram = { bounds: Bounds; measured: string; candidate?: string } | { rectangle: [string, string] } | { endpoints: [string, string] };
type Prediction = { prompt: string; answer: string; explanation: string; options?: string[]; diagram?: Diagram };

function decimalOperation(a: string, b: string, operator: Operation) {
  const result = calculateRational(a, b, operator)!;
  return terminatingDecimal(result.n, result.d) ?? rationalText(result);
}

export function roundingBounds(reading: string, unit: string): Bounds {
  const half = decimalOperation(unit, "2", "÷");
  return [decimalOperation(reading, half, "−"), decimalOperation(reading, half, "+")];
}

export function belongsToPositiveInterval([lower, upper]: Bounds, candidate: string) {
  const low = compareRationalValues(candidate, lower), high = compareRationalValues(candidate, upper);
  return low !== undefined && high !== undefined && low >= 0 && high < 0;
}

export function extremeBound(a: Bounds, b: Bounds, operator: Operation, upper: boolean) {
  if (operator === "÷" && compareRationalValues(b[0], "0")! <= 0 && compareRationalValues(b[1], "0")! >= 0) return;
  const choices = a.flatMap(x => b.map(y => ({ x, y, value: decimalOperation(x, y, operator) })));
  return choices.reduce((best, current) => compareRationalValues(current.value, best.value) === (upper ? 1 : -1) ? current : best);
}

export function guaranteedNarrower(object: Bounds, opening: Bounds) {
  return compareRationalValues(object[1], opening[0])! <= 0;
}

export function limitsPrediction(lab: LimitsLab, values: Record<string, string | number>, methods: LimitsMethod[]): Prediction {
  const measured = String(values.r);
  switch (lab) {
    case "rounding-window": {
      const unit = String(values.u), bounds = roundingBounds(measured, unit);
      return { prompt: `A positive measurement is ${measured} to the nearest ${unit}. Enter the lower and upper bounds separated by a semicolon.`,
        answer: bounds.join("; "), explanation: `Half the unit is ${decimalOperation(unit, "2", "÷")}. Subtract it for ${bounds[0]} and add it for ${bounds[1]}.`,
        diagram: { bounds, measured } };
    }
    case "precision-ladder": {
      const dp = Number(values.dp), original = (Number(values.r) / 1000).toFixed(3);
      const reading = roundDecimalPlaces(original, dp);
      const unit = dp ? "0." + "0".repeat(dp-1) + "1" : "1";
      return { prompt: `Round ${original} to ${dp} decimal places. What is the width of the error interval?`,
        answer: unit, explanation: `The rounded reading is ${reading}. The interval has width ${unit}.`,
        diagram: { bounds: roundingBounds(reading, unit), measured: reading } };
    }
    case "endpoint": {
      const candidate = decimalOperation(measured, (Number(values.offset) / 100).toFixed(2), "+");
      const bounds = roundingBounds(measured, "1"), fits = belongsToPositiveInterval(bounds, candidate);
      return { prompt: `The reading is ${measured} to the nearest whole unit. Could the actual value be ${candidate}?`,
        answer: fits ? "Yes" : "No", options: ["Yes","No"],
        explanation: `The lower endpoint ${bounds[0]} is included and the upper endpoint ${bounds[1]} is excluded.`,
        diagram: { bounds, measured, candidate } };
    }
    case "fit": {
      const object = (Number(values.a) / 10).toFixed(1), opening = (Number(values.b) / 10).toFixed(1);
      const a = roundingBounds(object, "0.1"), b = roundingBounds(opening, "0.1");
      const fits = guaranteedNarrower(a,b);
      return { prompt: `An object is ${object} cm wide and an opening is ${opening} cm wide, both to 1 d.p. Is the object always strictly narrower?`,
        answer: fits ? "Yes" : "No", options: ["Yes","No"],
        explanation: `Object width < ${a[1]} cm. Opening width ≥ ${b[0]} cm. ${fits ? "The object is always narrower." : "Some possible object widths are at least as wide as the opening."}`,
        diagram: { endpoints: [a[1],b[0]] } };
    }
    case "method": {
      const [prompt,answer,explanation] = methods[Number(values.q)];
      return { prompt, answer, explanation, options: methods.map(entry => entry[1]) };
    }
    case "endpoint-ops":
    case "rect-bounds":
    case "quotient": {
      const quotient = lab === "quotient", rectangle = lab === "rect-bounds";
      const a = String(values.a), b = quotient ? (Number(values.b)/10).toFixed(1) : String(values.b);
      const operator: Operation = quotient ? "÷" : rectangle || values.op === "×" ? "×" : values.op === "-" ? "−" : "+";
      const selected = extremeBound(roundingBounds(a,"1"),roundingBounds(b,quotient ? "0.1" : "1"),operator,values.w==="upper")!;
      const prompt = rectangle ? `Find the ${values.w} area bound of a ${a} cm by ${b} cm rectangle, with both readings to the nearest centimetre.`
        : quotient ? `Distance ${a} km to the nearest kilometre, time ${b} h to 1 d.p. Find the exact ${values.w} speed bound.`
        : `Find the ${values.w} bound of ${a} ${operator} ${b}, using two independent readings to the nearest whole unit.`;
      return { prompt, answer: selected.value, explanation: `Choose endpoints ${selected.x} and ${selected.y}. Then ${selected.x} ${operator} ${selected.y} = ${selected.value}.`,
        diagram: rectangle ? { rectangle: [a,b] } : { endpoints: [selected.x,selected.y] } };
    }
  }
}
