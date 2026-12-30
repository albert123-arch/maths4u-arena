import type {Activity} from "./public-activities";
import {integralStudy} from "./public-fp2-integral-plot";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2RadicalSubstitutionsModel="fp2RadicalSubstitutionsCircle"|"fp2RadicalSubstitutionsPlus"|"fp2RadicalSubstitutionsMinus"|"fp2RadicalSubstitutionsShift"|"fp2RadicalSubstitutionsCap";
export function radicalTrial(model:FP2RadicalSubstitutionsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {sin,cos,tan,sinh,cosh,sqrt}=Math;
  const u=i/4;
  const guide="Each step is a quarter in u. Change the variable and compare the integral values. The axes use the variable shown in the formula. ";
  if(model==="fp2RadicalSubstitutionsCircle"){
    return integralStudy({variable:j?"u":"x",title:"A circular substitution",formula:j?"x=2\\sin u,\\quad g(u)=1":"f(x)=1/\\sqrt{4-x^2}",
      guide:guide+"The cosine is positive throughout the chosen interval.",hint:"The radical and the differential both contain twice the cosine. The remaining integrand is one.",
      bridge:"dx=2\\cos u\\,du",a:0,b:j?u:2*sin(u),hi:j?1.25:2*sin(1.25),f:j?()=>1:x=>1/sqrt(4-x*x),F:j?v=>v:x=>Math.asin(x/2)});
  }
  if(model==="fp2RadicalSubstitutionsPlus"){
    return integralStudy({variable:j?"u":"x",title:"A sum of squares",formula:j?"x=2\\sinh u,\\quad g(u)=1":"f(x)=1/\\sqrt{x^2+4}",
      guide:guide+"This time the original height decreases as the limit increases.",hint:"Hyperbolic cosine stays positive so the square root reduces to twice hyperbolic cosine without a sign change.",
      bridge:"dx=2\\cosh u\\,du",a:0,b:j?u:2*sinh(u),hi:j?1.25:2*sinh(1.25),f:j?()=>1:x=>1/sqrt(x*x+4),F:j?v=>v:x=>Math.asinh(x/2)});
  }
  if(model==="fp2RadicalSubstitutionsMinus"){
    return integralStudy({variable:j?"u":"x",title:"Stay beyond the root",formula:j?"x=2\\cosh u,\\quad g(u)=1":"f(x)=1/\\sqrt{x^2-4}",
      guide:guide+"Start at u equal to one quarter. No endpoint reaches the singularity.",hint:"The positive branch has x greater than two and u positive. Its differential and root contain the same positive factor.",
      bridge:"dx=2\\sinh u\\,du",a:j?.25:2*cosh(.25),b:j?u:2*cosh(u),hi:j?1.5:2*cosh(1.5),f:j?()=>1:x=>1/sqrt(x*x-4),F:j?v=>v:x=>Math.acosh(x/2)});
  }
  if(model==="fp2RadicalSubstitutionsShift"){
    return integralStudy({variable:j?"u":"x",title:"Shift then scale",formula:j?"x=1+2\\tan u,\\quad g(u)=1/2":"f(x)=1/(x^2-2x+5)",
      guide:guide+"Notice the factor left over after the secant terms cancel.",hint:"The denominator becomes four times secant squared. The numerator from the differential has a factor of two.",
      bridge:"x^2-2x+5=(x-1)^2+4",a:j?0:1,b:j?u:1+2*tan(u),hi:j?1.25:1+2*tan(1.25),f:j?()=>.5:x=>1/(x*x-2*x+5),F:j?v=>v/2:x=>Math.atan((x-1)/2)/2});
  }
  return integralStudy({variable:j?"u":"x",title:"The root is upstairs",formula:j?"x=2\\sin u,\\quad g(u)=4\\cos^2u":"f(x)=\\sqrt{4-x^2}",
    guide:guide+"The new height is the product of the original height and the rate at which x changes.",hint:"The two cosine factors multiply. Apply a double-angle identity before integrating.",
    bridge:"4\\cos^2u=2+2\\cos(2u)",a:0,b:j?u:2*sin(u),hi:j?1.25:2*sin(1.25),f:j?v=>4*cos(v)**2:x=>sqrt(4-x*x),
    F:j?v=>2*v+sin(2*v):x=>x*sqrt(4-x*x)/2+2*Math.asin(x/2)});
}
function lab(key:FP2RadicalSubstitutionsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>radicalTrial(key,v).report};
}
export const fp2RadicalSubstitutionsLabs:Record<FP2RadicalSubstitutionsModel,Activity>={
  fp2RadicalSubstitutionsCircle:lab("fp2RadicalSubstitutionsCircle","Remove a circular root",[["step",1,5,1],["Show the transformed integral",0,1,1],["View",0,2,1]],[
    "Move the upper limit.","Switch variables and transform both bounds.","Compare the two signed areas."
  ]),
  fp2RadicalSubstitutionsPlus:lab("fp2RadicalSubstitutionsPlus","Use a hyperbolic sine",[["step",1,5,1],["Show the transformed integral",0,1,1],["View",0,2,1]],[
    "Move the upper limit.","Switch variables and transform both bounds.","Compare the two signed areas."
  ]),
  fp2RadicalSubstitutionsMinus:lab("fp2RadicalSubstitutionsMinus","Fix the positive branch",[["step",2,6,1],["Show the transformed integral",0,1,1],["View",0,2,1]],[
    "Move the upper limit.","Switch variables and transform both bounds.","Compare the two signed areas."
  ]),
  fp2RadicalSubstitutionsShift:lab("fp2RadicalSubstitutionsShift","Complete the square first",[["step",1,5,1],["Show the transformed integral",0,1,1],["View",0,2,1]],[
    "Move the upper limit.","Switch variables and transform both bounds.","Compare the two signed areas."
  ]),
  fp2RadicalSubstitutionsCap:lab("fp2RadicalSubstitutionsCap","Keep a second cosine factor",[["step",1,5,1],["Show the transformed integral",0,1,1],["View",0,2,1]],[
    "Move the upper limit.","Switch variables and transform both bounds.","Compare the two signed areas."
  ])
};
export const isFP2RadicalSubstitutionsModel=(key:string):key is FP2RadicalSubstitutionsModel=>Object.hasOwn(fp2RadicalSubstitutionsLabs,key);
