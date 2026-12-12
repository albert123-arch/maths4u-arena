/** Bounded exact algebra for independent practice; never eval user input. */
import { isCoordinateField, normaliseAnswerLabel, rangeOutputs, scalarLabels, setSymbol } from "./answer-notation";
import { approximateConstantValue, constantAst, constantAstText, type ConstantAst } from "./exact-expression-ast";
import { matrixCells } from "./matrix-answer";
import { sameRationalFunction } from "./rational-function-answer";
import { samePgfExpression } from "./pgf-expression-answer";
import {checkMechanicsAnswer} from "./mechanics-answer";
import type {MechanicsAnswer} from "./mechanics-answer-spec";
import {checkIgcseFormat, type IgcseAnswerFormat} from "./igcse-answer-format";
import { sameIndexMonomial } from "./igcse-index-answer";
import { sameExponentialSequence } from "./igcse-exponential-sequence-answer";

type Rat = [bigint, bigint];
type Scalar = Map<number, Rat>; // square-free radical -> rational coefficient
type Poly = Map<number, Scalar>; // base-7 exponents: first two variables, exact pi, then the third and fourth variables
const variablePowers = [1,7,343,2401];
const fail = (): never => { throw new Error("Use numbers, fractions, sqrt(...), brackets and powers up to 6. Check the answer format."); };
const gcd = (a: bigint, b: bigint): bigint => b ? gcd(b, a % b) : a < BigInt(0) ? -a : a;
function rat(a: bigint, b = BigInt(1)): Rat {
  if (!b || a.toString().length > 90 || b.toString().length > 90) fail();
  if (b < BigInt(0)) { a = -a; b = -b; }
  const g = gcd(a, b); return [a / g, b / g];
}
const radd = (a: Rat, b: Rat) => rat(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const rmul = (a: Rat, b: Rat) => rat(a[0] * b[0], a[1] * b[1]);
function put(s: Scalar, d: number, r: Rat) { const n = radd(s.get(d) ?? [BigInt(0), BigInt(1)], r); if (n[0]) s.set(d, n); else s.delete(d); if (s.size > 16) fail(); }
const scalar = (n: bigint, d = BigInt(1)): Scalar => n ? new Map([[1, rat(n, d)]]) : new Map();
function add(a: Scalar, b: Scalar, sign = BigInt(1)) { const s = new Map(a); for (const [d, r] of b) put(s, d, [r[0] * sign, r[1]]); return s; }
function rootParts(n: number): [number, number] {
  if (!Number.isSafeInteger(n) || n < 0 || n > 1000000) fail();
  let outside = 1; for (let p = 2; p * p <= n; p++) while (n % (p * p) === 0 && n) { outside *= p; n /= p * p; }
  return [outside, n];
}
function mul(a: Scalar, b: Scalar) {
  const s: Scalar = new Map();
  for (const [x, r] of a) for (const [y, t] of b) {
    // gcd of square-free radicands is the factor that leaves the radical.
    const g = Number(gcd(BigInt(x), BigInt(y))), d = (x / g) * (y / g);
    if (d > 1000000) fail(); put(s, d, rmul(rmul(r, t), [BigInt(g), BigInt(1)]));
  } return s;
}
function inv(s: Scalar, depth = 0): Scalar {
  if (!s.size || depth > 10) fail();
  if (s.size === 1 && s.has(1)) { const r = s.get(1)!; return new Map([[1, rat(r[1], r[0])]]); }
  const d = [...s.keys()].find(k => k > 1)!;
  let p = 2; while (p * p <= d && d % p) p++; if (d % p) p = d;
  const conjugate: Scalar = new Map([...s].map(([k, r]) => [k, [k % p === 0 ? -r[0] : r[0], r[1]]]));
  return mul(conjugate, inv(mul(s, conjugate), depth + 1));
}
const constant = (s: Scalar): Poly => s.size ? new Map([[0, s]]) : new Map();
function padd(a: Poly, b: Poly, sign = BigInt(1)): Poly { const p = new Map(a); for (const [k, s] of b) { const n = add(p.get(k) ?? new Map(), s, sign); if (n.size) p.set(k, n); else p.delete(k); } return p; }
function pmul(a: Poly, b: Poly): Poly {
  let p: Poly = new Map();
  for (const [i,x] of a) for (const [j,y] of b) {
    const degree = [1,7,49,343,2401].reduce((sum,place)=>sum+Math.floor(i/place)%7+Math.floor(j/place)%7,0);
    if (degree>6) fail();
    p = padd(p,new Map([[i+j,mul(x,y)]]));
    if (p.size>28) fail();
  }
  return p;
}
function pscalar(p: Poly) { if ([...p.keys()].some(k => k !== 0)) fail(); return p.get(0) ?? new Map<number, Rat>(); }
function normalize(raw: string) {
  if (raw.length > 400) fail();
  let s = raw.trim().replace(/[−–]/g, "-").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/²/g, "^2").replace(/³/g, "^3").replace(/π|\\pi(?![a-z])/g, "pi").replace(/\\(?:left|right)/g, "").replace(/\\(?:cdot|times)/g, "*");
  for (let i = 0; i < 4; i++) s = s.replace(/\\(?:[dt]?frac)\{([^{}]+)\}\{([^{}]+)\}/g, "(($1)/($2))").replace(/\\sqrt\{([^{}]+)\}/g, "sqrt($1)");
  return s.replace(/√\(([^()]*)\)/g, "sqrt($1)").replace(/√(\d+)/g, "sqrt($1)").replace(/\*\*/g, "^").replace(/\s+/g, "");
}
type PolynomialNode = { value: Poly } & (
  { kind: "atom" } | { kind: "negate"; operand: PolynomialNode } | { kind: "power"; base: PolynomialNode; exponent: number }
  | { kind: "sum" | "product" | "quotient"; left: PolynomialNode; right: PolynomialNode }
);

function parsePolynomial(raw: string, variables: string[], simplifiedSurd = false): PolynomialNode {
  const s = normalize(raw), tokens = s.match(/sqrt|pi|\d+(?:\.\d*)?|\.\d+|[a-z]|[()+*/^\-]/g) ?? [];
  if (!s || tokens.join("") !== s || tokens.length > 120 || variables.length > variablePowers.length || new Set(variables).size !== variables.length || variables.some(v=>!/^\w$/.test(v))) fail();
  let at = 0, depth = 0;
  const take = (t: string) => tokens[at] === t ? (at++, true) : false;
  const negative = (operand: PolynomialNode): PolynomialNode => ({
    kind:"negate",operand,value:pmul(constant(scalar(-BigInt(1))),operand.value),
  });
  function expr(): PolynomialNode {
    let p = term();
    while (tokens[at] === "+" || tokens[at] === "-") {
      const sign = tokens[at++] === "+" ? BigInt(1) : -BigInt(1), right = term();
      p = {kind:"sum",left:p,right,value:padd(p.value,right.value,sign)};
    }
    return p;
  }
  function term(): PolynomialNode {
    let p = unary();
    while (at < tokens.length) {
      if (take("/")) {
        const right = unary(), divisor = pscalar(right.value);
        if (simplifiedSurd && [...divisor.keys()].some(key=>key!==1)) fail();
        p = {kind:"quotient",left:p,right,value:pmul(p.value,constant(inv(divisor)))};
      } else if (take("*") || /^(?:\d|\.|[a-z]|\()/.test(tokens[at])) {
        const right = unary();
        if (simplifiedSurd && [...pscalar(p.value).keys()].some(key=>key!==1) && [...pscalar(right.value).keys()].some(key=>key!==1)) fail();
        p = {kind:"product",left:p,right,value:pmul(p.value,right.value)};
      } else break;
    } return p;
  }
  function unary(): PolynomialNode { if (take("+")) return unary(); if (take("-")) return negative(unary()); return power(); }
  function power(): PolynomialNode {
    const base = atom();
    if (!take("^")) return base;
    const n = tokens[at++];
    if (simplifiedSurd || !/^[0-6]$/.test(n ?? "")) fail();
    const exponent = Number(n);
    let value = constant(scalar(BigInt(1)));
    for (let i=0;i<exponent;i++) value = pmul(value,base.value);
    return {kind:"power",base,exponent,value};
  }
  function atom(): PolynomialNode {
    if (++depth > 24) fail();
    try {
      if (take("(")) { const p = expr(); if (!take(")")) fail(); return p; }
      if (take("pi")) {
        if (simplifiedSurd) fail();
        return {kind:"atom",value:new Map([[49,scalar(BigInt(1))]])};
      }
      if (take("sqrt")) {
        if (!take("(")) fail();
        if (simplifiedSurd && (!/^\d+$/.test(tokens[at] ?? "") || tokens[at+1]!==")")) fail();
        const v = pscalar(expr().value); if (!take(")") || [...v.keys()].some(k => k !== 1)) fail();
        const [n, d] = v.get(1) ?? [BigInt(0), BigInt(1)]; if (n < 0 || n * d > BigInt(1000000)) fail();
        if (simplifiedSurd && n < BigInt(2)) fail();
        if (!n) return {kind:"atom",value:new Map()};
        const [a, b] = rootParts(Number(n * d));
        if (simplifiedSurd && a!==1) fail();
        return {kind:"atom",value:constant(new Map([[b,rat(BigInt(a),d)]]))};
      }
      const t = tokens[at++];
      const index = variables.indexOf(t);
      if (index!==-1) return {kind:"atom",value:new Map([[variablePowers[index],scalar(BigInt(1))]])};
      if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(t ?? "")) fail();
      const parts = t.split("."), digits = parts[1]?.length ?? 0;
      return {kind:"atom",value:constant(scalar(BigInt(parts.join("")),BigInt(10)**BigInt(digits)))};
    } finally { depth--; }
  }
  const p = expr(); if (at !== tokens.length) fail(); return p;
}

