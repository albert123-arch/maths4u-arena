import type {Activity} from "./public-activities";
import {approximate} from "./public-fp2-maclaurin";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2MaclaurinDerivationModel="fp2MacScale"|"fp2MacEven"|"fp2MacOdd"|"fp2MacProduct"|"fp2MacError";
export function maclaurinTrial(model:FP2MaclaurinDerivationModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2MacScale"){
    return approximate(i,{title:"Factorial divisors",formula:"f(x)=e^{2x}",at:x=>Math.exp(2*x),
      derivatives:j?[1,2,4,8]:[1,2,4],scale:.25,
      bridge:"8/3!=4/3",
      guide:"Move x in quarter steps. Check whether the third derivative belongs directly in front of the cube.",
      hint:"The third derivative of a cubic term at zero is six times its coefficient. Divide the derivative by six to reconstruct the term."});
  }
  if(model==="fp2MacEven"){
    return approximate(i,{title:"An even function",formula:"f(x)=\\cosh x",at:Math.cosh,
      derivatives:j?[1,0,1,0,1]:[1,0,1,0],
      bridge:"P_4=1+x^2/2+x^4/24",
      guide:"Try both signs of x in quarter steps. Count nonzero terms through power three and then through power four.",
      hint:"The odd derivatives at zero vanish. A request for three nonzero terms reaches beyond the cubic power."});
  }
  if(model==="fp2MacOdd"){
    return approximate(i,{title:"The missing even powers",formula:"f(x)=\\sin x",at:Math.sin,
      derivatives:j?[0,1,0,-1,0,1]:[0,1,0,-1],vertical:.5,
      bridge:"P_5=x-x^3/6+x^5/120",
      guide:"Set an angle in quarter radians. Compare the sign of the correction for equal positive and negative angles.",
      hint:"The derivative cycle at zero starts with zero, one, zero and minus one. A fifth derivative of one contributes one over 120."});
  }
  if(model==="fp2MacProduct"){
    return approximate(i,{title:"Differentiate a product",formula:"f(x)=(1+x)e^x",at:x=>(1+x)*Math.exp(x),
      derivatives:j?[1,2,3,4,5]:[1,2,3,4],
      bridge:"f'''(x)=(4+x)e^x",
      guide:"Set x in quarters. Follow the derivatives in the table and compare the fourth correction for x equal to one and minus one.",
      hint:"Each application of the product rule adds another exponential term. Divide the fourth derivative at zero by 24."});
  }
  return approximate(i,{title:"Near a logarithmic boundary",formula:"f(x)=\\ln(1+x)",at:x=>x<=-1?null:Math.log1p(x),
    derivatives:j?[0,1,-1,2]:[0,1,-1],step:.2,scale:.25,vertical:.5,
    bridge:"P_3=x-x^2/2+x^3/3",
    guide:"Use steps of one fifth. Compare errors at opposite inputs. The left end approaches a point outside the logarithm domain.",
    hint:"On the negative side all three retained terms are negative. Equal distances from zero need not give equal errors."});
}
function lab(key:FP2MaclaurinDerivationModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>maclaurinTrial(key,v).report};
}
export const fp2MaclaurinDerivationLabs:Record<FP2MaclaurinDerivationModel,Activity>={
  fp2MacScale:lab("fp2MacScale","From rates to coefficients",[["step",-3,3,1],["Include the cubic",0,1,1],["View",0,2,1]],[
    "Set the input.","Compare factors of two.","Test a cubic correction."
  ]),
  fp2MacEven:lab("fp2MacEven","Count the nonzero terms",[["step",-6,6,1],["Include the fourth power",0,1,1],["View",0,2,1]],[
    "Locate each zero derivative.","Find the next nonzero power.","Compare symmetric inputs."
  ]),
  fp2MacOdd:lab("fp2MacOdd","Look for odd powers",[["step",-6,6,1],["Include the fifth power",0,1,1],["View",0,2,1]],[
    "Check the linear coefficient.","Read the alternating signs.","Compare opposite inputs."
  ]),
  fp2MacProduct:lab("fp2MacProduct","Repeated product rule",[["step",-4,4,1],["Include the fourth power",0,1,1],["View",0,2,1]],[
    "Read the derivative values.","Find the factorial divisors.","Compare on either side."
  ]),
  fp2MacError:lab("fp2MacError","Test a local estimate",[["step",-4,4,1],["Include the cubic",0,1,1],["View",0,2,1]],[
    "Stay above minus one.","Measure the absolute error.","Compare equal distances from zero."
  ])
};
export const isFP2MaclaurinDerivationModel=(key:string):key is FP2MaclaurinDerivationModel=>Object.hasOwn(fp2MaclaurinDerivationLabs,key);
