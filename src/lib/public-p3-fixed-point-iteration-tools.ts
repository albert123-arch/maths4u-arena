import type {Activity} from "./public-activities";

export type P3FixedPointModel="p3FeedbackLine"|"p3PositiveBranch"|"p3RearrangeCube"|"p3LogUpdate"|"p3RationalUpdate";

export function iterationTrial(model:P3FixedPointModel,values:number[]){
  const [probe,i,j,view]=values,linear=model==="p3FeedbackLine",square=model==="p3PositiveBranch",
    cube=model==="p3RearrangeCube",log=model==="p3LogUpdate";
  const start=i?4:1;
  const next=(x:number)=>linear?(x+6)/3:square?Math.sqrt(x+5):cube?Math.cbrt(7-x):log?Math.log(x+3):5/(x+4);
  const f=(x:number)=>linear?2*x-6:square?x*x-x-5:cube?x**3+x-7:log?Math.exp(x)-x-3:x*x+4*x-5;
  const rule=linear?"\\frac{x+6}{3}":square?"\\sqrt{x+5}":cube?"\\sqrt[3]{7-x}":log?"\\ln(x+3)":"\\frac5{x+4}";
  const equation=linear?"2x-6=0":square?"x^2-x-5=0,\\ x\\ge0":cube?"x^3+x-7=0":log?"e^x-x-3=0":"x^2+4x-5=0";
  const full:number[]=[start],rounded:number[]=[start];
  for(let n=0;n<=10;n++){
    full.push(next(full[n]));
    rounded.push(Math.round(next(rounded[n])*100)/100);
  }
  const series=j?rounded:full,current=series[probe],output=series[probe+1];
  const fmt=(v:number)=>v.toFixed(j?2:6);
  const title=linear?"Feed the output back":square?"Keep the positive branch":cube?"Isolate a cube":
    log?"Undo a logarithm":"Clear a denominator";
  const hint=linear?"At a fixed point, three times the input equals the input plus 6. Each update divides the distance from 3 by three.":
    square?"The square root is non-negative. Squaring gives a quadratic, but its negative solution cannot be a fixed point.":
    cube?"Cubing is reversible over the reals. Put the input and output equal before cubing.":
    log?"The argument must be positive. Exponentiating both sides of the fixed-point equation recovers the original equation.":
    "The denominator excludes −4. At a fixed point, multiply by the denominator to recover the quadratic. The starting value matters.";
  const caption="Next value = "+fmt(output);
  const report="Step "+probe+". Current = "+fmt(current)+". "+caption+". "+(j?"Rounded feedback.":"Full feedback.");
  return {probe,i,j,view,start,next,f,rule,equation,full,rounded,series,current,output,fmt,title,hint,caption,report};
}
function lab(model:P3FixedPointModel,title:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Index n",0,10,1],["Start at 4",0,1,1],["Round each step",0,1,1],["View",0,2,1]],guide,
    result:v=>iterationTrial(model,v).report};
}
export const p3FixedPointLabs:Record<P3FixedPointModel,Activity>={
  p3FeedbackLine:lab("p3FeedbackLine","Follow the index",[
    "Read the initial value at index zero.","Advance one step.","Compare the distance from 3 before and after the step."
  ]),
  p3PositiveBranch:lab("p3PositiveBranch","Check a square-root update",[
    "Switch the starting value.","Inspect the first three outputs.","Explain why every output is non-negative."
  ]),
  p3RearrangeCube:lab("p3RearrangeCube","Recover a cubic",[
    "Cube both sides at a fixed point.","Advance to the sixth step.","Compare the residuals with and without early rounding."
  ]),
  p3LogUpdate:lab("p3LogUpdate","Repeat a logarithm",[
    "Add 3 before taking each logarithm.","Compare two starting values.","Check the exponential equation at the displayed step."
  ]),
  p3RationalUpdate:lab("p3RationalUpdate","Keep the denominator together",[
    "Start at 1 and check the next value.","Change the start to 4.","Compare the next few terms with 1."
  ])
};
export const isP3FixedPointModel=(key:string):key is P3FixedPointModel=>Object.hasOwn(p3FixedPointLabs,key);
