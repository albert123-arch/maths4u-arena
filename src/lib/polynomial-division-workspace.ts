import { polynomialKey } from "./exact-answer";

type Polynomial = ReturnType<typeof polynomialKey>;
type DivisionRow = { term: string; product: string; remaining: string };
export type DivisionDraft = {
  dividend: string;
  divisor: string;
  rows: DivisionRow[];
  quotient: string;
  remainder: string;
};

export const emptyDivisionRow: DivisionRow = { term: "", product: "", remaining: "" };
export const initialDivisionDraft: DivisionDraft = {
  dividend: "3x^3 - 2x + 7",
  divisor: "2x - 1",
  rows: [{ ...emptyDivisionRow }],
  quotient: "",
  remainder: "",
};

export const divisionInputLimit = 72;

function rationalPolynomial(text: string) {
  const value = polynomialKey(text, ["x"]);
  if (value.some(([degree, coefficients]) => degree > 3 || coefficients.some(([radical]) => radical !== 1))) {
    throw new Error("Use a polynomial of degree at most three with rational coefficients.");
  }
  return value;
}

const degreeOf = (value: Polynomial) => value.at(-1)?.[0] ?? -1;
const same = (left: Polynomial, right: string) => JSON.stringify(left) === JSON.stringify(polynomialKey(right, ["x"]));

export function divisionCoefficients(text: string) {
  try {
    const value = new Map(rationalPolynomial(text));
    return [3, 2, 1, 0].map(power => {
      const coefficient = value.get(power)?.[0];
      return !coefficient ? "0" : coefficient[2] === "1" ? coefficient[1] : coefficient[1] + "/" + coefficient[2];
    });
  } catch {
    return ["—", "—", "—", "—"];
  }
}

export function checkDivisionDraft(draft: DivisionDraft) {
  let location = "the dividend and divisor";
  try {
    const dividend = rationalPolynomial(draft.dividend);
    const divisor = rationalPolynomial(draft.divisor);
    const divisorDegree = degreeOf(divisor);
    if (divisorDegree < 0) return "A zero polynomial cannot be a divisor.";
    let current = draft.dividend;
    let currentDegree = degreeOf(dividend);
    const terms: string[] = [];
    for (const [index, row] of draft.rows.entries()) {
      if (!row.term.trim() && !row.product.trim() && !row.remaining.trim()) continue;
      location = "row " + (index + 1);
      if (currentDegree < divisorDegree) return "Stop before " + location + ". The remaining degree is already below the divisor degree.";
      if (!row.term.trim() || !row.product.trim() || !row.remaining.trim()) return "Complete all three entries in " + location + ".";
      const term = rationalPolynomial(row.term);
      if (term.length !== 1 || degreeOf(term) !== currentDegree - divisorDegree) {
        return "In " + location + ", the next quotient term must come from dividing the two leading terms.";
      }
      const product = rationalPolynomial(row.product);
      if (!same(product, `(${row.term})*(${draft.divisor})`)) return "Check the product in " + location + ". Multiply the quotient term by the whole divisor.";
      const remaining = rationalPolynomial(row.remaining);
      if (!same(remaining, `(${current})-(${row.product})`)) return "Check the subtraction in " + location + ". Subtract the entire product, including its negative terms.";
      const newDegree = degreeOf(remaining);
      if (newDegree >= currentDegree) return "The leading term did not cancel in " + location + ". Check the quotient coefficient.";
      current = row.remaining;
      currentDegree = newDegree;
      terms.push(row.term);
    }
    if (currentDegree >= divisorDegree) return "Continue the division. The remaining degree is not yet below the divisor degree.";
    location = "the final quotient and remainder";
    if (!draft.quotient.trim() || !draft.remainder.trim()) return "Enter the final quotient and remainder. Use 0 for a zero polynomial.";
    const quotient = rationalPolynomial(draft.quotient);
    const remainder = rationalPolynomial(draft.remainder);
    if (!same(quotient, terms.map(term => `(${term})`).join("+") || "0")) return "The quotient must be the sum of your quotient terms.";
    if (!same(remainder, current)) return "The remainder must match your last subtraction result, or the dividend if no division was needed.";
    if (!same(dividend, `(${draft.divisor})*(${draft.quotient})+(${draft.remainder})`)) return "The quotient and remainder do not reconstruct the dividend.";
    return "Correct. Every row balances, and the divisor times the quotient plus the remainder gives the dividend.";
  } catch {
    return "Check " + location + ". Use exact fractions and powers such as x^3.";
  }
}
