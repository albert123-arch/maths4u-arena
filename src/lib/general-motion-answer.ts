import { polynomialKey } from "./exact-answer";
import { constantAst, constantAstText, type ConstantAst } from "./exact-expression-ast";
import { samePhysicalFormula } from "./mechanics-symbolic";

type Domain = { lower: number | null; upper: number | null; lowerOpen: boolean };
type Rational = [bigint, bigint];
type Basis = { rate: Rational; shift: Rational; degree: number };
const zero = BigInt(0), one = BigInt(1);
const text = ([n, d]: Rational) => `(${n}/${d})`;
const unsupported = (): never => { throw Error("Enter an exact expression in t, defined throughout the stated interval."); };
const choose = (n: number, k: number): bigint => k === 0 ? one : choose(n, k - 1) * BigInt(n - k + 1) / BigInt(k);

function coefficients(node: ConstantAst): Rational[] | undefined {
  try {
    const key = polynomialKey(constantAstText(node), ["t"]);
    const result: Rational[] = Array.from({ length: Math.max(0, ...key.map(([degree]) => degree)) + 1 }, () => [zero, one]);
    for (const [degree, terms] of key) {
      if (terms.length !== 1 || terms[0][0] !== 1) return undefined;
      result[degree] = [BigInt(terms[0][1]), BigInt(terms[0][2])];
    }
    return result;
  } catch { return undefined; }
}

function shifted(poly: bigint[], start: bigint, scale: bigint) {
  return poly.map((_, k) => poly.slice(k).reduce((sum, a, i) =>
    sum + a * choose(i + k, k) * start ** BigInt(i) * scale ** BigInt(k), zero));
}

/** Certify sign over the actual domain, including open and closed endpoints.
 * Interior Bernstein weights are positive, so a coefficient bound proves sign
 * on the whole interval. Unknown signs are left unclassified. */
function polynomialSign(coeffs: Rational[], domain: Domain): number | undefined {
  const common = coeffs.reduce((d, [, denominator]) => d * denominator, one);
  const poly = coeffs.map(([n, d]) => n * (common / d));
  if (poly.every(a => a === zero)) return 0;
  function halfLine(start: number, direction: number, open: boolean, sign: bigint) {
    const terms = shifted(poly, BigInt(start), BigInt(direction)).map(a => a * sign);
    return terms.every(a => a >= zero) ? terms[0] > zero || open ? 2 : 1 : undefined;
  }
  for (const sign of [one, -one]) {
    let strength: number | undefined;
    if (domain.lower === null) {
      const positive = halfLine(0, 1, false, sign), negative = halfLine(0, -1, false, sign);
      strength = positive && negative ? Math.min(positive, negative) : undefined;
    } else if (domain.upper === null) {
      strength = halfLine(domain.lower, 1, domain.lowerOpen, sign);
    } else {
      const degree = poly.length - 1;
      const power = shifted(poly, BigInt(domain.lower), BigInt(domain.upper - domain.lower));
      const scale = power.reduce((d, _, i) => d * choose(degree, i), one);
      const weights = power.map((_, k) => sign * power.slice(0, k + 1).reduce((sum, a, i) =>
        sum + a * choose(k, i) * (scale / choose(degree, i)), zero));
      if (weights.every(a => a >= zero)) {
        strength = (weights[0] > zero || domain.lowerOpen) && weights[degree] > zero ? 2 : 1;
      }
    }
    if (strength) return Number(sign) * strength;
  }
  return undefined;
}

function exponent(node: ConstantAst): Rational {
  const values = coefficients(node);
  if (!values || values.length !== 1) return unsupported();
  const [n, d] = values[0];
  if (n < BigInt(-12) || n > BigInt(12) || d > BigInt(3)) return unsupported();
  return [n, d];
}

