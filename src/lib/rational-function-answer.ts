/** Exact, bounded rational expressions in one named variable. No evaluation or CAS. */
type Fraction = [bigint, bigint];
type Polynomial = Map<number, Fraction>;
type FunctionValue = { numerator: Polynomial; denominator: Polynomial };
const invalid = (): never => { throw Error("Enter a rational expression with brackets and powers up to 6."); };
const gcd = (a: bigint, b: bigint): bigint => b ? gcd(b, a % b) : a < BigInt(0) ? -a : a;
function fraction(a: bigint, b = BigInt(1)): Fraction {
  if (!b || a.toString().length > 90 || b.toString().length > 90) return invalid();
  if (b < BigInt(0)) { a = -a; b = -b; }
  const g = gcd(a,b); return [a/g,b/g];
}
const plus = (a: Fraction,b: Fraction): Fraction => fraction(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const times = (a: Fraction,b: Fraction): Fraction => fraction(a[0]*b[0],a[1]*b[1]);
const constant = (a: Fraction): Polynomial => a[0] ? new Map([[0,a]]) : new Map();
const one = () => constant([BigInt(1),BigInt(1)]);
function add(a: Polynomial,b: Polynomial,sign=BigInt(1)) {
  const result = new Map(a);
  for (const [k,v] of b) { const r = plus(result.get(k) ?? [BigInt(0),BigInt(1)],[sign*v[0],v[1]]); if(r[0]) result.set(k,r); else result.delete(k); }
  return result;
}
function multiply(a: Polynomial,b: Polynomial) {
  let result: Polynomial = new Map();
  for(const [i,u] of a) for(const [j,v] of b) {
    if(i+j>24) return invalid();
    result=add(result,new Map([[i+j,times(u,v)]]));
  }
  return result;
}
function combine(a: FunctionValue,b: FunctionValue,op: string): FunctionValue {
  if(op==="/") { if(!b.numerator.size) return invalid(); return {numerator:multiply(a.numerator,b.denominator),denominator:multiply(a.denominator,b.numerator)}; }
  if(op==="*") return {numerator:multiply(a.numerator,b.numerator),denominator:multiply(a.denominator,b.denominator)};
  return {numerator:add(multiply(a.numerator,b.denominator),multiply(b.numerator,a.denominator),op==="-"?-BigInt(1):BigInt(1)),denominator:multiply(a.denominator,b.denominator)};
}
function parse(raw: string,variable: string): FunctionValue {
  if(raw.length>400 || !/^[a-z]$/.test(variable)) return invalid();
  let s=raw.trim().replace(/[−–]/g,"-").replace(/[×·]/g,"*").replace(/÷/g,"/").replace(/²/g,"^2").replace(/³/g,"^3").replace(/\\(?:left|right)/g,"").replace(/\\(?:times|cdot)/g,"*");
  for(let i=0;i<6;i++) s=s.replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g,"(($1)/($2))");
  s=s.replace(/\{/g,"(").replace(/\}/g,")").replace(/\*\*/g,"^").replace(/\s+/g,"");
  const tokens=s.match(/\d+(?:\.\d*)?|\.\d+|[a-z]|[()+*/^−-]/g) ?? [];
  if(!s || tokens.join("")!==s || tokens.length>160) return invalid();
  let at=0,depth=0;
  const take=(token:string)=>tokens[at]===token?(at++,true):false;
  function expression(): FunctionValue { let p=term(); while(tokens[at]==="+"||tokens[at]==="-") { const op=tokens[at++];p=combine(p,term(),op); }return p; }
  function term(): FunctionValue {
    let p=unary();
    while(at<tokens.length) {
      const token=tokens[at];
      if(token==="*"||token==="/") { at++;p=combine(p,unary(),token); }
      else if(token==="("||token===variable||/^(?:\d|\.)/.test(token)) p=combine(p,unary(),"*");
      else break;
    }
    return p;
  }
  function unary(): FunctionValue {
    if(take("+")) return unary();
    if(take("-")) { const p=unary();return {...p,numerator: new Map([...p.numerator].map(([k,v])=>[k,[-v[0],v[1]]] as [number,Fraction]))}; }
    let p=atom();
    if(take("^")) {
      const bracket=take("("),minus=take("-");
      if(!/^[0-6]$/.test(tokens[at]??"")) return invalid();
      const power=Number(tokens[at++]); if(bracket&&!take(")")) return invalid();
      if(minus) { if(!p.numerator.size) return invalid();p={numerator:p.denominator,denominator:p.numerator}; }
      let value:FunctionValue={numerator:one(),denominator:one()};for(let i=0;i<power;i++)value=combine(value,p,"*");p=value;
    }
    return p;
  }
  function atom(): FunctionValue {
    if(++depth>18) return invalid();
    let p:FunctionValue;
    if(take("(")) { p=expression();if(!take(")"))return invalid(); }
    else if(take(variable)) p={numerator:new Map([[1,[BigInt(1),BigInt(1)]]]),denominator:one()};
    else { const token=tokens[at++];if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(token??""))return invalid(); const places=(token.split(".")[1]??"").length; if(places>15)return invalid();p={numerator:constant(fraction(BigInt(token.replace(".","")),BigInt(10)**BigInt(places))),denominator:one()}; }
    depth--;return p;
  }
  const result=expression();if(at!==tokens.length||!result.denominator.size)return invalid();return result;
}
/** Compare on the domain specified in the question; restrictions are assessed separately. */
export function sameRationalFunction(actual: string,expected: string,variable: string) {
  const a=parse(actual,variable),b=parse(expected,variable);
  return !add(multiply(a.numerator,b.denominator),multiply(b.numerator,a.denominator),-BigInt(1)).size;
}
