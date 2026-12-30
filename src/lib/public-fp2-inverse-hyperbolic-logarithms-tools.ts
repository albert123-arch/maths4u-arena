import type {Activity} from "./public-activities";
import {inverseValue,operator,ratio} from "./public-fp2-hyperbolic";
import {display,sketch,type Point} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2HyperbolicLogarithmsModel="fp2LogSinh"|"fp2LogCosh"|"fp2LogTanh"|"fp2LogReciprocal"|"fp2LogBack";
export function logarithmTrial(model:FP2HyperbolicLogarithmsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2LogSinh"||model==="fp2LogCosh"){
    const even=model==="fp2LogCosh",a=i/2,k=even?1:-1,h=Math.sqrt(a*a-k);
    const lo=a-h,hi=a+h,poly=(x:number)=>x*x-2*a*x+k;
    const shown=!j&&lo!==hi?[lo,hi]:[hi];
    const table=valuesTable("Test each exponential root",["Root","Value","Decision"],
      lo===hi?[["Double","1","Keep once"]]:[["Smaller",display(lo),even?"Below 1":"Negative"],["Larger",display(hi),"Keep"]]);
    return {title:even?"Positive is not enough":"Which root can be exp(y)?",
      formula:even?"x^2-2ax+1=0":"x^2-2ax-1=0",
      guide:"The horizontal coordinate is x = exp(y). Set a to half the numerator. The dots mark roots. "+(even?"For inverse cosh keep x at least one.":"For inverse sinh keep only positive x."),
      hint:even?"Both roots are positive, but the smaller has a negative logarithm unless the two coincide. The principal inverse requires a non-negative logarithm.":
        "The square root exceeds the magnitude of a. Subtracting it gives a negative number, which an exponential can never be.",
      bridge:even?"y=\\ln(a+\\sqrt{a^2-1})":"y=\\ln(a+\\sqrt{a^2+1})",
      panel:sketch(poly,{points:shown.map(v=>[v,0]),yStep:2}),
      caption:"a = "+a+" gives y ≈ "+display(Math.log(hi)),
      report:"Marked roots: "+shown.length+". Use "+display(hi)+". Log "+display(Math.log(hi))+".",table};
  }
  if(model==="fp2LogTanh"){
    const a=i/4,fn=(x:number)=>Math.abs(x)>=1?null:j?.5*Math.log((1+x)/(1-x)):(1+x)/(1-x);
    const val=(n:number)=>Math.abs(n)<4?ratio(4+n,4-n):"Excluded";
    return {title:"Why halve the logarithm?",formula:j?"y=\\tfrac12\\ln\\frac{1+x}{1-x}":"y=\\frac{1+x}{1-x}",
      guide:"The horizontal coordinate is a tanh value in the open interval. Use steps of one quarter. Compare the exponential ratio with its half logarithm. Neither endpoint is permitted.",
      hint:"Solving the tanh equation gives exp(2y) rather than exp(y). The exponential must be positive and finite before taking its logarithm.",
      bridge:"e^{2y}=\\frac{1+x}{1-x},\\quad -1<x<1",
      panel:sketch(fn,{xStep:.25,yStep:j?.5:2,probe:a,poles:j?[-1,1]:[1],holes:j?[]:[[-1,0]]}),
      caption:"x = "+a+" gives "+display(fn(a)),report:"Ratio "+val(i)+". Display: "+display(fn(a))+".",
      table:valuesTable("Before and after the logarithm",["x","Ratio","Half log"],[i-1,i,i+1].map(n=>[
        ratio(n,4),val(n),display(inverseValue("tanh",n/4))]))};
  }
  if(model==="fp2LogReciprocal"){
    const f=j?"coth":"cosech",a=i/2,fn=(x:number)=>inverseValue(f,x);
    const using=(x:number)=>x===0?"Excluded":display(1/x);
    return {title:"Start with the reciprocal",formula:"y="+operator(f)+"^{-1}x",
      guide:"Try positive and negative half steps. A valid reciprocal alone may not give a valid input to inverse tanh. A missing marker means the input is outside the inverse domain.",
      hint:"For inverse cosech the logarithm contains the reciprocal plus a larger positive square root. For inverse coth use a single positive ratio, even when both factors are negative.",
      bridge:j?"y=\\tfrac12\\ln\\frac{x+1}{x-1}":"y=\\ln\\left(\\tfrac1x+\\sqrt{1+\\tfrac1{x^2}}\\right)",
      panel:sketch(fn,{probe:a,xStep:.5,yStep:.5,poles:j?[-1,1]:[0]}),
      caption:"x = "+a+" gives "+display(fn(a)),report:"Reciprocal "+using(a)+". Inverse "+display(fn(a))+".",
      table:valuesTable("Check the inner argument",["x","1/x","Inverse"],[a-.5,a,a+.5].map(x=>[display(x),using(x),display(fn(x))]))};
  }
  const f=j?"cosh":"sinh",fn=(x:number)=>inverseValue(f,x);
  const target=i*Math.LN2,z=2**i,w=j&&i<0?null:(z+(j?1:-1)/z)/2;
  const points:Point[]=w===null?[]:[[w,target]];
  return {title:"Does the logarithmic level work?",formula:"y="+operator(f)+"^{-1}x,\\quad y=k\\ln2",
    guide:"Move the horizontal level in multiples of log two. The exponential of that level is always positive. Test whether the level is in the range of the selected inverse.",
    hint:"Write z = 2 to the power k. Rebuild the half difference or half sum of z and its reciprocal. A negative target is impossible for the principal inverse cosh.",
    bridge:j?"x=(z+1/z)/2,\\quad z\\ge1":"x=(z-1/z)/2,\\quad z>0",
    panel:sketch(fn,{points,compare:()=>target,knots:j?[1]:[],yStep:.5}),
    caption:"k = "+i+" and z = "+z,report:w===null?"No solution on the principal branch.":"Solution x = "+w+".",
    table:valuesTable("Compare nearby powers",["k","z","x"],[i-1,i,i+1].map(k=>{
      const t=2**k;return [String(k),String(t),j&&k<0?"Excluded":String((t+(j?1:-1)/t)/2)];
    }))};
}
function lab(key:FP2HyperbolicLogarithmsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>logarithmTrial(key,v).report};
}
export const fp2HyperbolicLogarithmsLabs:Record<FP2HyperbolicLogarithmsModel,Activity>={
  fp2LogSinh:lab("fp2LogSinh","Select a positive exponential",[["numerator",-4,4,1],["Show only positive roots",0,1,1],["View",0,2,1]],[
    "Read the two roots.","Try a negative target.","Explain the retained root."
  ]),
  fp2LogCosh:lab("fp2LogCosh","Select the principal exponential",[["numerator",2,6,1],["Apply the principal restriction",0,1,1],["View",0,2,1]],[
    "Find the repeated root.","Raise the target.","Keep a non-negative logarithm."
  ]),
  fp2LogTanh:lab("fp2LogTanh","Choose the exponent",[["numerator",-4,4,1],["Plot the half logarithm",0,1,1],["View",0,2,1]],[
    "Check the ratio before taking logs.","Test both endpoint restrictions.","Compare the two heights."
  ]),
  fp2LogReciprocal:lab("fp2LogReciprocal","Invert a reciprocal",[["numerator",-4,4,1],["Use inverse coth",0,1,1],["View",0,2,1]],[
    "Start from the reciprocal input.","Identify the permitted intervals.","Check the logarithm."
  ]),
  fp2LogBack:lab("fp2LogBack","Recover the original input",[["power",-2,2,1],["Require a principal cosh value",0,1,1],["View",0,2,1]],[
    "Set a multiple of log two.","Watch for a missing intersection.","Check the exponential first."
  ])
};
export const isFP2HyperbolicLogarithmsModel=(key:string):key is FP2HyperbolicLogarithmsModel=>Object.hasOwn(fp2HyperbolicLogarithmsLabs,key);
