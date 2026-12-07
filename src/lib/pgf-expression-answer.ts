/** Bounded exact algebra for PGFs: rational functions and exponentials of
 * finite Laurent polynomials. No numerical sampling or source-code evaluation. */
type Q = [bigint, bigint];
type L = Map<number, Q>;
type Monomial = { degree: number; exponent: L; coefficient: Q };
type P = Map<string, Monomial>;
type R = { n: P; d: P };
type Ast = { kind: "number"; value: string } | { kind: "variable" } | { kind: "e" }
  | { kind: "negative"; value: Ast } | { kind: "exp"; value: Ast }
  | { kind: "binary"; op: string; left: Ast; right: Ast };
const invalid = (): never => { throw Error("Use the named variable, brackets, exact fractions, integer powers or exp(...). Keep the exponent a polynomial or finite Laurent polynomial."); };
const gcd = (a: bigint, b: bigint): bigint => b ? gcd(b, a % b) : a < 0 ? -a : a;
function q(a: bigint, b = BigInt(1)): Q {
  if (!b || a.toString().length > 90 || b.toString().length > 90) return invalid();
  if (b < 0) { a = -a; b = -b; }
  const g = gcd(a, b); return [a / g, b / g];
}
const addQ = (a: Q, b: Q) => q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const mulQ = (a: Q, b: Q) => q(a[0] * b[0], a[1] * b[1]);
function addL(a: L, b: L): L {
  const r = new Map(a);
  for (const [power, value] of b) { const v = addQ(r.get(power) ?? [BigInt(0), BigInt(1)], value); if (v[0]) r.set(power, v); else r.delete(power); }
  if (r.size > 18) return invalid(); return r;
}
function key(degree: number, exponent: L) {
  return JSON.stringify([degree, [...exponent].sort(([a], [b]) => a - b).map(([p, c]) => [p, c[0].toString(), c[1].toString()])]);
}
const monomial = (coefficient: Q, degree = 0, exponent: L = new Map()): P => coefficient[0]
  ? new Map([[key(degree, exponent), { coefficient, degree, exponent }]]) : new Map();
