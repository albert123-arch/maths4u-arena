import type {Activity} from "./public-activities";
import {solutionStudy} from "./public-fp2-ode";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2PolynomialExponentialPIModel="fp2PolynomialExponentialPIConstant"|"fp2PolynomialExponentialPILinear"|"fp2PolynomialExponentialPIQuadratic"|"fp2PolynomialExponentialPIExponential"|"fp2PolynomialExponentialPICombined";
export function particularTrial(model:FP2PolynomialExponentialPIModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {exp,sin,cos}=Math;
  if(model==="fp2PolynomialExponentialPIConstant"){
    return solutionStudy(i,j,{lo:0,hi:2,names:["C = 0","C = 2"],title:"One forcing, two solutions",
      formula:"y'+2y=6",bridge:"y=3+Ce^{-2x}",
      f:(x,k)=>3+2*k*exp(-2*x),dy:(x,k)=>-4*k*exp(-2*x),rate:(_,y)=>6-2*y,
      guide:"Compare the two starting heights and slopes. Use each pair to calculate the left side. Does a different starting value change the forcing?",
      hint:"The horizontal solution gives 0 + 2 × 3. The second curve begins with −4 + 2 × 5. Both sums equal 6, as they do at every sample."});
  }
  if(model==="fp2PolynomialExponentialPILinear"){
    return solutionStudy(i,j,{lo:0,hi:3,names:["C = 0","C = 3"],title:"A line plus a decaying term",
      formula:"y''+3y'+2y=4x+1",bridge:"y=2x-\\tfrac52+Ce^{-x}",
      f:(x,k)=>2*x-2.5+3*k*exp(-x),dy:(x,k)=>2-3*k*exp(-x),
      guide:"Start with the line. Predict the change in height and slope at zero after adding a multiple of exp(−x). Follow the gap to the right.",
      hint:"The straight line contributes 4x + 1. The added term contributes zero because 1 − 3 + 2 = 0. The other complementary coefficient is held at zero."});
  }
  if(model==="fp2PolynomialExponentialPIQuadratic"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["C = 0","C = −3"],title:"A new slope at a fixed point",
      formula:"y''+2y'+y=x^2",bridge:"y=x^2-4x+6+Cxe^{-x}",
      f:(x,k)=>x*x-4*x+6-3*k*x*exp(-x),dy:(x,k)=>2*x-4+3*k*(x-1)*exp(-x),
      guide:"Compare the heights and slopes at zero. Find the sample where the slopes agree and the vertical gap is greatest.",
      hint:"The difference is a multiple of x exp(−x). Its derivative vanishes at x = 1. The added term comes from the repeated root −1."});
  }
  if(model==="fp2PolynomialExponentialPIExponential"){
    return solutionStudy(i,j,{lo:0,hi:2,names:["C = 0","C = −2"],title:"Keep the growing term",
      formula:"y''+3y'+2y=12e^x",bridge:"y=2e^x+Ce^{-2x}",
      f:(x,k)=>2*exp(x)-2*k*exp(-2*x),dy:(x,k)=>2*exp(x)+4*k*exp(-2*x),
      guide:"Switch to the curve through the origin. Compare the slopes there. Decide which exponential controls each curve for large positive x.",
      hint:"The coefficient of exp(x) is fixed by the forcing. The root −2 contributes a decaying term which can cancel the initial height."});
  }
  return solutionStudy(i,j,{lo:-1,hi:1,names:["C = 0","C = 2"],title:"A sum and an oscillation",
    formula:"y''+4y=8x+5e^x",bridge:"y=2x+e^x+C\\cos 2x",
    f:(x,k)=>2*x+exp(x)+2*k*cos(2*x),dy:(x,k)=>2+exp(x)-4*k*sin(2*x),
    guide:"Read the value and slope at zero. Which of them changes when you add the cosine? Estimate where the curves cross.",
    hint:"The added term has zero derivative at zero and vanishes at x = ±π/4 in the display. Its second derivative cancels four times the term."});
}
function lab(key:FP2PolynomialExponentialPIModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>particularTrial(key,v).report};
}
export const fp2PolynomialExponentialPILabs:Record<FP2PolynomialExponentialPIModel,Activity>={
  fp2PolynomialExponentialPIConstant:lab("fp2PolynomialExponentialPIConstant","Start with one solution",[["sample",0,8,1],["Add a decaying term",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2PolynomialExponentialPILinear:lab("fp2PolynomialExponentialPILinear","Complete a linear trial",[["sample",0,8,1],["Change the initial height",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2PolynomialExponentialPIQuadratic:lab("fp2PolynomialExponentialPIQuadratic","Recover the lower terms",[["sample",0,8,1],["Include the repeated-root term",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2PolynomialExponentialPIExponential:lab("fp2PolynomialExponentialPIExponential","Compare two rates",[["sample",0,8,1],["Cancel the starting value",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2PolynomialExponentialPICombined:lab("fp2PolynomialExponentialPICombined","Combine two forcing terms",[["sample",0,8,1],["Add an oscillation",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ])
};
export const isFP2PolynomialExponentialPIModel=(key:string):key is FP2PolynomialExponentialPIModel=>Object.hasOwn(fp2PolynomialExponentialPILabs,key);
