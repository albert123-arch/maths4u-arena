import { constantAst, type ConstantAst } from "./exact-expression-ast";
import { commonDivisor, rationalValue } from "./igcse-answer-format";
import { exactRoot } from "./igcse-index-answer";

type Rational = { numerator:bigint; denominator:bigint };
type Affine = { slope:Rational; offset:Rational };
type Term = { base:Rational; coefficient:Rational };
type Sequence = Map<string,Term>;

const zero=BigInt(0), one=BigInt(1);
const invalid=():never=>{throw new Error("Use an exact exponential formula in n with a nonzero base.");};
const abs=(n:bigint)=>n<zero?-n:n;

function rational(numerator:bigint, denominator=one):Rational {
  if (!denominator) return invalid();
  const gcd=commonDivisor(numerator,denominator);
  const sign=denominator<zero?-one:one;
  const result={numerator:numerator/gcd*sign,denominator:abs(denominator)/gcd};
  if (abs(result.numerator).toString(2).length>256 || result.denominator.toString(2).length>256) return invalid();
  return result;
}

const identity=rational(one), nil=rational(zero);
const add=(a:Rational,b:Rational)=>rational(a.numerator*b.denominator+b.numerator*a.denominator,a.denominator*b.denominator);
const multiply=(a:Rational,b:Rational)=>rational(a.numerator*b.numerator,a.denominator*b.denominator);
const negate=(a:Rational)=>rational(-a.numerator,a.denominator);
const inverse=(a:Rational)=>rational(a.denominator,a.numerator);
const key=(a:Rational)=>`${a.numerator}/${a.denominator}`;

function power(base:Rational, index:Rational) {
  const {numerator:n,denominator:d}=index;
  if (d>BigInt(16) || abs(n)>BigInt(64) || !base.numerator && n<=zero || d!==one && base.numerator<zero) return invalid();
  const b=n<zero?inverse(base):base;
  return rational(exactRoot(b.numerator,d)**abs(n),exactRoot(b.denominator,d)**abs(n));
}

function literal(value:string) {
  const parsed=rationalValue(value);
  return parsed?rational(parsed.numerator,parsed.denominator):invalid();
}

function affine(node:ConstantAst):Affine {
  if (node.kind==="number") return {slope:nil,offset:literal(node.value)};
  if (node.kind==="name" && node.value==="t") return {slope:identity,offset:nil};
  if (node.kind==="negative") return scale(affine(node.value),rational(-one));
  if (node.kind!=="binary") return invalid();
  const left=affine(node.left),right=affine(node.right);
  switch(node.op){
    case "-":
    case "+": {
      const rhs=node.op==="+"?right:scale(right,rational(-one));
      return {slope:add(left.slope,rhs.slope),offset:add(left.offset,rhs.offset)};
    }
    case "*":
      if (!left.slope.numerator) return scale(right,left.offset);
      if (!right.slope.numerator) return scale(left,right.offset);
      return invalid();
    case "/":
      return right.slope.numerator?invalid():scale(left,inverse(right.offset));
    case "^":
      return left.slope.numerator||right.slope.numerator?invalid():{slope:nil,offset:power(left.offset,right.offset)};
  }
}

function scale(value:Affine,factor:Rational):Affine {
  return {slope:multiply(value.slope,factor),offset:multiply(value.offset,factor)};
}

function insert(sequence:Sequence, base:Rational, coefficient:Rational) {
  const id=key(base);
  const sum=add(sequence.get(id)?.coefficient??nil,coefficient);
  if(sum.numerator)sequence.set(id,{base,coefficient:sum});
  else sequence.delete(id);
  if(sequence.size>12)return invalid();
}

function term(base:Rational,coefficient:Rational):Sequence{
  const sequence:Sequence=new Map();
  insert(sequence,base,coefficient);
  return sequence;
}

function single(sequence:Sequence):Term {
  if(sequence.size>1)return invalid();
  return sequence.values().next().value??{base:identity,coefficient:nil};
}

function normalise(node:ConstantAst):Sequence {
  if(node.kind==="number")return term(identity,literal(node.value));
  if(node.kind==="negative") {
    const value=normalise(node.value);
    return new Map([...value].map(([k,t])=>[k,{...t,coefficient:negate(t.coefficient)}]));
  }
  if(node.kind!=="binary")return invalid();
  const left=normalise(node.left);
  if(node.op==="^"){
    const b=single(left), exponent=affine(node.right);
    if(!exponent.slope.numerator) return term(power(b.base,exponent.offset),power(b.coefficient,exponent.offset));
    if(key(b.base)!==key(identity) || !b.coefficient.numerator)return invalid();
    return term(power(b.coefficient,exponent.slope),power(b.coefficient,exponent.offset));
  }
  const right=normalise(node.right);
  if(node.op==="+" || node.op==="-"){
    for(const t of right.values())insert(left,t.base,node.op==="+"?t.coefficient:negate(t.coefficient));
    return left;
  }
  if(node.op==="/"){
    const denominator=single(right), result:Sequence=new Map();
    const coefficient=inverse(denominator.coefficient),base=inverse(denominator.base);
    for(const t of left.values())insert(result,multiply(t.base,base),multiply(t.coefficient,coefficient));
    return result;
  }
  const result:Sequence=new Map();
  for(const a of left.values())for(const b of right.values()){
    insert(result,multiply(a.base,b.base),multiply(a.coefficient,b.coefficient));
  }
  return result;
}

function sequenceKey(raw:string) {
  // Reuse the bounded arithmetic parser; it already supports a single variable.
  // Distinct, nonzero rational bases give linearly independent sequences on n=1,2,...
  const expression=raw.trim().replace(/^[Tt](?:_?n|ₙ)\s*=\s*/,"");
  if(/[a-mo-z]/i.test(expression.replace(/\\(?:left|right|[dt]?frac|cdot|times)/g,"")))return invalid();
  const sequence=normalise(constantAst(expression.replace(/n/g,"t"),true));
  return JSON.stringify([...sequence].map(([base,t])=>[base,key(t.coefficient)]).sort());
}

export function sameExponentialSequence(input:string, expected:string) {
  try {return sequenceKey(input)===sequenceKey(expected);} catch {return false;}
}