function knownSign(node: ConstantAst, domain: Domain): number | undefined {
  const values = coefficients(node);
  if (values) return polynomialSign(values, domain);
  if (node.kind === "negative") {
    const sign = knownSign(node.value, domain);
    return sign === undefined ? undefined : -sign;
  }
  if (node.kind === "call") return knownSign(node.argument, domain);
  if (node.kind !== "binary") return undefined;
  const a = knownSign(node.left, domain);
  if (node.op === "^") {
    const [n, d] = exponent(node.right);
    if (n === zero) return 2;
    if (a === undefined) return undefined;
    return d === BigInt(2) || n % BigInt(2) === zero ? Math.abs(a) : a;
  }
  const b = knownSign(node.right, domain);
  if (a === undefined || b === undefined) return undefined;
  if (node.op === "*" || node.op === "/") return Math.sign(a * b) * Math.min(Math.abs(a), Math.abs(b));
  const rhs = node.op === "-" ? -b : b;
  return a * rhs >= 0 ? Math.sign(a + rhs) * Math.max(Math.abs(a), Math.abs(rhs)) : undefined;
}

function validateDomain(node: ConstantAst, domain: Domain) {
  if (node.kind === "negative") validateDomain(node.value, domain);
  if (node.kind === "call") {
    validateDomain(node.argument, domain);
    if (node.name === "sqrt" && !(knownSign(node.argument, domain)! >= 0)) unsupported();
  }
  if (node.kind !== "binary") return;
  validateDomain(node.left, domain);
  validateDomain(node.right, domain);
  const [n, d] = node.op === "^" ? exponent(node.right) : [one, one];
  if (d === BigInt(2) && !(knownSign(node.left, domain)! >= 0)) unsupported();
  const denominator = node.op === "/" ? node.right : n < zero ? node.left : undefined;
  if (denominator && Math.abs(knownSign(denominator, domain) ?? 0) !== 2) unsupported();
}

function findBasis(nodes: ConstantAst[]): Basis | undefined {
  for (const node of nodes) {
    if (node.kind === "negative") nodes.push(node.value);
    if (node.kind === "binary") nodes.push(node.left, node.right);
    if (node.kind === "call") nodes.push(node.argument);
    const radical = node.kind === "call" ? [node.argument, node.name === "cbrt" ? 3 : 2] as const
      : node.kind === "binary" && node.op === "^" ? [node.left, Number(exponent(node.right)[1])] as const : undefined;
    if (!radical || radical[1] === 1) continue;
    const poly = coefficients(radical[0]);
    if (poly?.length === 2 && poly[1][0] > zero) return { rate: poly[1], shift: poly[0], degree: radical[1] };
  }
}

function rewrite(node: ConstantAst, basis?: Basis): string {
  const visit = (child: ConstantAst) => rewrite(child, basis);
  function radical(argument: ConstantAst, degree: number, power: bigint) {
    const poly = coefficients(argument);
    if (poly?.length === 1 && degree === 2) return `sqrt(${text(poly[0])})^(${power})`;
    if (!basis || basis.degree !== degree || poly?.length !== 2 || poly[1][0] <= zero) return unsupported();
    const [a, b] = basis.rate, [c, d] = poly[1];
    const ratio: Rational = [b * c, a * d];
    const [u, v] = basis.shift, [w, z] = poly[0];
    if (u * ratio[0] * z !== w * v * ratio[1]) return unsupported();
    if (ratio[0] === ratio[1]) return power === one ? "x" : `x^(${power})`;
    if (degree !== 2) return unsupported();
    return `(sqrt(${text(ratio)})*x)^(${power})`;
  }
  if (node.kind === "name") return basis ? `((x^${basis.degree}-${text(basis.shift)})/${text(basis.rate)})` : "t";
  if (node.kind === "number") return node.value;
  if (node.kind === "negative") return `(-${visit(node.value)})`;
  if (node.kind === "call") return radical(node.argument, node.name === "cbrt" ? 3 : 2, one);
  if (node.op === "^") {
    const [n, d] = exponent(node.right);
    return d === one ? `(${visit(node.left)})^(${n})` : radical(node.left, Number(d), n);
  }
  return `(${visit(node.left)}${node.op}${visit(node.right)})`;
}

export function sameMotionFormula(actual: string, expected: string, domain: Domain) {
  const received = constantAst(actual, true), answer = constantAst(expected, true);
  validateDomain(received, domain);
  const basis = findBasis([answer]) ?? findBasis([received]);
  return samePhysicalFormula(rewrite(received, basis), rewrite(answer, basis), basis ? ["x"] : ["t"], []);
}