export function polynomialKey(raw: string, variables: string[] = [], simplifiedSurd = false): [number, [number, string, string][]][] {
  const p = parsePolynomial(raw,variables,simplifiedSurd).value;
  return [...p].sort(([a], [b]) => a - b).map(([k, v]) => [k, [...v].sort(([a], [b]) => a - b).map(([d, r]) => [d, r[0].toString(), r[1].toString()])]);
}

export type AlgebraicAnswerForm = "collected" | "factorised" | "completed-square" | "reduced-fraction";
export type LineAnswerForm = "line-slope" | "line-vertical" | "line-general";
export const isLineAnswerForm = (form: string | undefined): form is LineAnswerForm =>
  form === "line-slope" || form === "line-vertical" || form === "line-general";
export function isAlgebraicAnswerForm(form: string | undefined): form is AlgebraicAnswerForm {
  return form === "collected" || form === "factorised" || form === "completed-square" || form === "reduced-fraction";
}

const isConstantPolynomial = (node: PolynomialNode) => !node.value.size || node.value.size===1 && node.value.has(0);

function additiveTerms(node: PolynomialNode): PolynomialNode[] {
  if (node.kind==="negate") return additiveTerms(node.operand);
  if (node.kind==="sum") return [...additiveTerms(node.left),...additiveTerms(node.right)];
  return [node];
}

function isMonomial(node: PolynomialNode): boolean {
  switch (node.kind) {
    case "atom": return true;
    case "negate": return isMonomial(node.operand);
    case "power": return isMonomial(node.base);
    case "product": return isMonomial(node.left) && isMonomial(node.right);
    case "quotient": return isMonomial(node.left) && isConstantPolynomial(node.right);
    case "sum": return false;
  }
}

function isCollected(node: PolynomialNode) {
  const terms = additiveTerms(node);
  const seen = new Set<number>();
  return terms.every(term=>{
    if (!isMonomial(term) || term.value.size>1) return false;
    if (!term.value.size) return terms.length===1;
    const [power] = term.value.keys();
    if (seen.has(power)) return false;
    seen.add(power);
    return true;
  });
}

function matchesLineForm(input: string, form: LineAnswerForm) {
  const sides = normalize(input).split("=");
  if (sides.length !== 2) return false;
  const [lhs, rhs] = sides;
  const right = parsePolynomial(rhs, ["x", "y"]);
  if (!isCollected(right)) return false;
  if (form !== "line-general") {
    if (lhs !== (form === "line-slope" ? "y" : "x")) return false;
    return [...right.value].every(([power, coefficient]) =>
      (power === 0 || form === "line-slope" && power === 1) && coefficient.size === 1 && coefficient.has(1));
  }
  const left = parsePolynomial(lhs, ["x", "y"]);
  if (!isCollected(left) || !isConstantPolynomial(right) || [...left.value.keys()].some(power => power !== 1 && power !== 7)) return false;
  const coefficients = [left.value.get(1), left.value.get(7), right.value.get(0)];
  if (coefficients.some(value => value && (value.size !== 1 || value.get(1)?.[1] !== BigInt(1)))) return false;
  const [a, b, c] = coefficients.map(value => value?.get(1)?.[0] ?? BigInt(0));
  return a > BigInt(0) && gcd(gcd(a, b), c) === BigInt(1);
}

function primitiveFactors(node: PolynomialNode): string[] | undefined {
  if (isConstantPolynomial(node)) return [];
  if (node.kind==="negate") return primitiveFactors(node.operand);
  if (node.kind==="product") {
    const left = primitiveFactors(node.left), right = primitiveFactors(node.right);
    return left && right && [...left,...right];
  }
  if (node.kind==="power") {
    const factors = primitiveFactors(node.base);
    return factors && Array.from({length:node.exponent},()=>factors).flat();
  }
  if (!isCollected(node)) return;
  const coefficients = [...node.value].sort(([a],[b])=>a-b);
  let content = BigInt(0);
  const entries: [number,bigint][] = [];
  for (const [power,value] of coefficients) {
    const rational = value.get(1);
    if (value.size!==1 || !rational || rational[1]!==BigInt(1)) return;
    content = gcd(content,rational[0]);
    entries.push([power,rational[0]]);
  }
  if (content!==BigInt(1)) return;
  const sign = entries[0][1]<BigInt(0) ? -BigInt(1) : BigInt(1);
  return [entries.map(([power,coefficient])=>`${power}:${sign*coefficient}`).join(",")];
}

function isCompletedSquareTerm(node: PolynomialNode): boolean {
  if (node.kind==="negate") return isCompletedSquareTerm(node.operand);
  if (node.kind==="product") return isConstantPolynomial(node.left) && isCompletedSquareTerm(node.right)
    || isConstantPolynomial(node.right) && isCompletedSquareTerm(node.left);
  if (node.kind==="quotient") return isConstantPolynomial(node.right) && isCompletedSquareTerm(node.left);
  if (node.kind!=="power" || node.exponent!==2) return false;
  const linear = node.base.value.get(1), coefficient = linear?.get(1);
  return !!coefficient && linear?.size===1 && coefficient[1]===BigInt(1)
    && (coefficient[0]===BigInt(1) || coefficient[0]===-BigInt(1))
    && [...node.base.value.keys()].every(power=>power===0 || power===1);
}

function stripOuterParentheses(raw: string) {
  let value = raw;
  while (value.startsWith("(") && value.endsWith(")")) {
    let depth = 0, end = 0;
    for (;end<value.length;end++) {
      if (value[end]==="(") depth++;
      if (value[end]===")") depth--;
      if (!depth) break;
    }
    if (end!==value.length-1) break;
    value = value.slice(1,-1);
  }
  return value;
}

function fractionPart(raw: string, variables: string[], inFraction: boolean, isDenominator = false) {
  if (!raw || raw.includes("/")) return;
  // In a/b+c the + belongs to the whole expression. A sum inside the
  // numerator or denominator needs parentheses or a displayed fraction bar.
  if (inFraction) {
    let depth = 0;
    for (let i=0;i<raw.length;i++) {
      const char = raw[i];
      if (char==="(") depth++;
      if (char===")") depth--;
      if (i>0 && !depth && "+-".includes(char) && !"+-*^".includes(raw[i-1])) return;
    }
  }
  const node = parsePolynomial(raw,variables);
  const unsigned = raw.replace(/^[+-]+/, "");
  const expression = node.kind==="negate" ? node.operand : node;
  if (isDenominator && expression.kind==="product" && stripOuterParentheses(unsigned)===unsigned) return;
  const {value} = node;
  for (const scalar of value.values()) {
    if (scalar.size!==1 || scalar.get(1)?.[1]!==BigInt(1)) return;
  }
  return value;
}

