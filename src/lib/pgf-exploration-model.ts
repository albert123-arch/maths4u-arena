/** Exact, bounded calculations for the four PGF explorations. */
export type Fraction={n:bigint;d:bigint};
export type ProbabilityPoint={x:number;p:Fraction};
const gcd=(a:bigint,b:bigint):bigint=>b?gcd(b,a%b):a<BigInt(0)?-a:a;
export function fraction(n:bigint|number,d:bigint|number=1):Fraction{let a=BigInt(n),b=BigInt(d);if(!b)throw Error("A denominator cannot be zero.");if(b<BigInt(0)){a=-a;b=-b;}const g=gcd(a,b);return{n:a/g,d:b/g};}
const plus=(a:Fraction,b:Fraction)=>fraction(a.n*b.d+b.n*a.d,a.d*b.d);
const times=(a:Fraction,b:Fraction)=>fraction(a.n*b.n,a.d*b.d);
const power=(a:Fraction,n:number)=>fraction(a.n**BigInt(n),a.d**BigInt(n));
const asNumber=(a:Fraction)=>Number(a.n)/Number(a.d);
export const fractionTex=(a:Fraction)=>a.d===BigInt(1)?a.n.toString():`\\frac{${a.n}}{${a.d}}`;
export const probabilityValue=(a:Fraction)=>asNumber(a);
export const displayDecimal=(a:Fraction)=>Number(asNumber(a).toPrecision(4)).toString();
function integer(raw:string,min:number,max:number){if(!/^-?\d{1,3}$/.test(raw.trim()))throw Error(`Use a whole number from ${min} to ${max}.`);const n=Number(raw);if(n<min||n>max)throw Error(`Use a whole number from ${min} to ${max}.`);return n;}
export function weightsDistribution(raw:string[]):ProbabilityPoint[]{if(raw.length!==3)throw Error("Enter three weights.");const weights=raw.map(s=>integer(s,0,100)),sum=weights.reduce((a,b)=>a+b,0);if(!sum)throw Error("At least one weight must be positive.");return weights.map((n,x)=>({x,p:fraction(n,sum)}));}
export function pgfTex(d:ProbabilityPoint[]){const terms=d.filter(v=>v.p.n>0).map(({x,p})=>x===0?fractionTex(p):(p.n===p.d?"":fractionTex(p))+(x===1?"t":`t^{${x}}`));return terms.join("+")||"0";}
export function distributionMoments(d:ProbabilityPoint[]){let mean=fraction(0),second=fraction(0);for(const{x,p}of d){mean=plus(mean,times(fraction(x),p));second=plus(second,times(fraction(x*(x-1)),p));}const variance=plus(plus(second,mean),times(fraction(-1),times(mean,mean)));return{mean,second,variance};}
export function transformDistribution(d:ProbabilityPoint[],rawA:string,rawB:string){const a=integer(rawA,-4,4),b=integer(rawB,-4,4),map=new Map<number,Fraction>();for(const{x,p}of d){const y=a*x+b;map.set(y,plus(map.get(y)??fraction(0),p));}const points=[...map].filter(([,p])=>p.n>0).sort(([a],[b])=>a-b).map(([x,p])=>({x,p}));return{a,b,points,negative:points.some(v=>v.x<0)};}
export function convolutionModel(raw:string){const total=integer(raw,0,3),x=weightsDistribution(["2","3","5"]),y=[{x:0,p:fraction(3,5)},{x:1,p:fraction(2,5)}];const pairs=x.flatMap(a=>y.map(b=>({x:a.x,y:b.x,p:times(a.p,b.p),px:a.p,py:b.p,included:a.x+b.x===total})));const answer=pairs.filter(p=>p.included).reduce((a,b)=>plus(a,b.p),fraction(0));return{total,pairs,answer};}
function choose(n:number,k:number){let a=BigInt(1);for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;}
export function repeatedGeometric(rawP:string,rawN:string,rawR:string){const s=rawP.trim();if(s.length>6||!/^(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/.test(s))throw Error("Use a probability from 0.05 to 1, with at most two decimal places.");const digits=s.split(".")[1]?.length??0,p=fraction(BigInt(s.replace(".","")),BigInt(10)**BigInt(digits));if(asNumber(p)<.05||asNumber(p)>1)throw Error("Use a probability from 0.05 to 1.");const n=integer(rawN,1,6),r=integer(rawR,0,18),q=plus(fraction(1),times(fraction(-1),p)),k=r-n;const coefficient=k<0?BigInt(0):choose(r-1,n-1),answer=k<0?fraction(0):times(times(power(p,n),power(q,k)),fraction(coefficient));return{p,q,n,r,k,coefficient,answer};}

/** Two independent Bernoulli experiments. Sixth units keep all slider values exact. */
export function twoTrials(k:number) {
  if (!Number.isInteger(k) || k < 0 || k > 6) throw Error("Choose a whole number from 0 to 6.");
  const counts=[6-k,6,k];
  const points=counts.map((count,x)=>({x,p:fraction(count,12)}));
  return {points,...distributionMoments(points)};
}
export function matchesProbability(input:string,expected:Fraction) {
  const parts=/^([0-9]{1,6})(?:\s*\/\s*([0-9]{1,6})|\.([0-9]{1,6}))?$/.exec(input.trim());
  if (!parts) return false;
  const denominator=BigInt(parts[2] ?? (10**(parts[3]?.length ?? 0)));
  return denominator>BigInt(0) && BigInt(parts[1]+(parts[3]??""))*expected.d===expected.n*denominator;
}
