import type {Activity} from "./public-activities";
import {solutionStudy} from "./public-fp2-ode";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2EquationModelsModel="fp2EquationModelsBalance"|"fp2EquationModelsPeak"|"fp2EquationModelsGrowth"|"fp2EquationModelsDamping"|"fp2EquationModelsPeriodic";
export function timeModelTrial(model:FP2EquationModelsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {exp,sin,cos}=Math;
  if(model==="fp2EquationModelsBalance"){
    return solutionStudy(i,j,{lo:0,hi:12,names:["0 g initially","60 g initially"],title:"Approach a steady dye mass",
      formula:"y'=10-\\tfrac14y",bridge:"y=40+(y_0-40)e^{-x/4}",
      f:(x,k)=>40+(60*k-40)*exp(-x/4),dy:(x,k)=>(10-15*k)*exp(-x/4),rate:(_,y)=>10-y/4,
      guide:"Here x is time in minutes and y is dye mass in grams. Read each initial rate. Find the horizontal level at which the field has slope zero.",
      hint:"The inflow supplies 10 g/min. At 40 g the outflow removes exactly 10 g/min. A mass above 40 g falls, while a smaller mass rises."});
  }
  if(model==="fp2EquationModelsPeak"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["0 mg initially","3 mg initially"],title:"When does the mass peak?",
      formula:"y'+y=6e^{-x}",bridge:"y=(6x+y_0)e^{-x}",
      f:(x,k)=>(6*x+3*k)*exp(-x),dy:(x,k)=>(6-6*x-3*k)*exp(-x),rate:(x,y)=>6*exp(-x)-y,
      guide:"Here x is time in hours and y is a mass in mg. Find the sample at which the slope changes sign. Does adding an initial mass move the peak earlier or later?",
      hint:"The peak occurs when y equals 6 exp(−x). Starting at zero gives a peak after one hour. Starting at 3 mg gives a peak after half an hour."});
  }
  if(model==="fp2EquationModelsGrowth"){
    return solutionStudy(i,j,{lo:0,hi:3,names:["initial slope −2","initial slope −0.5"],title:"A small growing component",
      formula:"y''+y'-2y=-8",bridge:"y=4+Ae^x+(1-A)e^{-2x}",
      f:(x,k)=>4+k*exp(x)/2+(1-k/2)*exp(-2*x),dy:(x,k)=>k*exp(x)/2-(2-k)*exp(-2*x),
      guide:"Time x is in seconds and displacement y in cm. Both curves begin at 5 cm and fall at first. Which one stays bounded as time increases?",
      hint:"The initial slope is 3A − 2. Only the slope −2 removes the growing term. With slope −0.5 the positive exponential eventually dominates."});
  }
  if(model==="fp2EquationModelsDamping"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["free oscillation","damped"],title:"A shrinking envelope",
      formula:j?"y''+2y'+5y=15":"y''+4y=12",bridge:j?"y=3+2e^{-x}\\cos 2x":"y=3+2\\cos 2x",
      f:(x,k)=>3+2*exp(-k*x)*cos(2*x),dy:(x,k)=>-2*exp(-k*x)*(k*cos(2*x)+2*sin(2*x)),
      guide:"Time x is in seconds and height y in cm. Compare two models with the same centre and angular frequency. Inspect their initial slopes and later deviations from 3 cm.",
      hint:"The free motion keeps amplitude 2 cm. The damped deviation is bounded by 2 exp(−x) cm, which shrinks to zero. The two initial slopes differ."});
  }
  return solutionStudy(i,j,{lo:0,hi:8,names:["initial value 9","initial value 5"],title:"A persistent periodic response",
    formula:"y'+y=6+7\\cos x+\\sin x",bridge:"y=6+3\\cos x+4\\sin x+Ce^{-x}",
    f:(x,k)=>6+3*cos(x)+4*sin(x)-4*k*exp(-x),dy:(x,k)=>-3*sin(x)+4*cos(x)+4*k*exp(-x),
    rate:(x,y)=>6+7*cos(x)+sin(x)-y,
    guide:"Time x is in hours and y is a sensor reading in volts. Follow the gap between the two signals. Does a shrinking gap mean a constant final reading?",
    hint:"Their difference is 4 exp(−x) V, but the shared wave has amplitude 5 V and centre 6 V. The gap tends to zero while the signals keep oscillating."});
}
function lab(key:FP2EquationModelsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>timeModelTrial(key,v).report};
}
export const fp2EquationModelsLabs:Record<FP2EquationModelsModel,Activity>={
  fp2EquationModelsBalance:lab("fp2EquationModelsBalance","Balance input and removal",[["sample",0,8,1],["Begin with 60 g",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2EquationModelsPeak:lab("fp2EquationModelsPeak","Move the peak",[["sample",0,8,1],["Add 3 mg at the start",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2EquationModelsGrowth:lab("fp2EquationModelsGrowth","Suppress a growing mode",[["sample",0,8,1],["Change the launch rate",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2EquationModelsDamping:lab("fp2EquationModelsDamping","Compare damping",[["sample",0,8,1],["Include resistance",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2EquationModelsPeriodic:lab("fp2EquationModelsPeriodic","Track a periodic input",[["sample",0,8,1],["Reduce the initial reading",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ])
};
export const isFP2EquationModelsModel=(key:string):key is FP2EquationModelsModel=>Object.hasOwn(fp2EquationModelsLabs,key);
