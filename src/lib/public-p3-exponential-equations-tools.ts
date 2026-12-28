import type {Activity} from "./public-activities";
import {polyTerms} from "./public-p3-polynomial-division-tools";

export type P3ExponentialEquationsModel="p3SameBase"|"p3TakeLogs"|"p3TwoPowers"|"p3GrowthThreshold"|"p3DecayThreshold";
// Compare a^(mx+c) and b^(nx+d).
type Powers=[number,number,number,number,number,number];
const examples:Record<P3ExponentialEquationsModel,Powers[]>={
  p3SameBase:[[4,1,1,8,1,0],[9,1,-1,27,0,1],[2,2,-1,8,0,1],[5,1,0,25,1,-2],[3,1,-1,9,-1,1],[0.5,1,-2,4,0,1]],
  p3TakeLogs:[[2,1,0,7,0,1],[3,2,-1,11,0,1],[5,1,2,17,0,1],[4,-1,2,7,0,1],[10,2,0,3,0,1],[1.5,1,0,9,0,1]],
  p3TwoPowers:[[3,1,1,2,1,2],[2,2,-1,3,1,0],[5,1,0,2,1,1],[3,2,1,5,1,-1],[2,1,1,3,1,0],[4,1,0,7,1,-1]],
  p3GrowthThreshold:[[2,1,0,13,0,1],[3,1,-1,9,0,1],[5,2,-1,8,0,1],[2,-1,3,4,0,1],[1.4,1,0,5,0,1],[3,1,1,2,1,2]],
  p3DecayThreshold:[[0.5,1,0,0.125,0,1],[0.8,1,0,0.4,0,1],[0.5,2,-1,0.5,0,3],[0.25,-1,3,0.5,0,1],[0.7,1,0,0.2,0,1],[0.75,1,1,0.3,0,1]]
};
const exponents=[[2,3],[2,3],[1,3],[1,2],[1,2],[-1,2]];
const signs=["=","<","≤",">","≥"],texSigns=["=","<","\\le ",">","\\ge "];
const rounded=(n:number)=>String(Number(n.toFixed(5)));

export function exponentialEquationsTrial(model:P3ExponentialEquationsModel,[probe,k,op,view]:number[]){
  const common=model==="p3SameBase",take=model==="p3TakeLogs",two=model==="p3TwoPowers",growth=model==="p3GrowthThreshold";
  const [a,m,c,b,n,d]=examples[model][k];
  const [leftScale,rightScale]=common?exponents[k]:[Math.log10(a),Math.log10(b)];
  const left=(x:number)=>(m*x+c)*leftScale,right=(x:number)=>(n*x+d)*rightScale;
  const slope=m*leftScale-n*rightScale,intercept=d*rightScale-c*leftScale;
  const raw=intercept/slope,twice=Math.round(2*raw),exact=Math.abs(raw-twice/2)<1e-10;
  const boundary=exact?twice/2:raw;
  const direction=op===0||slope>0?op:op<=2?op+2:op-2;
  const passes=(x:number)=>[x===boundary,x<boundary,x<=boundary,x>boundary,x>=boundary][direction];
  const nearest=direction===0?null:direction===1?Math.ceil(boundary)-1:direction===2?Math.floor(boundary):
    direction===3?Math.floor(boundary)+1:Math.ceil(boundary);
  const bound=exact?String(boundary):boundary.toFixed(4);
  const status=passes(probe)?"True":"False";
  const integer=nearest===null?"":(direction<=2?" Greatest integer ":" Least integer ")+nearest+".";
  const title=common?"Compare common-base indices":take?"Take logs of both sides":two?"Collect both indices":
    growth?"Test a growth threshold":"Test a decay threshold";
  const caption="Probe x = "+probe+" · "+status;
  const report=(exact?"Boundary ":"Boundary ≈ ")+bound+". "+(op?"x "+signs[direction]+" boundary.":"Equal heights.")+integer;
  const expression=a+"^{"+polyTerms([m,c])+"}"+texSigns[op]+(n?b+"^{"+polyTerms([n,d])+"}":b**d);
  const formula=common?polyTerms([m*leftScale,c*leftScale])+texSigns[op]+polyTerms([n*rightScale,d*rightScale]):
    "("+polyTerms([m,c])+")\\log "+a+texSigns[op]+(n?"("+polyTerms([n,d])+")\\log "+b:"\\log "+b**d);
  const hint=common?"The two bases are powers of the same number greater than one. Read the rewritten indices as straight lines.":
    "The two lines give the base 10 logarithms of the original sides. Taking these logs preserves order. Collect x on the left before checking the sign of its coefficient.";
  return {common,take,two,growth,probe,k,op,view,a,m,c,b,n,d,left,right,slope,boundary,exact,direction,passes,nearest,
    bound,status,title,caption,report,expression,formula,hint,coefficient:rounded(slope),leftValue:rounded(left(probe)),rightValue:rounded(right(probe))};
}
function lab(model:P3ExponentialEquationsModel,title:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Probe",-6,6,1],["Example",0,5,1],["Comparison",0,4,1],["View",0,2,1]],
    guide,result:v=>exponentialEquationsTrial(model,v).report};
}
export const p3ExponentialEquationsLabs:Record<P3ExponentialEquationsModel,Activity>={
  p3SameBase:lab("p3SameBase","Match rewritten indices",[
    "Identify the common base greater than one.","Compare the transformed exponents.","Test an input on either side of the crossing."
  ]),
  p3TakeLogs:lab("p3TakeLogs","Find a non-integer exponent",[
    "Read the target height after taking logarithms.","Locate the crossing between two inputs.","Compare the unrounded boundary with the neighbouring integers."
  ]),
  p3TwoPowers:lab("p3TwoPowers","Compare two changing exponents",[
    "Apply a logarithm to each whole side.","Find the coefficient left after collecting x.","Switch the rule and check the inequality direction."
  ]),
  p3GrowthThreshold:lab("p3GrowthThreshold","Test a strict growth threshold",[
    "Choose a greater-than rule.","Locate the first integer that works.","Include equality and compare a case with an integer boundary."
  ]),
  p3DecayThreshold:lab("p3DecayThreshold","Reverse a decay comparison",[
    "Identify the sign of the log of the base.","Find the side of the boundary that works.","Reverse the sign of the index coefficient and try again."
  ])
};
export const isP3ExponentialEquationsModel=(key:string):key is P3ExponentialEquationsModel=>Object.hasOwn(p3ExponentialEquationsLabs,key);