function reducedFractionPair(raw: string, variables: string[]) {
  let value = stripOuterParentheses(normalize(raw)), sign = BigInt(1);
  while (/^[+-]\(/.test(value)) {
    const inside = stripOuterParentheses(value.slice(1));
    if (inside===value.slice(1)) break;
    if (value[0]==="-") sign = -sign;
    value = inside;
  }
  const parts = split(value,"/");
  if (parts.length>2) return;
  const numerator = fractionPart(parts[0],variables,parts.length===2);
  const denominator = fractionPart(parts[1] ?? "1",variables,parts.length===2,true);
  if (!numerator || !denominator?.size) return;
  return {numerator:pmul(numerator,constant(scalar(sign))),denominator};
}

function matchesAlgebraicForm(input: string, expected: string, variables: string[], form: AlgebraicAnswerForm) {
  if (/sqrt|√|pi|π/.test(input)) return false;
  const notation = input.replace(/\^\{([0-6])\}/g,"^$1");
  if (form==="reduced-fraction") {
    const actual = reducedFractionPair(notation,variables), target = reducedFractionPair(expected,variables);
    if (!actual || !target) return false;
    // Both sides must match the reduced key up to a common sign. Cross
    // multiplication would also accept numerical and algebraic common factors.
    return same(actual.numerator,target.numerator) && same(actual.denominator,target.denominator)
      || padd(actual.numerator,target.numerator).size===0 && padd(actual.denominator,target.denominator).size===0;
  }
  const actual = parsePolynomial(notation,variables);
  const target = parsePolynomial(expected,variables);
  if (!same(actual.value,target.value)) return false;
  if (form==="collected") return isCollected(actual);
  if (form==="factorised") {
    const factors = primitiveFactors(actual), expectedFactors = primitiveFactors(target);
    return !!factors && !!expectedFactors && factors.sort().join(";")===expectedFactors.sort().join(";");
  }
  const terms = additiveTerms(actual), nonConstant = terms.filter(term=>!isConstantPolynomial(term));
  return variables.length===1 && terms.length<=2 && nonConstant.length===1 && isCompletedSquareTerm(nonConstant[0]);
}
const numberKey = (s: string) => JSON.stringify(polynomialKey(s));

export function sameSimplifiedSurd(actual: string, expected: string) {
  try {
    return JSON.stringify(polynomialKey(actual,[],true)) === JSON.stringify(polynomialKey(expected,[],true));
  } catch {
    return false;
  }
}
/** An expanded answer is a sum of monomials, not an unevaluated squared binomial. */
export function isExpandedPolynomial(raw: string, variables: string[]) {
  let s = normalize(raw);
  while (s[0] === "(" && s.at(-1) === ")") {
    let depth = 0, whole = true;
    for (let i = 0; i < s.length - 1; i++) { if (s[i] === "(") depth++; if (s[i] === ")") depth--; if (depth === 0) { whole = false; break; } }
    if (!whole) break; s = s.slice(1,-1);
  }
  let depth = 0, start = 0; const terms: string[] = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") depth++; if (s[i] === ")") depth--;
    if (i > start && depth === 0 && "+-".includes(s[i]) && !"+-*/^".includes(s[i-1])) { terms.push(s.slice(start,i)); start=i; }
  }
  terms.push(s.slice(start));
  return terms.every(term=>polynomialKey(term,variables).length<=1);
}
function numeric(s: string) { return polynomialKey(s).reduce((sum, [power, terms]) => sum + Math.PI ** Math.floor(power / 49) * (terms as [number, string, string][]).reduce((n, [d, a, b]) => n + Number(a) / Number(b) * Math.sqrt(d), 0), 0); }
/** Split at separators only outside round/square/curly brackets. */
function split(s: string, separator: string) {
  const out: string[] = []; let depth = 0, start = 0;
  for (let i = 0; i < s.length; i++) { if ("([{".includes(s[i])) depth++; if (")]}".includes(s[i])) depth--; if (!depth && s[i] === separator) { out.push(s.slice(start, i)); start = i + 1; } if (depth < 0) fail(); }
  if (depth) fail(); out.push(s.slice(start)); return out;
}
type Bound = { key: string; value: number };
type Interval = { low: Bound; high: Bound; lc: boolean; hc: boolean };
const emptySetAnswer = /^(?:empty|none|no(?:\s+real)?\s+solutions?|∅|\{\s*\})$/i;
function bound(raw: string): Bound {
  const value = raw.trim().replace(/[−–]/g, "-").replace(/\\infty/g, "∞");
  if (/^\+?(?:inf|infinity|∞)$/i.test(value)) return { key: "+inf", value: Infinity };
  if (/^-(?:inf|infinity|∞)$/i.test(value)) return { key: "-inf", value: -Infinity };
  return { key: numberKey(value), value: numeric(value) };
}
function setIntervals(raw: string): Interval[] {
  if (raw.length > 400) fail();
  const s = raw.trim().replace(/∪/g, "U");
  if (emptySetAnswer.test(s)) return [];
  const intervals: Interval[] = [];
  for (const part of split(s, "U")) {
    const t = part.trim();
    if (t.startsWith("{") && t.endsWith("}")) {
      for (const v of split(t.slice(1, -1), ",")) { const b = bound(v); if (!Number.isFinite(b.value)) fail(); intervals.push({ low: b, high: b, lc: true, hc: true }); }
    } else if (/^[[(]/.test(t) && /[)\]]$/.test(t)) {
      const ends = split(t.slice(1, -1), ","); if (ends.length !== 2) fail(); const low = bound(ends[0]), high = bound(ends[1]), lc = t[0] === "[", hc = t.at(-1) === "]";
      if (low.value > high.value || low.value === Infinity || high.value === -Infinity || (!Number.isFinite(low.value) && lc) || (!Number.isFinite(high.value) && hc)) fail();
      if (low.key === high.key && !(lc && hc)) continue;
      intervals.push({ low, high, lc, hc });
    } else { // A comma-separated finite root set is also accepted.
      for (const v of split(t, ",")) { const b = bound(v); if (!Number.isFinite(b.value)) fail(); intervals.push({ low: b, high: b, lc: true, hc: true }); }
    }
  }
  return intervals;
}
function canonicalSet(intervals: Interval[]) {
  intervals.sort((a, b) => a.low.value - b.low.value || Number(b.lc) - Number(a.lc));
  const merged: Interval[] = [];
  for (const i of intervals) {
    const last = merged.at(-1);
    if (last && (i.low.value < last.high.value || i.low.key === last.high.key && (i.lc || last.hc))) {
      if (i.high.value > last.high.value) { last.high = i.high; last.hc = i.hc; }
      else if (i.high.key === last.high.key) last.hc ||= i.hc;
    } else merged.push({ ...i });
  }
  return JSON.stringify(merged.map(i => [i.low.key, i.high.key, i.lc, i.hc]));
}
const setKey = (raw: string) => canonicalSet(setIntervals(raw));

export class AnswerVariableError extends Error {
  constructor(message: string, readonly formatOnly = false) { super(message); }
}

function checkVariable(name: string, allowed: string[], range: boolean) {
  if (!allowed.length) allowed.push(name);
  if (allowed.some(label => normaliseAnswerLabel(label) === normaliseAnswerLabel(name))) return;
  if (range && normaliseAnswerLabel(name) === "x") {
    throw new AnswerVariableError("The range describes output values. Write your inequality using " +
      allowed.slice(0, 2).join(" or ") + ". The variable x describes the domain.");
  }
  throw new AnswerVariableError("This field asks for " + allowed.slice(0, 2).join(" or ") + ". Use that symbol in your answer.");
}

const answerVariable = /^(?:[a-z](?:\^-1)?(?:\(x\))?|lambda|theta)$/i;

function comparisonInterval(raw: string, allowed: string[], range: boolean): Interval | undefined {
  const parts = raw.split(/(<=|>=|<|>)/).map(part => part.trim());
  if ((parts.length !== 3 && parts.length !== 5) || parts.includes("")) return fail();
  const signs = parts.filter((_, i) => i % 2 === 1);
  if (signs.length === 2 && signs[0][0] !== signs[1][0]) return fail();
  if (signs[0][0] === ">") parts.reverse();

  const index = parts.findIndex((part, i) => i % 2 === 0 && answerVariable.test(normaliseAnswerLabel(part)));
  if (index < 0 || (parts.length === 5 && index !== 2)) return fail();
  const low = index === 0 ? "-inf" : parts[0];
  const high = index === parts.length - 1 ? "inf" : parts.at(-1)!;
  const lower = bound(low), upper = bound(high);
  checkVariable(parts[index].trim(), allowed, range);
  const lc = Number.isFinite(lower.value) && !!parts[index - 1]?.includes("=");
  const hc = Number.isFinite(upper.value) && !!parts[index + 1]?.includes("=");
  if (lower.value > upper.value || (lower.key === upper.key && !(lc && hc))) return undefined;
  return { low: lower, high: upper, lc, hc };
}

