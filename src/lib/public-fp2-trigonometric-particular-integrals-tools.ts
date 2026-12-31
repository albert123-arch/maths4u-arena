import type {Activity} from "./public-activities";
import {solutionStudy} from "./public-fp2-ode";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2TrigonometricPIModel="fp2TrigonometricPIPhase"|"fp2TrigonometricPISign"|"fp2TrigonometricPIFrequency"|"fp2TrigonometricPISum"|"fp2TrigonometricPIProduct";
export function waveTrial(model:FP2TrigonometricPIModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {sin,cos,exp,PI}=Math;
  if(model==="fp2TrigonometricPIPhase"){
    return solutionStudy(i,j,{lo:0,hi:2*PI,names:["cosine input","sine input"],title:"A quarter-turn of the input",
      formula:j?"y'+2y=5\\sin x":"y'+2y=5\\cos x",bridge:j?"y=-\\cos x+2\\sin x":"y=2\\cos x+\\sin x",
      f:(x,k)=>k?2*sin(x)-cos(x):2*cos(x)+sin(x),dy:(x,k)=>k?2*cos(x)+sin(x):cos(x)-2*sin(x),
      rate:(x,y)=>5*(j?sin(x):cos(x))-2*y,
      guide:"Read the height and slope at zero. Calculate the slope plus twice the height. Repeat at π/2. Which input does the solid curve follow?",
      hint:"At zero the cosine input gives 1 + 4 = 5. For the sine input the sum is 2 − 2 = 0. The field follows the selected equation."});
  }
  if(model==="fp2TrigonometricPISign"){
    return solutionStudy(i,j,{lo:0,hi:2*PI,names:["p = 2","p = −2"],title:"One forcing, opposite signs",
      formula:"y''+py'+5y=10\\sin x",bridge:"y=-\\tfrac p2\\cos x+2\\sin x",
      f:(x,k)=>(2*k-1)*cos(x)+2*sin(x),dy:(x,k)=>(1-2*k)*sin(x)+2*cos(x),
      guide:"Reverse the sign of the first derivative term. Compare heights and slopes at zero and at π/2. Which coefficient changed?",
      hint:"For either displayed value of p the cosine coefficient is −p/2. The sine coefficient stays at 2. The curves meet where the cosine is zero."});
  }
  if(model==="fp2TrigonometricPIFrequency"){
    return solutionStudy(i,j,{lo:0,hi:2*PI,names:["k = 1","k = 3"],title:"A sign change with frequency",
      formula:"y''+5y=4\\cos kx",bridge:"y=\\frac{4\\cos kx}{5-k^2}",
      f:(x,k)=>(1-2*k)*cos((1+2*k)*x),dy:(x,k)=>(2*k-1)*(1+2*k)*sin((1+2*k)*x),
      guide:"Count complete waves. Both inputs start at 4. Why do the two responses start on opposite sides of the axis?",
      hint:"A second derivative multiplies each cosine by −k². The multiplier 5 − k² changes from 4 to −4. The response reverses sign."});
  }
  if(model==="fp2TrigonometricPISum"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["no exponential","with exponential"],title:"A decaying gap between curves",
      formula:"y''+y=2-3\\cos 2x+6ke^{-x}",bridge:"y=2+\\cos 2x+3ke^{-x}",
      f:(x,k)=>2+cos(2*x)+3*k*exp(-x),dy:(x,k)=>-2*sin(2*x)-3*k*exp(-x),
      guide:"Set k to 0 or 1 by switching curves. Predict the vertical gap at zero, then at x = 2. Which part of the response persists?",
      hint:"The gap is 3 exp(−x). Its second derivative equals itself, so adding the gap contributes 6 exp(−x). Both curves keep the same oscillatory part."});
  }
  return solutionStudy(i,j,{lo:-2,hi:2,names:["C = 0","C = −2"],title:"A wave with a growing envelope",
    formula:"y'+y=e^x(4\\cos x-2\\sin x)",bridge:"y=2e^x\\cos x+Ce^{-x}",
    f:(x,k)=>2*exp(x)*cos(x)-2*k*exp(-x),dy:(x,k)=>2*exp(x)*(cos(x)-sin(x))+2*k*exp(-x),
    rate:(x,y)=>exp(x)*(4*cos(x)-2*sin(x))-y,
    guide:"Compare both curves at zero using the formula, then track the gap as x increases. Which term determines the difference?",
    hint:"The product contributes a height of 2 at zero. Taking C = −2 cancels that height. The difference has derivative equal to its negative."});
}
function lab(key:FP2TrigonometricPIModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>waveTrial(key,v).report};
}
export const fp2TrigonometricPILabs:Record<FP2TrigonometricPIModel,Activity>={
  fp2TrigonometricPIPhase:lab("fp2TrigonometricPIPhase","Rotate the forcing",[["sample",0,8,1],["Switch to a sine input",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2TrigonometricPISign:lab("fp2TrigonometricPISign","Trace the sign of the derivative",[["sample",0,8,1],["Reverse the derivative term",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2TrigonometricPIFrequency:lab("fp2TrigonometricPIFrequency","Compare two frequencies",[["sample",0,8,1],["Triple the frequency",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2TrigonometricPISum:lab("fp2TrigonometricPISum","Add a second response",[["sample",0,8,1],["Include the exponential",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2TrigonometricPIProduct:lab("fp2TrigonometricPIProduct","Differentiate a product",[["sample",0,8,1],["Start at the origin",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ])
};
export const isFP2TrigonometricPIModel=(key:string):key is FP2TrigonometricPIModel=>Object.hasOwn(fp2TrigonometricPILabs,key);
