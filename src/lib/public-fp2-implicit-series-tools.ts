import type {Activity} from "./public-activities";
import {approximate} from "./public-fp2-maclaurin";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2ImplicitSeriesModel="fp2SuccessiveSign"|"fp2SuccessiveProduct"|"fp2SuccessiveCoefficient"|"fp2SuccessiveRoot"|"fp2SuccessiveCubic";
export function implicitSeriesTrial(model:FP2ImplicitSeriesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2SuccessiveSign"){
    return approximate(i,{title:"One change of sign",formula:j?"y'=1-y^2,\\quad y(0)=0":"y'=1+y^2,\\quad y(0)=0",
      at:j?Math.tanh:Math.tan,derivatives:[0,1,0,j?-2:2,0,16],scale:.25,vertical:.5,
      bridge:j?"y''=-2yy'":"y''=2yy'",
      guide:"Move in quarters. Switch between tangent and hyperbolic tangent. Compare the cubic and fifth powers at the same input.",
      hint:"The product rule produces two first derivative factors in the third derivative. The change of sign reverses the cube but leaves the fifth coefficient unchanged."});
  }
  if(model==="fp2SuccessiveProduct"){
    return approximate(i,{title:"A constant product",formula:j?"y\\cosh x=1":"y\\cos x=1",
      at:j?x=>1/Math.cosh(x):x=>1/Math.cos(x),derivatives:[1,0,j?-1:1,0,5],scale:.25,vertical:.5,
      bridge:j?"y''(0)+y(0)=0":"y''(0)-y(0)=0",
      guide:"Use quarter steps. Compare the two even graphs. Their values and slopes agree at zero. Which derivative separates them first?",
      hint:"Apply the product rule twice before using the values at zero. In the fourth derivative there are six copies of the product of second derivatives."});
  }
  if(model==="fp2SuccessiveCoefficient"){
    return approximate(i,{title:"A varying coefficient",formula:j?"(1+x^2)y''=-xy'":"(1-x^2)y''=xy'",
      at:j?Math.asinh:x=>Math.abs(x)>1?null:Math.asin(x),derivatives:[0,1,0,j?-1:1,0,9],
      step:.2,scale:.25,vertical:.5,bridge:"y(0)=0,\\quad y'(0)=1",
      guide:"Set x in fifths. Compare inverse sine with inverse hyperbolic sine. Only one of the two original curves continues beyond one.",
      hint:"Differentiate the coefficient as well as the second derivative. At zero the derivative of the right side still contributes a first derivative."});
  }
  if(model==="fp2SuccessiveRoot"){
    const k=j?-1:1;
    return approximate(i,{title:"Fix the branch first",formula:"y^2+2y=2x",at:x=>x<-.5?null:k*Math.sqrt(1+2*x)-1,
      derivatives:[k-1,k,-k,3*k,-15*k],step:.1,scale:.125,vertical:.5,
      bridge:"(y+1)y'=1",
      guide:"Use tenths. The two starting ordinates are zero and minus two. Switch branches at a fixed input and compare their sum.",
      hint:"The branches are reflections in the horizontal line through minus one. The constant terms add to minus two and the remaining coefficients cancel."});
  }
  return approximate(i,{title:"An implicit cubic",formula:"y+y^3=x",
    at:x=>2/Math.sqrt(3)*Math.sinh(Math.asinh(3*Math.sqrt(3)*x/2)/3),
    derivatives:j?[0,1,0,-6,0,360]:[0,1,0,-6],step:.125,scale:.25,vertical:.25,
    bridge:"(1+3y^2)y'=1",
    guide:"Move in eighths. Compare both estimates with the unique real root. Try the largest input before deciding whether the extra term improves accuracy.",
    hint:"For a check, cube the proposed series and add the series itself. Every coefficient beyond the first must cancel up to the retained power."});
}
function lab(key:FP2ImplicitSeriesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>implicitSeriesTrial(key,v).report};
}
export const fp2ImplicitSeriesLabs:Record<FP2ImplicitSeriesModel,Activity>={
  fp2SuccessiveSign:lab("fp2SuccessiveSign","Reverse the quadratic sign",[["step",-4,4,1],["Use hyperbolic tangent",0,1,1],["View",0,2,1]],[
    "Start with the same first derivative.","Compare cubic terms.","Check the fifth derivative."
  ]),
  fp2SuccessiveProduct:lab("fp2SuccessiveProduct","Differentiate the identity",[["step",-4,4,1],["Use hyperbolic secant",0,1,1],["View",0,2,1]],[
    "Follow the product equation.","Compare second derivatives.","Trace the fourth derivative."
  ]),
  fp2SuccessiveCoefficient:lab("fp2SuccessiveCoefficient","Keep the variable factor",[["step",-4,4,1],["Use inverse hyperbolic sine",0,1,1],["View",0,2,1]],[
    "Inspect the input range.","Differentiate both sides.","Check odd derivative signs."
  ]),
  fp2SuccessiveRoot:lab("fp2SuccessiveRoot","Choose the starting ordinate",[["step",-4,4,1],["Use the lower branch",0,1,1],["View",0,2,1]],[
    "Set the value at zero.","Compare gradients.","Check the reflected polynomial."
  ]),
  fp2SuccessiveCubic:lab("fp2SuccessiveCubic","Recover an implicit root",[["step",-5,5,1],["Include power five",0,1,1],["View",0,2,1]],[
    "Locate the root near zero.","Monitor the cubic correction.","Test the range of the approximation."
  ])
};
export const isFP2ImplicitSeriesModel=(key:string):key is FP2ImplicitSeriesModel=>Object.hasOwn(fp2ImplicitSeriesLabs,key);
