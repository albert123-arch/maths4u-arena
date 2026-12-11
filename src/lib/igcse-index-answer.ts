/** Exact monomials over the positive variables declared in an Indices II question. */
import { commonDivisor, rationalValue } from "./igcse-answer-format";

type Fraction = { numerator: bigint; denominator: bigint };
const invalid = (): never => { throw new Error("Use a monomial or fraction with exact indices."); };
const absolute = (n: bigint) => n < BigInt(0) ? -n : n;

function fraction(numerator: bigint, denominator = BigInt(1)): Fraction {
  if (!denominator) return invalid();
  const sign = denominator < BigInt(0) ? -BigInt(1) : BigInt(1);
  const divisor = commonDivisor(numerator, denominator);
  const value = { numerator: sign * numerator / divisor, denominator: absolute(denominator) / divisor };
  if (absolute(value.numerator).toString(2).length > 256 || value.denominator.toString(2).length > 256) return invalid();
  return value;
}

const multiply = (a: Fraction, b: Fraction) => fraction(a.numerator * b.numerator, a.denominator * b.denominator);
const inverse = (a: Fraction) => fraction(a.denominator, a.numerator);
const add = (a: Fraction, b: Fraction) => fraction(
  a.numerator * b.denominator + b.numerator * a.denominator, a.denominator * b.denominator,
);

export function exactRoot(n: bigint, degree: bigint): bigint {
  if (degree === BigInt(1)) return n;
  if (n < BigInt(0)) {
    if (degree % BigInt(2) === BigInt(0)) return invalid();
    return -exactRoot(-n, degree);
  }
  let low = BigInt(0), high = BigInt(1) << BigInt(Math.ceil(n.toString(2).length / Number(degree)));
  while (low <= high) {
    const middle = (low + high) / BigInt(2);
    const power = middle ** degree;
    if (power === n) return middle;
    if (power < n) low = middle + BigInt(1);
    else high = middle - BigInt(1);
  }
  return invalid();
}

type Monomial = { coefficient: Fraction; indices: Fraction[] };

function monomial(raw: string, variables: readonly string[]): Monomial {
  if (raw.length > 250) return invalid();
  const superscripts = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  let input = raw.trim().replace(/[−–]/g, "-").replace(/⁄/g, "/")
    .replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/\*\*/g, "^")
    .replace(/\\(?:left|right)/g, "").replace(/\\(?:times|cdot)/g, "*")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, group => "^(" +
      Array.from(group, c => c === "⁻" ? "-" : c === "⁺" ? "+" : superscripts.indexOf(c)).join("") + ")");
  for (let i = 0; i < 5; i++) {
    input = input.replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g, "(($1)/($2))")
      .replace(/\\sqrt(?:\[(\d+)\])?\{([^{}]+)\}/g, (_, q, base) => "((" + base + ")^(1/" + (q ?? "2") + "))")
      .replace(/\^\{([^{}]+)\}/g, "^($1)");
  }
  input = input.replace(/√([xy]|\d+)/g, "sqrt($1)").replace(/√\(/g, "sqrt(")
    .replace(/∛([xy]|\d+)/g, "cbrt($1)").replace(/∛\(/g, "cbrt(").replace(/\s+/g, "");
  const tokens = input.match(/sqrt|cbrt|\d+(?:\.\d*)?|\.\d+|[xy()+*/^-]/g) ?? [];
  if (!input || tokens.length > 100 || tokens.join("") !== input) return invalid();

  const zero = fraction(BigInt(0)), one = fraction(BigInt(1));
  const scalar = (coefficient: Fraction): Monomial => ({ coefficient, indices: variables.map(() => zero) });
  const isScalar = (v: Monomial) => v.indices.every(index => !index.numerator);
  function power(base: Monomial, index: Fraction): Monomial {
    const { numerator: p, denominator: q } = index;
    if (absolute(p) > BigInt(100) || q > BigInt(32) || (!base.coefficient.numerator && p <= BigInt(0))) return invalid();
    const coefficient = p < BigInt(0) ? inverse(base.coefficient) : base.coefficient;
    const n = exactRoot(coefficient.numerator, q), d = exactRoot(coefficient.denominator, q);
    return { coefficient: fraction(n ** absolute(p), d ** absolute(p)), indices: base.indices.map(value => multiply(value, index)) };
  }

  let at = 0;
  function take(token: string) {
    if (tokens[at] !== token) return false;
    at++;
    return true;
  }
  function expression(depth: number): Monomial {
    let value = factor(depth);
    while (at < tokens.length) {
      const divider = take("/");
      if (!divider && !take("*") && !/^(?:[xy.(\d]|sqrt|cbrt)/.test(tokens[at])) break;
      const other = factor(depth);
      value = {
        coefficient: multiply(value.coefficient, divider ? inverse(other.coefficient) : other.coefficient),
        indices: value.indices.map((index, i) => add(index, divider
          ? fraction(-other.indices[i].numerator, other.indices[i].denominator) : other.indices[i])),
      };
    }
    return value;
  }

  function factor(depth: number): Monomial {
    if (depth > 16) return invalid();
    if (take("+")) return factor(depth + 1);
    if (take("-")) {
      const value = factor(depth + 1);
      return { ...value, coefficient: fraction(-value.coefficient.numerator, value.coefficient.denominator) };
    }
    let value: Monomial;
    const call = tokens[at];
    if (take("(")) {
      value = expression(depth + 1);
      if (!take(")")) return invalid();
    } else if (take("sqrt") || take("cbrt")) {
      if (!take("(")) return invalid();
      value = power(expression(depth + 1), fraction(BigInt(1), BigInt(call === "sqrt" ? 2 : 3)));
      if (!take(")")) return invalid();
    } else {
      const token = tokens[at++];
      const index = variables.indexOf(token);
      const number = token && rationalValue(token);
      if (index >= 0) {
        value = scalar(one);
        value.indices[index] = one;
      } else if (number) value = scalar(fraction(number.numerator, number.denominator));
      else return invalid();
    }
    if (!take("^")) return value;
    const index = factor(depth + 1);
    return isScalar(index) ? power(value, index.coefficient) : invalid();
  }

  const result = expression(0);
  if (at !== tokens.length) return invalid();
  return result;
}

export function sameIndexMonomial(input: string, expected: string, variables: readonly string[]) {
  try {
    const actual = monomial(input, variables), target = monomial(expected, variables);
    const same = (a: Fraction, b: Fraction) => a.numerator === b.numerator && a.denominator === b.denominator;
    return same(actual.coefficient, target.coefficient) &&
      (!actual.coefficient.numerator || actual.indices.every((index, i) => same(index, target.indices[i])));
  } catch {
    return false;
  }
}
