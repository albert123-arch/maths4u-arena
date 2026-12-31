import type {Activity} from "./public-activities";
import {solutionStudy} from "./public-fp2-ode";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2IntegratingFactorsModel="fp2IntegratingFactorsBoth"|"fp2IntegratingFactorsProduct"|"fp2IntegratingFactorsDivide"|"fp2IntegratingFactorsDecay"|"fp2IntegratingFactorsInitial";
export function factorTrial(model:FP2IntegratingFactorsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2IntegratingFactorsBoth"){
    return solutionStudy(i,j,{lo:-2,hi:2,names:["C = −1","C = 0"],
      title:"Keep the constant solution",formula:"y'=2x(1-y)",bridge:"y=1+Ce^{-x^2}",
      f:(x,c)=>1+(c-1)*Math.exp(-x*x),dy:(x,c)=>2*x*(1-c)*Math.exp(-x*x),
      rate:(x,y)=>2*x*(1-y),
      guide:"The short marks show the slope required at each position. Test the horizontal solution, then find where the curved solution is also horizontal.",
      hint:"Dividing by 1 − y loses the constant solution unless you restore it. At x = 0 both slopes vanish."});
  }
  if(model==="fp2IntegratingFactorsProduct"){
    return solutionStudy(i,j,{lo:0.5,hi:4.5,names:["C = 1","C = −1"],
      title:"An exact product",formula:"xy'+y=2x,\\quad x>0",bridge:"xy=x^2+C",
      f:(x,c)=>x+(1-2*c)/x,dy:(x,c)=>1-(1-2*c)/(x*x),rate:(x,y)=>2-y/x,
      guide:"Move the sample to x = 1. Predict which curve turns there. Check the sign of the slope on each side.",
      hint:"The derivative of xy is 2x for both curves. For C = 1, the derivative of y changes from negative to positive at 1."});
  }
  if(model==="fp2IntegratingFactorsDivide"){
    return solutionStudy(i,j,{lo:1,hi:5,names:["C = 2","C = −2"],
      title:"Divide before choosing a factor",formula:"xy'+2y=3x,\\quad x>0",bridge:"x^2y=x^3+C",
      f:(x,c)=>x+(2-4*c)/x**2,dy:(x,c)=>1-2*(2-4*c)/x**3,rate:(x,y)=>3-2*y/x,
      guide:"Compare the gap at x = 1 and x = 2. Predict how it changes when x doubles again.",
      hint:"After division the coefficient of y is 2/x, so the integrating factor is x². The vertical gap 4/x² falls to a quarter on doubling x."});
  }
  if(model==="fp2IntegratingFactorsDecay"){
    return solutionStudy(i,j,{lo:0,hi:2,names:["y(0) = 0","y(0) = 4"],
      title:"Approach the same level",formula:"y'+2y=4",bridge:"y=2+Ce^{-2x}",
      f:(x,c)=>2+(4*c-2)*Math.exp(-2*x),dy:(x,c)=>(4-8*c)*Math.exp(-2*x),rate:(_,y)=>4-2*y,
      guide:"Compare the two starting slopes with the slope near x = 2. Find the level where the field is horizontal.",
      hint:"The sign of 4 − 2y changes at y = 2. Below this level y increases, and above it y decreases."});
  }
  return solutionStudy(i,j,{lo:0,hi:4,names:["y(0) = −1","y(0) = 1"],
    title:"One condition selects a curve",formula:"y'+y=x",bridge:"y=x-1+Ce^{-x}",
    f:(x,c)=>x-1+2*c*Math.exp(-x),dy:(x,c)=>1-2*c*Math.exp(-x),rate:(x,y)=>x-y,
    guide:"Find the initial value and slope on each curve. Estimate where the curve starting at 1 reaches its minimum.",
    hint:"At x = 0 the value is C − 1. With C = 2, the derivative vanishes when exp(x) = 2, between the samples at 0.5 and 1."});
}
function lab(key:FP2IntegratingFactorsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>factorTrial(key,v).report};
}
export const fp2IntegratingFactorsLabs:Record<FP2IntegratingFactorsModel,Activity>={
  fp2IntegratingFactorsBoth:lab("fp2IntegratingFactorsBoth","Linear and separable",[["sample",0,8,1],["Select the constant solution",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2IntegratingFactorsProduct:lab("fp2IntegratingFactorsProduct","Undo a product derivative",[["sample",0,8,1],["Switch to C = −1",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2IntegratingFactorsDivide:lab("fp2IntegratingFactorsDivide","Normalise the equation",[["sample",0,8,1],["Use the negative constant",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2IntegratingFactorsDecay:lab("fp2IntegratingFactorsDecay","Compare two starting levels",[["sample",0,8,1],["Start above equilibrium",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2IntegratingFactorsInitial:lab("fp2IntegratingFactorsInitial","Pin down the constant",[["sample",0,8,1],["Set y at zero to 1",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ])
};
export const isFP2IntegratingFactorsModel=(key:string):key is FP2IntegratingFactorsModel=>Object.hasOwn(fp2IntegratingFactorsLabs,key);