// Read natural lists of individual roots without changing interval syntax.
function statedValues(raw: string, allowed: string[], range: boolean) {
  const connector = /\b(?:or|and)\b/gi;
  const signPattern = /±|\+\/-|\\pm/;
  if (!raw.includes("=") && !connector.test(raw) && !signPattern.test(raw)) return raw;
  let list = raw.trim();
  if (list.startsWith("{") && list.endsWith("}")) list = list.slice(1, -1);
  let variable: string | undefined;
  const values = split(list.replace(connector, ","), ",").flatMap(part => {
    const assignment = /^\s*([^=]+?)\s*=\s*/.exec(part);
    const label = assignment ? normaliseAnswerLabel(assignment[1]) : undefined;
    if (label && !answerVariable.test(label)) return fail();
    if (label && variable && label !== variable) fail();
    if (label) {
      checkVariable(label, allowed, range);
      variable = label;
    }
    const value = part.slice(assignment?.[0].length ?? 0);
    const sign = signPattern.exec(value)?.[0];
    return sign ? [value.replace(sign, "+"), value.replace(sign, "-")] : [value];
  });
  return "{" + values.join(",") + "}";
}

function intersection(a: Interval, b: Interval): Interval | undefined {
  const low = a.low.value >= b.low.value ? a.low : b.low;
  const high = a.high.value <= b.high.value ? a.high : b.high;
  const lc = (a.low.key !== low.key || a.lc) && (b.low.key !== low.key || b.lc);
  const hc = (a.high.key !== high.key || a.hc) && (b.high.key !== high.key || b.hc);
  if (low.value > high.value || (low.key === high.key && !(lc && hc))) return undefined;
  return { low, high, lc, hc };
}

function absoluteValueIntervals(clause: string, allowed: string[], range: boolean): Interval[] {
  const parts = clause.trim().split(/(<=|>=|<|>|=)/).map(part => part.trim());
  if (parts.length !== 3) return fail();
  const variable = /^\|(.+)\|$/;
  let label = variable.exec(parts[0])?.[1];
  let sign = parts[1], endpoint = parts[2];
  if (!label) {
    label = variable.exec(parts[2])?.[1];
    sign = sign.replace(/[<>]/, symbol => symbol === "<" ? ">" : "<");
    endpoint = parts[0];
  }
  if (!label || !answerVariable.test(normaliseAnswerLabel(label))) return fail();
  checkVariable(label.trim(), allowed, range);
  const radius = bound(endpoint);
  if (!Number.isFinite(radius.value)) return fail();
  if (radius.value < 0) return sign.startsWith(">") ? setIntervals("(-inf,inf)") : [];
  const negative = bound("-(" + endpoint + ")");
  if (sign === "=") return [negative, radius].map(b => ({ low: b, high: b, lc: true, hc: true }));
  const closed = sign.includes("=");
  if (sign.startsWith("<")) {
    return radius.value === 0 && !closed ? [] : [{ low: negative, high: radius, lc: closed, hc: closed }];
  }
  return [
    { low: bound("-inf"), high: negative, lc: false, hc: closed },
    { low: radius, high: bound("inf"), lc: closed, hc: false },
  ];
}

const hasSetCondition = /[<>]|!=|[∈|]/;

function comparisonSet(clause: string, allowed: string[], range: boolean): Interval[] {
  if (clause.includes("∈")) {
    const [variable, set, ...extra] = clause.split("∈").map(part => part.trim());
    if (extra.length || !set || !answerVariable.test(normaliseAnswerLabel(variable))) return fail();
    checkVariable(variable, allowed, range);
    return /^(?:r|ℝ)$/i.test(set) ? setIntervals("(-inf,inf)") : setIntervals(set);
  }
  if (clause.includes("|")) return absoluteValueIntervals(clause, allowed, range);
  if (!hasSetCondition.test(clause)) return setIntervals(statedValues(clause, allowed, range));
  if (!clause.includes("!=")) {
    const ordered = comparisonInterval(clause, allowed, range);
    return ordered ? [ordered] : [];
  }
  const sides = clause.split("!=").map(side => side.trim());
  const variable = sides.findIndex(side => answerVariable.test(normaliseAnswerLabel(side)));
  if (sides.length !== 2 || variable < 0) return fail();
  const excluded = bound(sides[1 - variable]);
  if (!Number.isFinite(excluded.value)) return fail();
  checkVariable(sides[variable], allowed, range);
  return [
    { low: bound("-inf"), high: excluded, lc: false, hc: false },
    { low: excluded, high: bound("inf"), lc: false, hc: false },
  ];
}

export function disjointCommaBounds(raw: string): string {
  const clauses = split(raw.replace(/≤/g, "<=").replace(/≥/g, ">="), ",");
  if (clauses.length !== 2) return raw;
  const bounds = clauses.map(clause => /^\s*([a-z])\s*(<=|>=|<|>)\s*([^<>=]+?)\s*$/.exec(clause));
  const [a, b] = bounds;
  if (!a || !b || a[1] !== b[1] || a[2][0] === b[2][0]) return raw;
  try {
    const first = comparisonInterval(a[0].trim(), [a[1]], false);
    const second = comparisonInterval(b[0].trim(), [b[1]], false);
    if (first && second && !intersection(first, second)) return clauses.join(" or ");
  } catch {
    // Keep malformed expressions on the ordinary format-feedback path.
  }
  return raw;
}

