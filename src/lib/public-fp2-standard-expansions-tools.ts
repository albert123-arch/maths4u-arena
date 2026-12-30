import type {Activity} from "./public-activities";
import {approximate} from "./public-fp2-maclaurin";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2StandardExpansionsModel="fp2ExpandReplace"|"fp2ExpandMultiply"|"fp2ExpandDivide"|"fp2ExpandRate"|"fp2ExpandAccumulate";
export function expansionTrial(model:FP2StandardExpansionsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2ExpandReplace"){
    return approximate(i,{title:"Replace the whole argument",formula:"f(x)=\\ln(1+2x)",at:x=>x<=-.5?null:Math.log1p(2*x),
      derivatives:j?[0,2,-4,16,-96]:[0,2,-4,16],step:.1,scale:.125,vertical:.5,
      bridge:"-(2x)^4/4=-4x^4",
      guide:"Change x in tenths. Compare the errors at opposite ends of the rail. The original logarithm has a boundary at minus one half.",
      hint:"The exponent applies to the factor two as well as x. The infinite series needs the substituted argument in its own validity interval."});
  }
  if(model==="fp2ExpandMultiply"){
    return approximate(i,{title:"A missing product term",formula:"f(x)=e^x\\sin x",at:x=>Math.exp(x)*Math.sin(x),
      derivatives:j?[0,1,2,2,0,-4]:[0,1,2,2,0],
      bridge:"[x^4]\\ f=1/6-1/6=0",
      guide:"Move in quarter steps. Look for two contributions to the fourth power and explain the cancellation. Square brackets select a coefficient.",
      hint:"Only the linear and cubic sine terms can contribute to power four. Multiply each by the complementary power of the exponential."});
  }
  if(model==="fp2ExpandDivide"){
    return approximate(i,{title:"Multiply back to check",formula:"f(x)=\\sin x/\\cos x",at:Math.tan,
      derivatives:j?[0,1,0,2,0,16]:[0,1,0,2],scale:.25,vertical:.5,
      bridge:"P_5=x+x^3/3+2x^5/15",
      guide:"Use quarter radians. Test the approximation near zero and then at one radian. The denominator falls as the positive angle grows.",
      hint:"Multiply the odd polynomial by the expansion of cosine. Equate the coefficient of each odd power to its sine coefficient."});
  }
  if(model==="fp2ExpandRate"){
    return approximate(i,{title:"One extra source power",formula:"f(x)=1/(1+x)^2",at:x=>x===-1?null:1/(1+x)**2,
      derivatives:j?[1,-2,6,-24,120]:[1,-2,6,-24],step:.125,scale:.125,
      bridge:"f(x)=-\\frac{d}{dx}(1+x)^{-1}",
      guide:"Use eighths and compare the two sides of zero. Which source power supplies the correction when you include power four?",
      hint:"The original geometric expansion contains minus x to the fifth power. Differentiating and reversing its sign contributes five times the fourth power."});
  }
  return approximate(i,{title:"An integral from zero",formula:"f(x)=\\int_0^x\\tan^{-1}t\\,dt",
    at:x=>x*Math.atan(x)-.5*Math.log1p(x*x),derivatives:j?[0,0,1,0,-2,0,24]:[0,0,1,0,-2],
    step:.2,scale:.25,vertical:.25,
    bridge:"P_6=x^2/2-x^4/12+x^6/30",
    guide:"Move in fifths. The integrand is odd. Compare the accumulated values for opposite inputs and check the constant at zero.",
    hint:"Integrate each term and divide by its new power. For a numerical check use x times inverse tangent of x minus half the natural logarithm of one plus x squared."});
}
function lab(key:FP2StandardExpansionsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>expansionTrial(key,v).report};
}
export const fp2StandardExpansionsLabs:Record<FP2StandardExpansionsModel,Activity>={
  fp2ExpandReplace:lab("fp2ExpandReplace","Replace the argument",[["step",-4,4,1],["Keep power four",0,1,1],["View",0,2,1]],[
    "Move in tenths.","Compare signs at the endpoints.","Check the substituted argument."
  ]),
  fp2ExpandMultiply:lab("fp2ExpandMultiply","Collect products by degree",[["step",-5,5,1],["Keep power five",0,1,1],["View",0,2,1]],[
    "List the contributing pairs.","Watch power four vanish.","Add the next correction."
  ]),
  fp2ExpandDivide:lab("fp2ExpandDivide","Recover a quotient",[["step",-4,4,1],["Keep power five",0,1,1],["View",0,2,1]],[
    "Multiply back by cosine.","Recover the cubic coefficient.","Test the fifth power."
  ]),
  fp2ExpandRate:lab("fp2ExpandRate","Differentiate a series",[["step",-4,4,1],["Keep power four",0,1,1],["View",0,2,1]],[
    "Start with a geometric sum.","Shift every power down.","Inspect both sides of zero."
  ]),
  fp2ExpandAccumulate:lab("fp2ExpandAccumulate","Integrate from zero",[["step",-4,4,1],["Keep power six",0,1,1],["View",0,2,1]],[
    "Set the constant.","Raise each power.","Compare opposite inputs."
  ])
};
export const isFP2StandardExpansionsModel=(key:string):key is FP2StandardExpansionsModel=>Object.hasOwn(fp2StandardExpansionsLabs,key);
