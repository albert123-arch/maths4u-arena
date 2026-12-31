import type {Activity} from "./public-activities";
import {solutionStudy} from "./public-fp2-ode";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2ModifiedTrialModel="fp2ModifiedTrialTest"|"fp2ModifiedTrialRoot"|"fp2ModifiedTrialDouble"|"fp2ModifiedTrialWave"|"fp2ModifiedTrialZero";
export function overlapTrial(model:FP2ModifiedTrialModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {sin,cos,exp}=Math;
  if(model==="fp2ModifiedTrialTest"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["3 exp(−x)","3x exp(−x)"],title:"Test the trial in the field",
      formula:"y'+y=3e^{-x}",bridge:j?"y=3xe^{-x}":"y=3e^{-x}",
      f:(x,k)=>3*(k?x:1)*exp(-x),dy:(x,k)=>3*(k?1-x:-1)*exp(-x),rate:(x,y)=>3*exp(-x)-y,
      guide:"The field shows the required slope. At x = 0 compare the tangent with the field. At x = 1 both trials have the same height. Which slope is correct?",
      hint:"The unmodified exponential gives y′ + y = 0. The product rule gives an extra 3 exp(−x) for the other trial. Only the modified trial follows the field."});
  }
  if(model==="fp2ModifiedTrialRoot"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["C = 0","C = 1"],title:"One root matches the forcing",
      formula:"y''+4y'+3y=4e^{-x}",bridge:"y=2xe^{-x}+Ce^{-3x}",
      f:(x,k)=>2*x*exp(-x)+k*exp(-3*x),dy:(x,k)=>2*(1-x)*exp(-x)-3*k*exp(-3*x),
      guide:"Find the maximum of the particular integral. Add the second exponential. Check how the initial height and slope change.",
      hint:"The PI has zero slope at x = 1 and turns there. Adding exp(−3x) raises the initial height by 1 and reduces the initial slope by 3 without changing the forcing."});
  }
  if(model==="fp2ModifiedTrialDouble"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["power 1","power 2"],title:"When one extra x still fails",
      formula:"y''+2y'+y=4e^{-x}",bridge:"y=2x^n e^{-x}",
      f:(x,k)=>2*(k?x*x:x)*exp(-x),dy:(x,k)=>2*(k?2*x-x*x:1-x)*exp(-x),
      guide:"Compare the peaks for n = 1 and n = 2. Both graphs start at zero. Which one produces a nonzero right side?",
      hint:"Writing y = u exp(−x) leaves u″ exp(−x) on the left. For u = 2x the result is zero. For u = 2x² it is 4 exp(−x). The peaks occur at 1 and 2."});
  }
  if(model==="fp2ModifiedTrialWave"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["cosine forcing","sine forcing"],title:"A growing oscillation",
      formula:j?"y''+4y=8\\sin 2x":"y''+4y=8\\cos 2x",bridge:j?"y=-2x\\cos 2x":"y=2x\\sin 2x",
      f:(x,k)=>2*x*(k?-cos(2*x):sin(2*x)),dy:(x,k)=>k?-2*cos(2*x)+4*x*sin(2*x):2*sin(2*x)+4*x*cos(2*x),
      guide:"Compare the two initial slopes. At each sample compare the height with the bounds −2x and 2x. What changes when the forcing switches?",
      hint:"The extra factor x allows larger oscillations. Twice differentiating x times a wave leaves twice the first derivative of that wave after the other terms cancel."});
  }
  return solutionStudy(i,j,{lo:0,hi:2,names:["C = 0","C = 2"],title:"A zero root and a free height",
    formula:"y''+2y'=4x+5",bridge:"y=x^2+\\tfrac32x+C(1-e^{-2x})",
    f:(x,k)=>x*x+1.5*x+2*k*(1-exp(-2*x)),dy:(x,k)=>2*x+1.5+4*k*exp(-2*x),
    guide:"Compare the slopes at zero. Predict how far apart the curves will be for large positive x. Why can both pass through the origin?",
    hint:"A constant and exp(−2x) both solve the homogeneous equation. Their difference starts at zero. The selected correction tends to 2 when C = 2."});
}
function lab(key:FP2ModifiedTrialModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>overlapTrial(key,v).report};
}
export const fp2ModifiedTrialLabs:Record<FP2ModifiedTrialModel,Activity>={
  fp2ModifiedTrialTest:lab("fp2ModifiedTrialTest","Explain a failed exponential",[["sample",0,8,1],["Multiply by x",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2ModifiedTrialRoot:lab("fp2ModifiedTrialRoot","Test a simple root",[["sample",0,8,1],["Add a homogeneous term",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2ModifiedTrialDouble:lab("fp2ModifiedTrialDouble","Compare powers of x",[["sample",0,8,1],["Use the second power",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2ModifiedTrialWave:lab("fp2ModifiedTrialWave","Create a resonant wave",[["sample",0,8,1],["Change to sine forcing",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2ModifiedTrialZero:lab("fp2ModifiedTrialZero","Check a missing constant",[["sample",0,8,1],["Increase the initial slope",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ])
};
export const isFP2ModifiedTrialModel=(key:string):key is FP2ModifiedTrialModel=>Object.hasOwn(fp2ModifiedTrialLabs,key);