function answerSetKey(field: ExactField, raw: string, prompt?: string) {
  const outputs = rangeOutputs(field, prompt);
  const symbol = setSymbol(field);
  const allowed = outputs ?? (symbol ? [symbol] : []);
  const range = !!outputs;
  const input = raw.replace(/≤|\\leq?(?![a-z])/g, "<=").replace(/≥|\\geq?(?![a-z])/g, ">=")
    .replace(/≠|\\neq?(?![a-z])/g, "!=")
    .replace(/\\(?:left|right)(?=\|)/g, "").replace(/\\in(?![a-z])|\bin\b/gi, "∈").replace(/\\mathbb\{R\}/g, "ℝ")
    .replace(/([)\]}])\s*\bor\b\s*(?=\(|\[|\{)/gi, "$1 ∪ ");
  if (!hasSetCondition.test(input)) {
    const branches = input.split(/∪|\bU\b/);
    return canonicalSet(branches.flatMap(branch => setIntervals(statedValues(branch, allowed, range))));
  }
  const intervals: Interval[] = [];
  for (const branch of input.replace(/\bor\b/gi, "∪").split(/∪|\bU\b/)) {
    if (!hasSetCondition.test(branch)) {
      intervals.push(...setIntervals(statedValues(branch, allowed, range)));
      continue;
    }
    const constraints = branch.split(/\band\b/i).flatMap(part => split(part, ","))
      .map(clause => comparisonSet(clause, allowed, range));
    const common = constraints.reduce((remaining, next) => remaining.flatMap(interval => next.flatMap(other => {
      const overlap = intersection(interval, other);
      return overlap ? [overlap] : [];
    })));
    intervals.push(...common);
  }
  return canonicalSet(intervals);
}

function pairsKey(raw: string, dimension = 2, coordinates = false) {
  if (raw.length > 400) fail();
  if (emptySetAnswer.test(raw.trim())) return "[]";
  function tuple(entries: string[]) {
    if (entries.length !== dimension) return fail();
    if (coordinates && dimension === 2 && entries.some(part => part.includes("="))) {
      const labelled = entries.map(part => /^([xy])\s*=\s*(.+)$/.exec(part.trim()));
      const x = labelled.find(match => match?.[1] === "x"), y = labelled.find(match => match?.[1] === "y");
      if (!x || !y) return fail();
      entries = [x[2], y[2]];
    }
    const choices = entries.map(entry => entry.replace(/\+\/-|\\pm/g, "±"));
    const signs = choices.join("").match(/±/g)?.length ?? 0;
    if (!signs) return [entries.map(numberKey).join("|")];
    if (!coordinates || dimension !== 2 || signs !== 1) return fail();
    return ["+", "-"].map(sign => choices.map(entry => numberKey(entry.replace("±", sign))).join("|"));
  }
  const list = raw.trim().replace(/^\{(.*)\}$/, "$1").replace(/\)\s+and\s+(?=\()/gi, ");");
  const pairs = split(list, ";").flatMap(group => {
    const entries = split(group, ",").map(part => part.trim());
    if (coordinates && dimension === 2 && /^[xy]\s*=/.test(entries[0])) {
      const labelledPairs: string[] = [];
      for (let i = 0; i < entries.length; i += 2) labelledPairs.push(...tuple(entries.slice(i, i + 2)));
      return labelledPairs;
    }
    return entries.flatMap(entry => {
      if (!entry.startsWith("(") || !entry.endsWith(")")) return fail();
      return tuple(split(entry.slice(1, -1), ","));
    });
  });
  return JSON.stringify([...new Set(pairs)].sort());
}
/** Cartesian complex values opt in per immutable field; coordinate checks stay unchanged. */
function complexKey(raw: string) {
  if (raw.length > 400) return fail();
  const input = raw.trim().replace(/^\{([\s\S]*)\}$/, "$1").replace(/\b(?:or|and)\b/gi, ";").replace(/(?:\+\/-|\\pm)/g, "±");
  // Retain the earlier ordered (real, imaginary) input as an equivalent form.
  try { return pairsKey(input); } catch { /* A Cartesian expression is parsed below. */ }
  const values = split(input, ";").flatMap(part => split(part, ",")).flatMap(part => {
    part = part.trim().replace(/^[a-z](?:_?\d+)?\s*=\s*/i, "");
    if ((part.match(/±/g)?.length ?? 0) > 1) return fail();
    return part.includes("±") ? [part.replace("±", "+"), part.replace("±", "-")] : [part];
  });
  const valuesKey = values.map(value => {
    const components: Poly[] = [new Map(), new Map()];
    for (const [degree, coefficient] of poly(value, ["i"])) {
      const power = degree % 7, axis = power % 2, sign = power % 4 >= 2 ? -BigInt(1) : BigInt(1);
      components[axis] = padd(components[axis], new Map([[degree - power, coefficient]]), sign);
    }
    return components.map(p => JSON.stringify([...p].sort(([a],[b]) => a-b).map(([degree, terms]) => [degree, [...terms].sort(([a],[b]) => a-b).map(([d,[n,q]]) => [d,n.toString(),q.toString()])]))).join("|");
  });
  return JSON.stringify([...new Set(valuesKey)].sort());
}

function poly(raw: string, variables: string[] = []): Poly { return new Map(polynomialKey(raw, variables).map(([power,terms])=>[power,new Map(terms.map(([d,n,q])=>[d,rat(BigInt(n),BigInt(q))]))])); }
function same(a: Poly,b: Poly) { return padd(a,b,-BigInt(1)).size === 0; }
function proportional(a: Poly,b: Poly) {
  if (!a.size || !b.size) return false;
  const power = [...b.keys()].sort((a,b)=>a-b)[0], left = a.get(power);
  return !!left && same(a,pmul(b,constant(mul(left,inv(b.get(power)!)))));
}
function equation(raw:string,variables:string[]) { const sides=raw.split("="); if(sides.length>2)fail();return padd(poly(sides[0],variables),poly(sides[1]??"0",variables),-BigInt(1)); }
export type ExactField = { answer_requirement?: import("./answer-requirement").AnswerRequirement; mechanics?:MechanicsAnswer; igcse_format?:IgcseAnswerFormat; key: string; label: string; type: string; expected: string | string[]; variables?: string[]; options?: Record<string, string>; dimension?: number; complex?: true; pgf?:true; factor_variable?: string; form?: "expanded" | "monic" | AlgebraicAnswerForm | LineAnswerForm; absolute_tolerance?:number; graph_estimate?:true; significant_figures?:3; minimum?:number; maximum?:number; rows?:number; columns?:number; vectorMode?:"direction"|"unit"; geometry?:"line"|"plane"; left_zero?:string; independentColumns?:true; constant?: ExactConstant };

/** A study exercise can name one exact inverse-trig constant to compare symbolically. */
export type InverseAngle = { fn: "asin" | "acos" | "atan"; argument: string };

export function checkExactInverseAngle(field: ExactField, input: string, angle: InverseAngle) {
  if (typeof field.expected !== "string") return fail();
  const expectedArgument = poly(angle.argument);
  function expression(raw: string) {
    const text = normalize(raw.replace(/\\!/g, "")
      .replace(/\\?arc(sin|cos|tan)/g, "a$1")
      .replace(/\\?(sin|cos|tan)\s*(?:\^\{?-1\}?|⁻¹)/g, "a$1"));
    if (text.includes("z")) return fail();
    const calls = /a(sin|cos|tan)\(/g;
    let result = "", from = 0;
    for (let match = calls.exec(text); match; match = calls.exec(text)) {
      let end = calls.lastIndex, depth = 1;
      for (; end < text.length && depth > 0; end++) {
        if (text[end] === "(") depth++;
        if (text[end] === ")") depth--;
      }
      if (depth) return fail();
      const argument = text.slice(calls.lastIndex, end - 1);
      const value = poly(argument);
      const sameFunction = match[0] === angle.fn + "(";
      let constant: string;
      if (sameFunction && same(value, expectedArgument)) constant = "z";
      else if (sameFunction && angle.fn !== "acos" && !padd(value, expectedArgument).size) constant = "(-z)";
      else if (!sameFunction && match[1] !== "tan" && angle.fn !== "atan"
          && numeric(argument) >= 0 && numeric(angle.argument) >= 0
          && same(padd(pmul(value, value), pmul(expectedArgument, expectedArgument)), poly("1"))) constant = "z";
      else return undefined;
      result += text.slice(from, match.index) + constant;
      from = end;
      calls.lastIndex = end;
    }
    return result + text.slice(from);
  }
  if (field.type === "set") {
    function angleSet(raw: string) {
      if (raw.length > 400) return fail();
      const values = statedValues(raw.replace(/\\(?:left|right)/g, "").replace(/\\([{}])/g, "$1"),
        field.variables ?? [], false).trim();
      const set = values.startsWith("{") && values.endsWith("}") ? values.slice(1, -1) : values;
      const keys = new Set<string>();
      for (const value of split(set, ",")) {
        const angleExpression = expression(value);
        if (angleExpression === undefined) return undefined;
        keys.add(JSON.stringify(polynomialKey(angleExpression, ["z"])));
      }
      return JSON.stringify([...keys].sort());
    }
    const actual = angleSet(input);
    return actual !== undefined && actual === angleSet(field.expected);
  }
  const answer = expression(scalarAnswerValue(field, input));
  const expected = expression(field.expected);
  return answer !== undefined && expected !== undefined
    && checkExact({ ...field, expected, variables: ["z"] }, answer);
}
// Feedback for a labelled scalar uses the same mathematical expression as grading.
export function scalarAnswerValue(field: ExactField, input: string): string {
  if (!["number", "approximate", "polynomial"].includes(field.type)) return input;
  const assignment = /^\s*([^=]+?)\s*=\s*/.exec(input);
  if (!assignment) return input;
  const labels = scalarLabels(field);
  if (!labels.length) return fail();
  if (!labels.some(label => normaliseAnswerLabel(label) === normaliseAnswerLabel(assignment[1]))) {
    throw new AnswerVariableError("Enter the value on its own or label it " + labels[0] + ".", true);
  }
  return input.slice(assignment[0].length);
}

export function isRoundedNumberAnswer(field: ExactField, input: string, includeInteger = false) {
  if (field.type !== "number" || typeof field.expected !== "string" || field.constant || field.igcse_format) return false;
  const entered = normalize(scalarAnswerValue(field, input));
  const decimals = /^[+-]?\d*\.(\d+)$/.exec(entered)?.[1].length
    ?? (includeInteger && /^[+-]?\d+$/.test(entered) ? 0 : undefined);
  if (decimals === undefined) return false;
  const exact = numeric(field.expected), decimal = Number(entered);
  return Math.abs(exact - decimal) <= 0.5 * 10 ** -decimals + Math.abs(exact) * Number.EPSILON;
}

function roundableScalar(field: ExactField, allowInteger: boolean) {
  if (field.type !== "number" || typeof field.expected !== "string" || field.variables?.length || field.constant || field.igcse_format) return undefined;
  const value = numeric(field.expected);
  return Number.isFinite(value) && (!Number.isInteger(value) || allowInteger && Math.abs(value) >= 1000) ? value : undefined;
}

export function canRoundScalar(field: ExactField, allowInteger = false) {
  return roundableScalar(field, allowInteger) !== undefined;
}

/** In self-study, accept the correctly rounded measurement or its exact value. */
export function checkRoundedDecimalPlaces(field: ExactField, input: string, places: 0 | 1 | 2, prompt?: string) {
  if (checkExact(field, input, prompt)) return true;
  const target = roundableScalar(field, false);
  if (target === undefined) return false;
  const entered = normalize(scalarAnswerValue(field, input));
  const decimal = /^[+-]?(?:\d+(?:\.(\d*))?|\.(\d+))$/.exec(entered);
  if (!decimal) return false;
  const writtenPlaces = (decimal[1] ?? decimal[2] ?? "").length;
  if (writtenPlaces > 12) return false;
  const place = Math.max(places, writtenPlaces);
  const scale = 10 ** place;
  const scaled = Math.abs(target) * scale;
  const rounded = Math.sign(target) * Math.floor(scaled + 0.5 + scaled * Number.EPSILON) / scale;
  return Number(entered) === rounded;
}

/** An optional self-study policy. Assigned exact keys continue to use checkExact. */
export function checkThreeSignificantFigures(field: ExactField, input: string, prompt?: string, allowInteger = false) {
  const target = roundableScalar(field, allowInteger);
  if (target === undefined) return checkExact(field, input, prompt);
  const entered = normalize(scalarAnswerValue(field, input));
  const decimal = /^[+-]?(\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d{1,3})?$/i.exec(entered);
  if (!decimal) return checkExact(field, input, prompt);
  const value = Number(entered);
  if (!Number.isFinite(value)) return false;
  if (value === target || !/[eE]/.test(entered) && checkExact(field, input, prompt)) return true;

  return correctlyRoundedSignificantValue(target, entered);
}

/** Compare a decimal with the requested 3 s.f. value or a more precise rounding. */
function correctlyRoundedSignificantValue(target: number, entered: string) {
  const decimal = /^[+-]?(\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d{1,3})?$/i.exec(entered);
  if (!decimal || !Number.isFinite(Number(entered))) return false;
  const value = Number(entered);
  if (target === 0) return value === 0;
  const magnitude = Math.abs(target), sign = Math.sign(target);
  const exponent = Math.floor(Math.log10(magnitude));
  function rounded(figures: number) {
    const place = exponent - (figures - 1);
    const scaled = magnitude / 10 ** place;
    // Account for binary representation at a decimal half-way value.
    const coefficient = Math.floor(scaled + 0.5 + scaled * Number.EPSILON);
    return Number(`${sign * coefficient}e${place}`);
  }
  const figures = decimal[1].replace(".", "").replace(/^0+/, "").length;
  return value === rounded(3) || figures > 3 && figures <= 15 && value === rounded(figures);
}

function removeOuterBrackets(expression: string) {
  while (expression.startsWith("(") && expression.endsWith(")")) {
    let depth = 0, end = 0;
    do {
      if (expression[end] === "(") depth++;
      if (expression[end] === ")") depth--;
      end++;
    } while (depth && end < expression.length);
    if (end !== expression.length || depth) break;
    expression = expression.slice(1, -1);
  }
  return expression;
}

function ratioParts(input: string) {
  const legacy = split(input, ";");
  if (legacy.length === 2) return legacy;
  const parts = split(removeOuterBrackets(normalize(input)), "/");
  if (legacy.length !== 1 || parts.length !== 2) return fail();
  // An ungrouped sum is not the numerator of a single quotient.
  const numerator = parts[0].replace(/^[+-]/, "");
  const denominator = parts[1].replace(/^[+-]/, "");
  const grouped = removeOuterBrackets(denominator) !== denominator;
  if (split(numerator, "+").length !== 1 || split(numerator, "-").length !== 1 ||
      (!grouped && !/^(?:[a-z]|pi|\d+(?:\.\d+)?)(?:\^[1-6])?$/.test(denominator))) return fail();
  return parts;
}

export type ExactConstant = {kind:"pi"}|{kind:"log"}|{kind:"exp";argument:string};

/** Exact constants are opt-in in the immutable question descriptor. */
function sameExactConstant(actual:string,expected:string,descriptor:ExactConstant):boolean {
 type CP=Map<number,Scalar>;type RF={n:CP;d:CP};
 const one=()=>new Map<number,Scalar>([[0,scalar(BigInt(1))]]);
 const cp=(s:Scalar):CP=>s.size?new Map([[0,s]]):new Map();
 function plus(a:CP,b:CP,sign=BigInt(1)):CP {const c=new Map(a);for(const[k,v]of b){const w=add(c.get(k)??new Map(),v,sign);if(w.size)c.set(k,w);else c.delete(k);}if(c.size>25)fail();return c;}
 function times(a:CP,b:CP):CP {let c:CP=new Map();for(const[i,u]of a)for(const[j,v]of b){if(i+j>24)fail();c=plus(c,new Map([[i+j,mul(u,v)]]));}return c;}
 function combine(a:RF,b:RF,op:string):RF {
  if(op==="/"){if(!b.n.size)fail();return{n:times(a.n,b.d),d:times(a.d,b.n)};}
  if(op==="*")return{n:times(a.n,b.n),d:times(a.d,b.d)};
  return{n:plus(times(a.n,b.d),times(b.n,a.d),op==="-"?-BigInt(1):BigInt(1)),d:times(a.d,b.d)};
 }
 function power(a:RF,n:number):RF {if(!Number.isInteger(n)||Math.abs(n)>12)fail();if(n<0){if(!a.n.size)fail();a={n:a.d,d:a.n};}let v:RF={n:one(),d:one()};for(let i=0;i<Math.abs(n);i++)v=combine(v,a,"*");return v;}
 function fractionOf(n:ConstantAst):Rat {const v=pscalar(poly(constantAstText(n)));if([...v.keys()].some(k=>k!==1))return fail();return v.get(1)??[BigInt(0),BigInt(1)];}
 function rational(n:Rat):number {const v=Number(n[0])/Number(n[1]);if(!Number.isFinite(v))fail();return v;}
 function exponentialArgument(n:ConstantAst):ConstantAst|undefined {
  if(n.kind==="name"&&n.value==="e")return{kind:"number",value:"1"};
  if(n.kind==="call"&&n.name==="exp")return n.argument;
  if(n.kind==="binary"&&n.op==="^"){const a=exponentialArgument(n.left);if(a)return{kind:"binary",op:"*",left:a,right:n.right};}
  if(n.kind==="call"&&n.name==="sqrt"){const a=exponentialArgument(n.argument);if(a)return{kind:"binary",op:"/",left:a,right:{kind:"number",value:"2"}};}
 }
 let operations=0;
 function rf(n:ConstantAst):RF {
  if(++operations>500)fail();
  const a=exponentialArgument(n);
  if(a){if(descriptor.kind!=="exp")return fail();const value=poly(constantAstText(a)),unit=poly(descriptor.argument);if(!unit.size||numeric(descriptor.argument)<=0)fail();let multiple:Scalar|undefined;
   if(!value.size)multiple=scalar(BigInt(0));else{const degree=unit.keys().next().value!;multiple=mul(value.get(degree)??new Map(),inv(unit.get(degree)!));if(!same(value,pmul(unit,constant(multiple))))fail();}
   if([...multiple.keys()].some(k=>k!==1))fail();const r=multiple.get(1)??[BigInt(0),BigInt(1)];if(r[1]!==BigInt(1)||r[0]<-BigInt(12)||r[0]>BigInt(12))fail();return power({n:new Map([[1,scalar(BigInt(1))]]),d:one()},Number(r[0]));
  }
  if(n.kind==="name"){if(n.value!=="pi"||descriptor.kind!=="pi")return fail();return{n:new Map([[1,scalar(BigInt(1))]]),d:one()};}
  if(n.kind==="negative")return combine({n:cp(scalar(-BigInt(1))),d:one()},rf(n.value),"*");
  if(n.kind==="binary"){
   if(n.op==="^")return power(rf(n.left),rational(fractionOf(n.right)));
   return combine(rf(n.left),rf(n.right),n.op);
  }
  if(n.kind==="call"&&n.name!=="sqrt")return fail();
  return{n:cp(pscalar(poly(constantAstText(n)))),d:one()};
 }
 type Logs=Map<string,Rat>;
 function lplus(a:Logs,b:Logs,sign=BigInt(1)):Logs{const c=new Map(a);for(const[k,v]of b){const t=radd(c.get(k)??[BigInt(0),BigInt(1)],[sign*v[0],v[1]]);if(t[0])c.set(k,t);else c.delete(k);}if(c.size>30)fail();return c;}
 function scale(a:Logs,v:Rat):Logs{return new Map([...a].map(([k,t])=>[k,rmul(t,v)]).filter(([,t])=>(t as Rat)[0]) as [string,Rat][]);}
 function scalarLog(a:Logs):Rat{if([...a.keys()].some(k=>k!=="constant"))return fail();return a.get("constant")??[BigInt(0),BigInt(1)];}
 function rationalLogs([a,b]:Rat):Logs {
  if(a<=BigInt(0)||a>BigInt(1000000)||b>BigInt(1000000))fail();
  const out:Logs=new Map();
  function factor(value:bigint,sign:bigint){
   for(let p=BigInt(2);p*p<=value;p++){let count=BigInt(0);while(value%p===BigInt(0)){value/=p;count++;}if(count)out.set("ln:"+p,[count*sign,BigInt(1)]);}
   if(value>BigInt(1))out.set("ln:"+value,[sign,BigInt(1)]);
  }
  // Combine numerator and denominator prime factors before returning.
  factor(a,BigInt(1));const numerator=new Map(out);out.clear();factor(b,BigInt(1));
  return lplus(numerator,out,-BigInt(1));
 }
 function logArg(n:ConstantAst):Logs {
  const raw=constantAstText(n),polynomial=poly(raw);if(numeric(raw)<=0)fail();
  if([...polynomial.keys()].some(k=>k!==0))return new Map([["ln:"+JSON.stringify(polynomialKey(raw)),[BigInt(1),BigInt(1)]]]);
  const value=pscalar(polynomial);
  // Exact extraction of a single positive radical: log(r sqrt(d)).
  if(value.size===1){
   const [d,r]=[...value][0];
   return lplus(rationalLogs(r),scale(rationalLogs([BigInt(d),BigInt(1)]),[BigInt(1),BigInt(2)]));
  }
  // Algebraic conjugates often represent reciprocal positive arguments.
  // Use exact scalar inversion, never approximate numerical equivalence.
  const key=(v:Scalar)=>JSON.stringify([...v].sort(([a],[b])=>a-b).map(([d,[a,b]])=>[d,String(a),String(b)]));
  const direct=key(value),reciprocal=key(inv(value));
  return new Map([["ln:"+(direct<reciprocal?direct:reciprocal),[direct<reciprocal?BigInt(1):-BigInt(1),BigInt(1)]]]);
 }
 function logs(n:ConstantAst):Logs {
  if(++operations>500)fail();
  if(n.kind==="negative")return scale(logs(n.value),[-BigInt(1),BigInt(1)]);
  if(n.kind==="call"&&n.name==="ln")return logArg(n.argument);
  if(n.kind==="binary"){
   if(n.op==="+"||n.op==="-")return lplus(logs(n.left),logs(n.right),n.op==="-"?-BigInt(1):BigInt(1));
   if(n.op==="/"){const [a,b]=scalarLog(logs(n.right));return scale(logs(n.left),rat(b,a));}
   if(n.op==="*"){const a=logs(n.left),b=logs(n.right);return [...a.keys()].every(k=>k==="constant")?scale(b,scalarLog(a)):scale(a,scalarLog(b));}
  }
  const r=fractionOf(n);return r[0]?new Map([["constant",r]]):new Map();
 }

 // Exact rational expressions in logarithms are needed for reciprocal variances
 // and ratios of quantiles. Use prime-normalised log atoms, never float equality.
 // Older linear-log fields retain their original accepted grammar.
 type LP=Map<string,Rat>;type LR={n:LP;d:LP};
 const lOne=():LP=>new Map([["[]",[BigInt(1),BigInt(1)]]]);
 function lpAdd(a:LP,b:LP,sign=BigInt(1)):LP {
  const c=new Map(a);for(const[k,v]of b){const q=radd(c.get(k)??[BigInt(0),BigInt(1)],[sign*v[0],v[1]]);if(q[0])c.set(k,q);else c.delete(k);}if(c.size>25)fail();return c;
 }
 function lpTimes(a:LP,b:LP):LP {
  let c:LP=new Map();
  for(const[k,u]of a)for(const[j,v]of b){
   const atoms:string[]=[...JSON.parse(k),...JSON.parse(j)];if(atoms.length>12||new Set(atoms).size>6)fail();
   c=lpAdd(c,new Map([[JSON.stringify(atoms.sort()),rmul(u,v)]]));
  }return c;
 }
 function lrCombine(a:LR,b:LR,op:string):LR {
  if(op==="/"){if(!b.n.size)fail();return{n:lpTimes(a.n,b.d),d:lpTimes(a.d,b.n)};}
  if(op==="*")return{n:lpTimes(a.n,b.n),d:lpTimes(a.d,b.d)};
  return{n:lpAdd(lpTimes(a.n,b.d),lpTimes(b.n,a.d),op==="-"?-BigInt(1):BigInt(1)),d:lpTimes(a.d,b.d)};
 }
 function lr(n:ConstantAst):LR {
  if(++operations>500)fail();
  if(n.kind==="negative")return lrCombine({n:new Map([["[]",[-BigInt(1),BigInt(1)]]]),d:lOne()},lr(n.value),"*");
  if(n.kind==="call"&&n.name==="ln"){
   const terms=logArg(n.argument);return{n:new Map([...terms].map(([key,r])=>[JSON.stringify(key==="constant"?[]:[key]),r])),d:lOne()};
  }
  if(n.kind==="binary"){
   if(n.op!=="^")return lrCombine(lr(n.left),lr(n.right),n.op);
   const power=rational(fractionOf(n.right));if(!Number.isInteger(power)||Math.abs(power)>6)fail();
   let base=lr(n.left);if(power<0){if(!base.n.size)fail();base={n:base.d,d:base.n};}
   let out:LR={n:lOne(),d:lOne()};for(let i=0;i<Math.abs(power);i++)out=lrCombine(out,base,"*");return out;
  }
  const q=fractionOf(n);return{n:q[0]?new Map([["[]",q]]):new Map(),d:lOne()};
 }
 const a=constantAst(actual),b=constantAst(expected);
 if(descriptor.kind==="log"){
  let expectedLinear:Logs|undefined;try{expectedLinear=logs(b);}catch{/* The immutable key may require products or ratios. */}
  if(expectedLinear)return !lplus(logs(a),expectedLinear,-BigInt(1)).size;
  const u=lr(a),v=lr(b);return !lpAdd(lpTimes(u.n,v.d),lpTimes(v.n,u.d),-BigInt(1)).size;
 }
 const u=rf(a),v=rf(b);return !plus(times(u.n,v.d),times(v.n,u.d),-BigInt(1)).size;
}

export function checkExact(field: ExactField, input: string, prompt?: string): boolean {
  if (typeof input !== "string" || !input.trim() || input.length > 400) fail();
  if(field.mechanics)return checkMechanicsAnswer(field.mechanics,input);
  if(field.igcse_format){
    if(field.type!=="number"||typeof field.expected!=="string")return fail();
    const format = field.igcse_format;
    const equivalent = format.kind==="index-monomial" ? (a: string,b: string)=>
      sameIndexMonomial(format.subject==="y" ? a.replace(/^y\s*=\s*/,"") : a,b,format.variables)
      : format.kind==="sequence-exponential" ? sameExponentialSequence
      : format.kind==="simplified-surd" ? sameSimplifiedSurd
      : format.kind==="transformation-basis" ? (a: string,b: string)=>same(poly(a,["a","b"]),poly(b,["a","b"]))
      : format.kind==="mensuration-value" && format.notation==="pi" ? (a: string,b: string)=>sameExactConstant(a,b,{kind:"pi"})
      : (a: string,b: string)=>same(poly(a),poly(b));
    return checkIgcseFormat(format,input,field.expected,equivalent);
  }
  input = scalarAnswerValue(field, input);
  if (isAlgebraicAnswerForm(field.form)) {
    if (field.type!=="polynomial" || typeof field.expected!=="string" || !field.variables?.length) return fail();
    return matchesAlgebraicForm(input,field.expected,field.variables,field.form);
  }
  if(field.significant_figures!==undefined&&(field.type!=="approximate"||field.significant_figures!==3))fail();
  if(field.graph_estimate&&(field.type!=="approximate"||field.significant_figures!==undefined))fail();
  if(field.pgf&&(field.type!=="expression"||field.variables?.length!==1||field.constant||field.form))return fail();
  if(field.constant){if(field.type!=="number"||typeof field.expected!=="string"||field.variables?.length||field.form)return fail();return sameExactConstant(input,field.expected,field.constant);}
  // Opt-in descriptor is saved in the assigned immutable version. Existing
  // exact fields never acquire a tolerance through a later content package.
  if(field.type==="approximate"){
    const target=typeof field.expected==="string"&&field.expected.trim()!==""?Number(field.expected):NaN,tolerance=field.absolute_tolerance;
    if(typeof tolerance!=="number")return fail();
    if(!Number.isFinite(target)||!Number.isFinite(tolerance)||tolerance<=0||tolerance>(field.graph_estimate?2:1)||field.variables?.length||field.form)fail();
    for(const value of [field.minimum,field.maximum])if(value!==undefined&&!Number.isFinite(value))fail();
    if(field.minimum!==undefined&&target<field.minimum||field.maximum!==undefined&&target>field.maximum||field.minimum!==undefined&&field.maximum!==undefined&&field.minimum>field.maximum)fail();
    const raw=input.trim().replace(/[−–]/g,"-");
    let actual:number;
    if(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d{1,3})?$/.test(raw))actual=Number(raw);
    else {try{actual=numeric(raw);}catch{actual=approximateConstantValue(raw);}}
    if(!Number.isFinite(actual)||field.minimum!==undefined&&actual<field.minimum||field.maximum!==undefined&&actual>field.maximum)return false;
    return Math.abs(actual-target)<=tolerance+8*Number.EPSILON*Math.max(1,Math.abs(actual),Math.abs(target))
      || field.significant_figures===3 && correctlyRoundedSignificantValue(target,raw);
  }
  if (field.type === "matrix") {
    if(typeof field.expected!=="string"||!field.rows||!field.columns||(field.variables?.length??0)>1)return fail();
    const cells=matrixCells(input,field.rows,field.columns),expected=matrixCells(field.expected,field.rows,field.columns);
    if (field.independentColumns) {
      if (field.rows !== 2 || field.columns !== 2 || field.variables?.length) return fail();
      const [[a,b],[c,d]] = cells.map(row => row.map(value => poly(value)));
      return padd(pmul(a,d),pmul(b,c),-BigInt(1)).size !== 0;
    }
    if(field.geometry) {
      if(field.rows!==3||field.columns!==(field.geometry==="line"?2:3)||field.variables?.length)return fail();
      const actual=cells.map(row=>row.map(v=>poly(v))),reference=expected.map(row=>row.map(v=>poly(v)));
      const col=(m:Poly[][],j:number)=>m.map(row=>row[j]);
      const dot=(u:Poly[],v:Poly[])=>u.reduce((sum,value,i)=>padd(sum,pmul(value,v[i])),new Map<number,Scalar>());
      const cross=(u:Poly[],v:Poly[])=>[0,1,2].map(i=>padd(pmul(u[(i+1)%3],v[(i+2)%3]),pmul(u[(i+2)%3],v[(i+1)%3]),-BigInt(1)));
      const zero=(u:Poly[])=>u.every(v=>!v.size);
      const delta=col(actual,0).map((v,i)=>padd(v,reference[i][0],-BigInt(1)));
      if(field.geometry==="line") {
        const direction=col(reference,1),given=col(actual,1);
        return !zero(direction)&&!zero(given)&&zero(cross(direction,given))&&zero(cross(delta,direction));
      }
      const normal=cross(col(reference,1),col(reference,2)),b=col(actual,1),c=col(actual,2);
      return !zero(normal)&&!zero(cross(b,c))&&!dot(normal,delta).size&&!dot(normal,b).size&&!dot(normal,c).size;
    }
    if(field.vectorMode) {
      if(![2,3].includes(field.rows)||field.columns!==1||field.variables?.length)return fail();
      const actual=cells.map(row=>poly(row[0])),reference=expected.map(row=>poly(row[0]));
      if(!actual.some(v=>v.size)||!reference.some(v=>v.size))return false;
      if(!actual.every((value,i)=>reference.every((ref,j)=>same(pmul(value,ref),pmul(actual[j],reference[i])))))return false;
      return field.vectorMode!=="unit"||same(actual.reduce((sum,v)=>padd(sum,pmul(v,v)),new Map()),constant(scalar(BigInt(1))));
    }
    if(field.left_zero!==undefined) {
      if(field.variables?.length||field.rows!==2||field.columns!==2)return fail();
      const left=matrixCells(field.left_zero,2,2).map(row=>row.map(v=>poly(v)));
      const right=cells.map(row=>row.map(v=>poly(v)));
      if(right.every(row=>row.every(v=>!v.size)))return false;
      return left.every(row=>right[0].every((_v,col)=>!padd(pmul(row[0],right[0][col]),pmul(row[1],right[1][col])).size));
    }
    return cells.every((row,i)=>row.every((value,j)=>field.variables?.length
      ? sameRationalFunction(value,expected[i][j],field.variables[0])
      : same(poly(value),poly(expected[i][j]))));
  }
  if (field.type === "expression") {
    if(field.pgf){if(typeof field.expected!=="string")return fail();return samePgfExpression(input,field.expected,field.variables![0]);}
    if (typeof field.expected !== "string" || field.variables?.length !== 1) return fail();
    const labels: Record<string,string[]> = { sn:["Sn","S_n","S_{n}","S(n)"], rn:["Rn","R_n","R_{n}","R(n)"], ur:["ur","u_r","u_{r}","u(r)"] };
    const assignment = /^\s*([^=]+?)\s*=\s*/.exec(input);
    if (assignment) {
      if (!(labels[field.key] ?? []).some(label=>normaliseAnswerLabel(label)===normaliseAnswerLabel(assignment[1])))
        throw new AnswerVariableError("Enter the expression on its own or use the result label shown in the question.", true);
      input=input.slice(assignment[0].length);
    }
    return sameRationalFunction(input,field.expected,field.variables[0]);
  }
  if (field.type === "choice") { if (!Object.hasOwn(field.options ?? {}, input)) fail(); return input === field.expected; }
  if (field.type === "ratio") {
    const parts = ratioParts(input);
    const expected = Array.isArray(field.expected) ? field.expected : ratioParts(field.expected);
    if (expected.length !== 2) fail();
    const [a, b] = parts.map(part => poly(part, field.variables));
    const [c, d] = expected.map(part => poly(part, field.variables));
    // Same denominator domain: do not cancel away an excluded parameter value.
    return proportional(b,d) && same(pmul(a,d),pmul(c,b));
  }
  if (typeof field.expected !== "string") fail();
  const expected=field.expected as string;
  if (field.type === "integers") {
    let s=input.trim(); if (emptySetAnswer.test(s)) return setKey(s)===setKey(expected);
    if(s.startsWith("{")&&s.endsWith("}"))s=s.slice(1,-1);
    for(const value of split(s,",")){const p=polynomialKey(value);if(p.length && (p.length!==1 || p[0][0]!==0 || p[0][1].length!==1 || p[0][1][0][0]!==1 || p[0][1][0][2]!=="1"))return false;}
    return setKey(input)===setKey(expected);
  }
  if (field.type === "set") {
    const values = /\bdegrees\b/i.test(field.label)
      ? input.replace(/(?:°|\^\{?\\circ\}?)(?=\s*(?:[,;}]|$|\b(?:or|and)\b))/g, "")
      : input;
    return answerSetKey(field, values, prompt) === answerSetKey(field, expected, prompt);
  }
  if (field.type === "pairs") {
    if (field.complex) {
      if (field.dimension !== 2 || field.variables?.length || field.form) return fail();
      return complexKey(input) === complexKey(expected);
    }
    return pairsKey(input, field.dimension, isCoordinateField(field)) === pairsKey(expected, field.dimension);
  }
  if (field.type === "equation") {
    const variables = field.variables ?? [];
    if (!proportional(equation(input, variables), equation(expected, variables))) return false;
    if (isLineAnswerForm(field.form)) return variables.join(",") === "x,y" && matchesLineForm(input, field.form);
    if (field.form !== "monic") return true;
    if (variables.length !== 1) return fail();
    const sides = input.split("="), left = poly(sides[0], variables), right = poly(sides[1] ?? "0", variables);
    // Either P(y)=0 or 0=P(y) is a monic equation when P has leading
    // coefficient 1. With terms on both sides use the left-minus-right form.
    const value = !left.size ? right : !right.size ? left : padd(left, right, -BigInt(1));
    const leading = value.get(Math.max(...value.keys()));
    return !!leading && same(constant(leading), constant(scalar(BigInt(1))));
  }
  if (field.type === "factors") {
    const parts=split(input,";"), vars=field.variables??[], index=vars.indexOf(field.factor_variable??vars[0]);
    if(parts.length!==2 || index<0)fail();
    const factors=parts.map(p=>poly(p,vars));
    if(factors.some(p=>Math.max(...[...p.keys()].map(k=>Math.floor(k/(7**(index<2?index:index+1)))%7))!==1))return false;
    return same(pmul(factors[0],factors[1]),poly(expected,vars));
  }
  if (field.type === "polynomial" || field.type === "number") {
    const equivalent = JSON.stringify(polynomialKey(input, field.variables)) === JSON.stringify(polynomialKey(expected, field.variables));
    // Opt in through the immutable assigned descriptor. Older descriptors retain
    // their original equivalence rules; new expansion tasks require the form.
    return equivalent && (field.form !== "expanded" || isExpandedPolynomial(input, field.variables ?? []));
  }
  return fail();
}

/** A correct set of roots is distinct from the requested monic form. */
export function monicEquationFeedback(field: ExactField, input: string) {
  return field.form === "monic" && checkExact({ ...field, form: undefined }, input) && !checkExact(field, input)
    ? "This equation has the correct roots. Divide by the leading coefficient to make it monic (coefficient 1)."
    : undefined;
}

export function lineEquationFeedback(field: ExactField, input: string) {
  if (!isLineAnswerForm(field.form) || !checkExact({ ...field, form: undefined }, input)) return;
  if (field.form === "line-general") return "This equation gives the correct line. Write it as ax + by = c using integers with no common factor and with a positive.";
  if (field.form === "line-vertical") return "This equation gives the correct line. Simplify it to x = k.";
  return "This equation gives the correct line. Simplify it to y = mx + c.";
}
