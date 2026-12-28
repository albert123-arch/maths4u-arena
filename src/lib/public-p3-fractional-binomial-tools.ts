import type {Activity} from "./public-activities";

export type P3FractionalBinomialModel="p3EarlyTerms"|"p3InnerPower"|"p3OutsideScale"|"p3StrictInterval"|"p3SeriesAccuracy";
type Pair=[number,number];
const powers:Pair[]=[[1,2],[3,2],[-1,2],[-1,1],[1,3],[-2,1]];
// Original constant and linear coefficient, exponent index and exact outside multiplier.
const bases:[number,number,number,Pair][]=[
  [4,8,0,[2,1]],[9,-3,2,[1,3]],[8,12,4,[2,1]],[4,-2,1,[8,1]],[2,3,3,[1,2]],[3,-6,5,[1,9]],[16,-8,0,[4,1]]
];
const bands:[number,number,number][]=[[2,1,1],[-3,1,1],[1,2,1],[4,1,2],[-1,4,2],[-1,1,1],[-4,1,2]];
function simplify(n:number,d:number):Pair{
  const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
  const f=gcd(Math.abs(n),d);
  return [n?n/f:0,d/f];
}
const product=([n,d]:Pair,[m,e]:Pair)=>simplify(n*m,d*e);
export const exactTerm=([n,d]:Pair)=>String(n)+(d===1?"":"/"+d);
const value=([n,d]:Pair)=>n/d;
const tex=([n,d]:Pair)=>d===1?String(n):(n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+d+"}";
const signed=(a:number)=>a<0?"-":"+";
const variable=([n,d]:Pair,power:number)=>(n<0?"-":"")+(Math.abs(n)===d?"":tex([Math.abs(n),d]))+"x"+(power===1?"":"^2");

export function fractionalBinomialTrial(model:P3FractionalBinomialModel,values:number[]){
  const early=model==="p3EarlyTerms",inner=model==="p3InnerPower",outside=model==="p3OutsideScale",
    band=model==="p3StrictInterval",accuracy=model==="p3SeriesAccuracy";
  const [probe,k,third,last]=values,c=early?k:outside?probe:third,view=last??third;
  const [base,b,p,out]=bases[k],power=outside?powers[p]:band?powers[c]:early?[...powers,[3,1] as Pair][probe]:powers[k];
  const [m,d,h]=bands[k],scale:Pair=outside?out:[1,1];
  const inside:Pair=outside?simplify(b,base):band?[m,d]:inner?[probe,1]:[1,1];
  const [n,q]=power,degree=band?h:1;
  const pure:Pair[]=[[1,1],power,simplify(n*(n-q),2*q*q),simplify(n*(n-q)*(n-2*q),6*q*q*q)];
  const rows=pure.map((a,i)=>{
    const mult:Pair=simplify(inside[0]**i,inside[1]**i);
    const entry=product(product(a,mult),scale);
    return {a,mult,entry,degree:i*degree};
  });
  const focus=outside?probe:c;
  const r=band?(h===1?Math.abs(d/m):Math.sqrt(Math.abs(d/m))):1;
  const radius:Pair=r>=1?[r,1]:[1,Math.round(1/r)];
  const coordinate=product([probe,4],radius),x=band?value(coordinate):probe/10;
  const u=band?Math.sign(m)*(probe/4)**degree:x;
  const valid=band?Math.abs(probe)<4:true;
  const actual=(t:number)=>Math.pow(1+t,value(power));
  const series=(t:number)=>pure.slice(0,c+1).reduce((s,a,i)=>s+value(a)*t**i,0);
  const error=accuracy?Math.abs(actual(x)-series(x)):0;
  const title=early?"Compare early coefficients":inner?"Apply the signed inner scale":outside?"Include the outside scale":
    band?"Locate the strict interval":"Compare the partial sum";
  const core=inside[0]===0?"0":variable(inside,degree);
  const normal="(1"+(inside[0]===0?"":signed(inside[0])+core.replace(/^-/,""))+")^{"+tex(power)+"}";
  const expression=outside?"("+base+signed(b)+Math.abs(b)+"x)^{"+tex(power)+"}":normal;
  const formula=outside?tex(scale)+normal:band?"\\left|"+core+"\\right|<1":
    accuracy?"n="+tex(power)+",\\quad |x|<1":"n="+tex(power)+",\\quad u="+core;
  const caption=early?"Exponent n = "+exactTerm(power):inner?"Inner multiplier = "+probe:outside?"Power of x = "+probe:
    band?"x = "+exactTerm(coordinate):"x = "+x;
  const report=band?"At x = "+exactTerm(coordinate)+", "+(valid?"inside":"outside")+" the strict interval. |x| < "+exactTerm(radius)+".":
    accuracy?"Degree "+c+". Sum "+series(x).toFixed(5)+". Absolute error "+error.toFixed(5)+".":
    "Coefficient of x^"+focus+" = "+exactTerm(rows[focus].entry)+".";
  const hint=early?"Read the first four coefficients. For the positive integer 3 the expansion ends after the cubic. For the other exponents use the strict series condition.":
    inner?"The square of a negative multiplier is positive. Its cube is negative. The multiplier zero gives the constant function 1.":
    outside?"Factor out the constant from the base. Raise it to the exponent and multiply every coefficient by this outside factor.":
    band?"The open endpoints have absolute inner value one. Check the entire substitution, including the square when present. The standard strict interval leaves boundary behaviour undecided.":
    "The solid curve is the exact function. The dashed curve uses terms up to the selected degree. Compare the error near zero and near the ends. The vertical scale can change.";
  return {early,inner,outside,band,accuracy,probe,k,c,view,power,scale,inside,degree,rows,focus,r,radius,coordinate,x,u,valid,
    actual,series,error,title,expression,formula,caption,report,hint};
}
function lab(model:P3FractionalBinomialModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>fractionalBinomialTrial(model,v).report};
}
export const p3FractionalBinomialLabs:Record<P3FractionalBinomialModel,Activity>={
  p3EarlyTerms:lab("p3EarlyTerms","Compare the first four terms",[["Exponent index",0,6,1],["Power",0,3,1]],[
    "Compare the integer and fractional cases.","Inspect the factors that change sign.","Test the coefficient of the cubic term."
  ]),
  p3InnerPower:lab("p3InnerPower","Substitute the whole inner term",[["Multiplier",-3,3,1],["Exponent index",0,5,1],["Power",0,3,1]],[
    "Try opposite multipliers.","Compare the even power.","Check the sign of the cubic."
  ]),
  p3OutsideScale:lab("p3OutsideScale","Extract a positive constant",[["Power",0,3,1],["Example",0,6,1]],[
    "Identify the outside factor.","Inspect the new inner multiplier.","Follow it through each power."
  ]),
  p3StrictInterval:lab("p3StrictInterval","Test the strict validity condition",[["Quarters of radius",-6,6,1],["Example",0,6,1],["Exponent index",0,5,1]],[
    "Test the two boundaries.","Move just inside each boundary.","Change the exponent and then the inner expression."
  ]),
  p3SeriesAccuracy:lab("p3SeriesAccuracy","Compare exact and approximate values",[["Tenths",-9,9,1],["Exponent index",0,5,1],["Degree",1,3,1]],[
    "Compare the curves at zero.","Move towards either end of the window.","Change the number of terms and read the error."
  ])
};
export const isP3FractionalBinomialModel=(key:string):key is P3FractionalBinomialModel=>Object.hasOwn(p3FractionalBinomialLabs,key);
