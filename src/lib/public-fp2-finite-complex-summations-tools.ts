import type {Activity} from "./public-activities";
import {argandTrial,polarPoint} from "./public-fp2-argand";
import type {ProofTrial} from "./public-fp1-proof";
import type {Complex} from "./public-p3-complex";
import {partialSums} from "./public-fp2-geometric";
import {display} from "./public-fp1-rational";
export type FP2FiniteComplexSumsModel="fp2FiniteComplexSumsShift"|"fp2FiniteComplexSumsPhase"|"fp2FiniteComplexSumsOdd"|"fp2FiniteComplexSumsEqual"|"fp2FiniteComplexSumsWeighted";
export function finiteTrial(model:FP2FiniteComplexSumsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const path=(start:Complex,q:Complex)=>{
    const trail=partialSums(start,q,i);
    return {start,result:trail[i],trail,label:"Sum"};
  };
  if(model==="fp2FiniteComplexSumsShift"){
    const z=polarPoint(1,1/3);
    return argandTrial({title:"Shift the first index",formula:"z=e^{i\\pi/3},\\quad S=\\sum_{k="+j+"}^{"+(i+j-1)+"}z^k",
      ...path(j?z:[1,0],z),bridge:j?"S=z(1-z^{"+i+"})/(1-z)":"S=(1-z^{"+i+"})/(1-z)",
      guide:"The input is the first term. Follow the dotted path from zero and change the first index without changing the number of terms.",
      hint:"Starting a step later multiplies every term by z. The endpoint rotates by the same angle unless the sum is zero."});
  }
  if(model==="fp2FiniteComplexSumsPhase"){
    const d=j?3:6;
    return argandTrial({title:"A signed scale factor",formula:"\\theta=\\pi/"+d+",\\quad n="+i,
      ...path([1,0],polarPoint(1,1/d)),bridge:"S=e^{i(n-1)\\theta/2}\\frac{\\sin(n\\theta/2)}{\\sin(\\theta/2)}",
      guide:"Start at 1. Each new term turns through θ. Double the step, then compare the directions immediately before and after the first zero.",
      hint:"The real scale factor is about "+display(Math.sin(i*Math.PI/(2*d))/Math.sin(Math.PI/(2*d)))+". A negative value reverses the mean direction. At zero the sum has no argument."});
  }
  if(model==="fp2FiniteComplexSumsOdd"){
    return argandTrial({title:"Take every other power",formula:"z=e^{i\\pi/4},\\quad S=\\sum_{k=0}^{"+(i-1)+"}z^{"+(j?"2k":"2k+1")+"}",
      ...path(j?[1,0]:polarPoint(1,.25),[0,1]),bridge:"q=z^2=i",
      guide:"Follow the square. Switch between odd and even exponents and compare the first steps.",
      hint:"The gap between consecutive exponents determines the ratio. Both paths take a quarter turn at each step."});
  }
  if(model==="fp2FiniteComplexSumsEqual"){
    return argandTrial({title:"Can we divide by 1 − q?",formula:"S=i\\sum_{k=0}^{"+(i-1)+"}q^k,\\quad q="+(j?"1":"-1"),
      ...path([0,1],[j?1:-1,0]),bridge:j?"S="+i+"i":"S=i(1-(-1)^{"+i+"})/2",
      guide:"The first term is i. Compare an alternating walk with equal steps in the same direction.",
      hint:"When q equals one, go back to the original terms. The formula with a denominator of zero cannot give the answer."});
  }
  return argandTrial({title:"Weighted vector steps",formula:"S=\\sum_{k=0}^{"+(i-1)+"}q^k,\\quad q="+(j?"-":"")+"i/2",
    ...path([1,0],[0,j?-.5:.5]),bridge:"S=\\frac{(1-q^{"+i+"})(1+q)}{5/4}",
    guide:"The first term is 1. Each new step is half as long. Reverse the turn and compare the imaginary parts.",
    hint:"Here q is purely imaginary. The conjugate of 1 minus q is 1 plus q, so the real denominator is 5/4."});
}
function lab(key:FP2FiniteComplexSumsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>finiteTrial(key,v).report};
}
export const fp2FiniteComplexSumsLabs:Record<FP2FiniteComplexSumsModel,Activity>={
  fp2FiniteComplexSumsShift:lab("fp2FiniteComplexSumsShift","Change the first term",[["term count",1,8,1],["Begin at index one",0,1,1],["View",0,2,1]],[
    "Count terms from the open circle.","Watch the endpoint move.","Read both coordinates of the sum."
  ]),
  fp2FiniteComplexSumsPhase:lab("fp2FiniteComplexSumsPhase","Separate angle and sign",[["term count",2,12,1],["Double the angle step",0,1,1],["View",0,2,1]],[
    "Count terms from the open circle.","Watch the endpoint move.","Read both coordinates of the sum."
  ]),
  fp2FiniteComplexSumsOdd:lab("fp2FiniteComplexSumsOdd","Compare odd and even indices",[["term count",1,8,1],["Begin at zero",0,1,1],["View",0,2,1]],[
    "Count terms from the open circle.","Watch the endpoint move.","Read both coordinates of the sum."
  ]),
  fp2FiniteComplexSumsEqual:lab("fp2FiniteComplexSumsEqual","The exceptional ratio",[["term count",1,9,1],["Set the ratio to one",0,1,1],["View",0,2,1]],[
    "Count terms from the open circle.","Watch the endpoint move.","Read both coordinates of the sum."
  ]),
  fp2FiniteComplexSumsWeighted:lab("fp2FiniteComplexSumsWeighted","Rotate and shrink",[["term count",1,8,1],["Reverse rotation",0,1,1],["View",0,2,1]],[
    "Count terms from the open circle.","Watch the endpoint move.","Read both coordinates of the sum."
  ])
};
export const isFP2FiniteComplexSumsModel=(key:string):key is FP2FiniteComplexSumsModel=>Object.hasOwn(fp2FiniteComplexSumsLabs,key);