const one = () => monomial([BigInt(1), BigInt(1)]);
function plus(a: P, b: P, sign = BigInt(1)): P {
  const r = new Map(a);
  for (const [k, term] of b) {
    const c = addQ(r.get(k)?.coefficient ?? [BigInt(0), BigInt(1)], [term.coefficient[0] * sign, term.coefficient[1]]);
    if (c[0]) r.set(k, { ...term, coefficient: c }); else r.delete(k);
  }
  if (r.size > 128) return invalid(); return r;
}
function parser(raw: string, variable: string): Ast {
  if (raw.length > 400 || !/^[a-df-z]$/.test(variable)) return invalid();
  raw = raw.replace(/^\s*G(?:_(?:[A-Za-z0-9]+|\{[A-Za-z0-9]+\}))?\s*\(\s*([a-z])\s*\)\s*=\s*/i,
    (_m, name) => { if (name !== variable) return invalid(); return ""; });
  let s = raw.trim().replace(/[−–]/g, "-").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/²/g, "^2").replace(/³/g, "^3")
    .replace(/\\(?:left|right)/g, "").replace(/\\(?:cdot|times)/g, "*").replace(/\\(?:mathrm|operatorname)\{(e|exp)\}/g, "$1");
  for (let i = 0; i < 6; i++) s = s.replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g, "(($1)/($2))").replace(/\^\{([^{}]+)\}/g, "^($1)");
  s = s.replace(/\\exp/g, "exp").replace(/\{/g, "(").replace(/\}/g, ")").replace(/\*\*/g, "^").replace(/\s+/g, "");
  if (/\d[eE][+-]?\d/.test(s)) return invalid();
  const tokens = s.match(/exp|e|\d+(?:\.\d*)?|\.\d+|[a-z]|[()+*/^\-]/g) ?? [];
  if (!s || tokens.join("") !== s || tokens.length > 160) return invalid();
  let at = 0, depth = 0;
  const take = (token: string) => tokens[at] === token ? (at++, true) : false;
  function expression(): Ast { let a = term(); while (tokens[at] === "+" || tokens[at] === "-") a = { kind: "binary", op: tokens[at++], left: a, right: term() }; return a; }
  function term(): Ast {
    let a = unary();
    while (at < tokens.length) {
      const token = tokens[at];
      if (token === "*" || token === "/") { at++; a = { kind: "binary", op: token, left: a, right: unary() }; }
      else if (token === "(" || token === variable || token === "e" || token === "exp" || /^(?:\d|\.)/.test(token)) a = { kind: "binary", op: "*", left: a, right: unary() };
      else break;
    }
    return a;
  }
  function unary(): Ast {
    if (take("+")) return unary();
    if (take("-")) return { kind: "negative", value: unary() };
    let a = atom(); if (take("^")) a = { kind: "binary", op: "^", left: a, right: unary() }; return a;
  }
  function atom(): Ast {
    if (++depth > 18) return invalid(); let a: Ast;
    if (take("(")) { a = expression(); if (!take(")")) return invalid(); }
    else if (take("exp")) { if (!take("(")) return invalid(); a = { kind: "exp", value: expression() }; if (!take(")")) return invalid(); }
    else if (take(variable)) a = { kind: "variable" };
    else if (take("e")) a = { kind: "e" };
    else { const value = tokens[at++]; if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value ?? "") || (value.split(".")[1]?.length ?? 0) > 15) return invalid(); a = { kind: "number", value }; }
    depth--; return a;
  }
  const ast = expression(); if (at !== tokens.length) return invalid(); return ast;
}
export function samePgfExpression(actual: string, expected: string, variable: string): boolean {
  let budget = 50000;
  function times(a: P, b: P): P {
    let r: P = new Map();
    for (const u of a.values()) for (const v of b.values()) {
      if (--budget < 0 || Math.abs(u.degree + v.degree) > 64) return invalid();
      r = plus(r, monomial(mulQ(u.coefficient, v.coefficient), u.degree + v.degree, addL(u.exponent, v.exponent)));
    }
    return r;
  }
  function combine(a: R, b: R, op: string): R {
    if (op === "/") { if (!b.n.size) return invalid(); return { n: times(a.n, b.d), d: times(a.d, b.n) }; }
    if (op === "*") return { n: times(a.n, b.n), d: times(a.d, b.d) };
    return { n: plus(times(a.n, b.d), times(b.n, a.d), op === "-" ? -BigInt(1) : BigInt(1)), d: times(a.d, b.d) };
  }
  function laurent(a: R): L {
    if (a.d.size !== 1) return invalid(); const d = [...a.d.values()][0];
    if (d.exponent.size) return invalid(); let result: L = new Map();
    for (const v of a.n.values()) {
      if (v.exponent.size || Math.abs(v.degree - d.degree) > 16) return invalid();
      result = addL(result, new Map([[v.degree - d.degree, mulQ(v.coefficient, q(d.coefficient[1], d.coefficient[0]))]]));
    }
    return result;
  }
  function exponential(a: R): R { return { n: monomial([BigInt(1), BigInt(1)], 0, laurent(a)), d: one() }; }
  function walk(a: Ast): R {
    if (--budget < 0) return invalid();
    if (a.kind === "number") { const digits = a.value.split(".")[1]?.length ?? 0; return { n: monomial(q(BigInt(a.value.replace(".", "")), BigInt(10) ** BigInt(digits))), d: one() }; }
    if (a.kind === "variable") return { n: monomial([BigInt(1), BigInt(1)], 1), d: one() };
    if (a.kind === "e") return exponential({ n: one(), d: one() });
    if (a.kind === "negative") { const v = walk(a.value); return { n: plus(new Map(), v.n, -BigInt(1)), d: v.d }; }
    if (a.kind === "exp") return exponential(walk(a.value));
    if (a.op !== "^") return combine(walk(a.left), walk(a.right), a.op);
    if (a.left.kind === "e") return exponential(walk(a.right));
    const exp = laurent(walk(a.right)), power = exp.get(0) ?? [BigInt(0), BigInt(1)];
    if ([...exp.keys()].some(p => p !== 0) || power[1] !== BigInt(1) || power[0] < -BigInt(16) || power[0] > BigInt(16)) return invalid();
    let base = walk(a.left); if (power[0] < 0) { if (!base.n.size) return invalid(); base = { n: base.d, d: base.n }; }
    let r: R = { n: one(), d: one() };
    for (let i = BigInt(0); i < (power[0] < 0 ? -power[0] : power[0]); i++) r = combine(r, base, "*"); return r;
  }
  const a = walk(parser(actual, variable)), b = walk(parser(expected, variable));
  return !plus(times(a.n, b.d), times(b.n, a.d), -BigInt(1)).size;
}
