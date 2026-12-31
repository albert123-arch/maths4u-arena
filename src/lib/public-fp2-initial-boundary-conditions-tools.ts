import type {Activity} from "./public-activities";
import {solutionStudy} from "./public-fp2-ode";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2BoundaryDataModel="fp2BoundaryDataPoint"|"fp2BoundaryDataSlope"|"fp2BoundaryDataRepeated"|"fp2BoundaryDataEndpoints"|"fp2BoundaryDataInput";
export function boundaryTrial(model:FP2BoundaryDataModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {exp,sin,cos,PI,LN2}=Math;
  if(model==="fp2BoundaryDataPoint"){
    return solutionStudy(i,j,{lo:0,hi:4*LN2,names:["C = 4","C = −4"],title:"Data away from the origin",
      formula:"y'+2y=2x+5",bridge:"y=x+2+Ce^{-2x}",
      f:(x,k)=>x+2+(4-8*k)*exp(-2*x),dy:(x,k)=>1-(8-16*k)*exp(-2*x),rate:(x,y)=>2*x+5-2*y,
      guide:"Move to sample 2 where x = ln 2. Compare the two heights there and at zero. Explain why the gap has changed.",
      hint:"At ln 2 the exponential equals a quarter. The difference in the two values of C is 8, so the gap shrinks from 8 to 2."});
  }
  if(model==="fp2BoundaryDataSlope"){
    return solutionStudy(i,j,{lo:0,hi:2,names:["slope 0","slope −3"],title:"Same height, different slopes",
      formula:"y''+3y'+2y=4x+6",bridge:"y=Ae^{-x}+Be^{-2x}+2x",
      f:(x,k)=>(4-3*k)*exp(-x)+(3*k-1)*exp(-2*x)+2*x,dy:(x,k)=>(3*k-4)*exp(-x)+(2-6*k)*exp(-2*x)+2,
      guide:"Both curves begin at height 3. Compare their tangents there, then follow the change in height. Does the line 2x contribute to the starting slope?",
      hint:"The slope is −A − 2B + 2 at zero. The pairs (4, −1) and (1, 2) give slopes 0 and −3 respectively. Both have A + B = 3."});
  }
  if(model==="fp2BoundaryDataRepeated"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["slope 0","slope 4"],title:"The product rule at zero",
      formula:"y''+2y'+y=2",bridge:"y=2+(-2+Bx)e^{-x}",
      f:(x,k)=>2+(-2+(4*k-2)*x)*exp(-x),dy:(x,k)=>(4*k+(2-4*k)*x)*exp(-x),
      guide:"Use the initial slope to infer B. Which solution rises above 2? Find the sample at which that solution turns.",
      hint:"At zero the slope is B + 2. For B = 2 the derivative is (4 − 2x) exp(−x), so the maximum is at x = 2. For B = −2 the curve rises towards 2."});
  }
  if(model==="fp2BoundaryDataEndpoints"){
    return solutionStudy(i,j,{lo:0,hi:PI,names:["B = 1","B = −1"],title:"Two endpoints, many solutions",
      formula:"y''+y=0",bridge:"y=2\\cos x+B\\sin x",
      f:(x,k)=>2*cos(x)+(1-2*k)*sin(x),dy:(x,k)=>-2*sin(x)+(1-2*k)*cos(x),
      guide:"Compare heights at both endpoints. Inspect the midpoint, then the initial slope. Which extra measurement could identify B?",
      hint:"At 0 and π the sine vanishes. Both endpoint values are independent of B. The value at π/2 and the slope at zero each equal B."});
  }
  return solutionStudy(i,j,{lo:0,hi:PI,names:["F = 4","F = 8"],title:"An inverse problem",
    formula:"y''+4y=F",bridge:"y=\\tfrac F4+(1-\\tfrac F4)\\cos 2x+\\sin 2x",
    f:(x,k)=>1+k-k*cos(2*x)+sin(2*x),dy:(x,k)=>2*k*sin(2*x)+2*cos(2*x),
    guide:"Both curves begin at height 1 with slope 2. Measure the height at π/2. Can the starting data alone tell you the forcing?",
    hint:"At π/2 the height is F/2 − 1. Heights 1 and 3 correspond to inputs 4 and 8. Both satisfy exactly the same initial data."});
}
function lab(key:FP2BoundaryDataModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>boundaryTrial(key,v).report};
}
export const fp2BoundaryDataLabs:Record<FP2BoundaryDataModel,Activity>={
  fp2BoundaryDataPoint:lab("fp2BoundaryDataPoint","Fit a nonzero starting point",[["sample",0,8,1],["Lower the value at log 2",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2BoundaryDataSlope:lab("fp2BoundaryDataSlope","Set the initial slope",[["sample",0,8,1],["Set the slope to −3",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2BoundaryDataRepeated:lab("fp2BoundaryDataRepeated","Differentiate both factors",[["sample",0,8,1],["Launch with slope 4",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2BoundaryDataEndpoints:lab("fp2BoundaryDataEndpoints","Test two endpoints",[["sample",0,8,1],["Reflect the middle height",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2BoundaryDataInput:lab("fp2BoundaryDataInput","Infer an unknown input",[["sample",0,8,1],["Double the forcing",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ])
};
export const isFP2BoundaryDataModel=(key:string):key is FP2BoundaryDataModel=>Object.hasOwn(fp2BoundaryDataLabs,key);
