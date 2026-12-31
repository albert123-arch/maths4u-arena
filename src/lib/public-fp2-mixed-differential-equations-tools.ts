import type {Activity} from "./public-activities";
import {solutionStudy} from "./public-fp2-ode";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2MixedEquationsModel="fp2MixedEquationsLinear"|"fp2MixedEquationsMixed"|"fp2MixedEquationsBranch"|"fp2MixedEquationsVariable"|"fp2MixedEquationsSensor";
export function mixedEquationTrial(model:FP2MixedEquationsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {exp,cos,sin,log,sqrt,asinh}=Math;
  if(model==="fp2MixedEquationsLinear"){
    const value=(x:number,k:number)=>(2*asinh(x)+2*k)/sqrt(1+x*x);
    return solutionStudy(i,j,{lo:0,hi:4,names:["initial height 0","initial height 2"],title:"Can a higher start shift a peak?",
      formula:"(1+x^2)y'+xy=2",bridge:"\\sqrt{1+x^2}\\,y=2\\sinh^{-1}x+C",
      f:value,dy:(x,k)=>2/(1+x*x)-x*(2*asinh(x)+2*k)/(1+x*x)**1.5,rate:(x,y)=>(2-x*y)/(1+x*x),
      guide:"Compare the sign of each slope at x = 1. Use the product xy to decide whether each curve is rising or falling there.",
      hint:"A horizontal tangent requires xy = 2. At x = 1 the lower curve is still rising and the upper curve is already falling. The starting slopes are equal."});
  }
  if(model==="fp2MixedEquationsMixed"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["initial slope 6","initial slope 4"],title:"Fixed input, changing data",
      formula:"y''+3y'+2y=4+6e^{-x}",bridge:"y=2+(6x+A)e^{-x}-Ae^{-2x}",
      f:(x,k)=>2+(6*x-2*k)*exp(-x)+2*k*exp(-2*x),dy:(x,k)=>(6-6*x+2*k)*exp(-x)-4*k*exp(-2*x),
      guide:"Both curves start at 2. Inspect their tangents at zero and their heights at x = 4. Which term controls the common limiting value?",
      hint:"The extra factor x accounts for the overlapping rate −1. Every exponential term, including x exp(−x), tends to zero. The constant 2 remains."});
  }
  if(model==="fp2MixedEquationsBranch"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["positive solution","negative solution"],title:"Which sign survives the data?",
      formula:"yy''+(y')^2+2y^2=10",bridge:"y^2=5-4\\cos 2x",
      f:(x,k)=>(1-2*k)*sqrt(5-4*cos(2*x)),dy:(x,k)=>(1-2*k)*4*sin(2*x)/sqrt(5-4*cos(2*x)),
      guide:"Compare both signs. Estimate the distance of the closest point to the horizontal axis. Can a continuous solution change sign?",
      hint:"The square lies between 1 and 9. The magnitude is at least 1. The initial sign persists because neither curve can reach zero."});
  }
  if(model==="fp2MixedEquationsVariable"){
    return solutionStudy(i,j,{lo:1,hi:5,names:["slope 4","slope 2"],title:"A wave on a logarithmic scale",
      formula:"x^2y''+xy'+y=4\\ln x",bridge:"y=4\\ln x+2\\cos(\\ln x)+B\\sin(\\ln x)",
      f:(x,k)=>4*log(x)+2*cos(log(x))-2*k*sin(log(x)),dy:(x,k)=>(4-2*sin(log(x))-2*k*cos(log(x)))/x,
      guide:"At x = 1 compare the slopes. Multiply a later slope by x. Does this give the derivative of the transformed function at t = ln x?",
      hint:"The derivative in t is 4 − 2 sin t + B cos t. The original slope is this expression divided by x. Here B is 0 or −2."});
  }
  return solutionStudy(i,j,{lo:0,hi:4,names:["initial value 4","initial value 5"],title:"Does the tangent mark a peak?",
    formula:"y'+y=4+2xe^{-x}",bridge:"y=4+(x^2+C)e^{-x}",
    f:(x,k)=>4+(x*x+k)*exp(-x),dy:(x,k)=>(2*x-x*x-k)*exp(-x),rate:(x,y)=>4+2*x*exp(-x)-y,
    guide:"Compare slopes either side of x = 1 and x = 2. Which curve has a horizontal tangent without changing direction?",
    hint:"For C = 1 the derivative is −(x − 1)² exp(−x), nonpositive on both sides of 1. For C = 0 the derivative changes from positive to negative at 2."});
}
function lab(key:FP2MixedEquationsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>mixedEquationTrial(key,v).report};
}
export const fp2MixedEquationsLabs:Record<FP2MixedEquationsModel,Activity>={
  fp2MixedEquationsLinear:lab("fp2MixedEquationsLinear","Test a weighted slope",[["sample",0,8,1],["Set the initial value to 2",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2MixedEquationsMixed:lab("fp2MixedEquationsMixed","Verify both inputs",[["sample",0,8,1],["Reduce the initial rate",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2MixedEquationsBranch:lab("fp2MixedEquationsBranch","Recover the original curve",[["sample",0,8,1],["Switch initial sign",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2MixedEquationsVariable:lab("fp2MixedEquationsVariable","Return to the x scale",[["sample",0,8,1],["Reduce the slope at one",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2MixedEquationsSensor:lab("fp2MixedEquationsSensor","Decide if a peak occurs",[["sample",0,8,1],["Increase the initial reading",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ])
};
export const isFP2MixedEquationsModel=(key:string):key is FP2MixedEquationsModel=>Object.hasOwn(fp2MixedEquationsLabs,key);
