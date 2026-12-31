import type {Activity} from "./public-activities";
import {solutionStudy} from "./public-fp2-ode";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2FurtherFirstOrderModel="fp2FurtherFirstOrderRational"|"fp2FurtherFirstOrderCircular"|"fp2FurtherFirstOrderHyperbolic"|"fp2FurtherFirstOrderParts"|"fp2FurtherFirstOrderLimit";
export function variableTrial(model:FP2FurtherFirstOrderModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {sin,cos,sinh,cosh,tanh,log}=Math;
  if(model==="fp2FurtherFirstOrderRational"){
    return solutionStudy(i,j,{lo:-2,hi:2,names:["C = −2","C = 2"],title:"Compare the vertical gap",
      formula:"y'+\\frac{2x}{1+x^2}y=1",bridge:"(1+x^2)y=x+x^3/3+C",
      f:(x,k)=>(x+x**3/3+4*k-2)/(1+x*x),dy:(x,k)=>1-2*x*(x+x**3/3+4*k-2)/(1+x*x)**2,
      rate:(x,y)=>1-2*x*y/(1+x*x),
      guide:"Compare the gap between the two curves at x = 0, 1 and 2. Why does the gap have the same size at opposite inputs?",
      hint:"The difference of the product constants is 4. Dividing by 1 + x² gives a positive, even function."});
  }
  if(model==="fp2FurtherFirstOrderCircular"){
    return solutionStudy(i,j,{lo:0.25,hi:3,names:["C = 1","C = 0"],title:"Two ends of the sine interval",
      formula:"y'+y\\cot x=2\\cos x",bridge:"y\\sin x=\\sin^2 x+C",
      f:(x,k)=>sin(x)+(1-k)/sin(x),dy:(x,k)=>cos(x)*(1-(1-k)/sin(x)**2),
      rate:(x,y)=>2*cos(x)-y*cos(x)/sin(x),
      guide:"Work in radians between 0 and π. Compare the curves near each endpoint. Is cot x defined at zero?",
      hint:"Only C = 0 keeps y bounded at both ends. The differential equation itself still excludes both endpoints."});
  }
  if(model==="fp2FurtherFirstOrderHyperbolic"){
    return solutionStudy(i,j,{lo:-2,hi:2,names:["y(0) = 0","y(0) = 2"],title:"A non-zero factor for all x",
      formula:"y'+y\\tanh x=1",bridge:"y\\cosh x=\\sinh x+C",
      f:(x,k)=>tanh(x)+2*k/cosh(x),dy:(x,k)=>(1-2*k*sinh(x))/cosh(x)**2,
      rate:(x,y)=>1-y*tanh(x),
      guide:"Compare slopes at the origin, then at x = 1. Which curve has a turning point between the two samples?",
      hint:"Both slopes equal 1 at zero. The curve with C = 2 turns when sinh x = 1/2. The factor cosh x stays positive."});
  }
  if(model==="fp2FurtherFirstOrderParts"){
    return solutionStudy(i,j,{lo:1,hi:5,names:["C = 2","C = 0"],title:"Inspect the integrated product",
      formula:"y'+y/x=2\\ln x",bridge:"xy=x^2\\ln x-x^2/2+C",
      f:(x,k)=>x*log(x)-x/2+2*(1-k)/x,dy:(x,k)=>log(x)+0.5-2*(1-k)/(x*x),
      rate:(x,y)=>2*log(x)-y/x,
      guide:"At x = 1 the right side is zero. Check how a change in the constant changes the sign of the slope there.",
      hint:"The derivative of x² ln x includes an extra x. Subtract x²/2 before adding the constant and dividing by x."});
  }
  return solutionStudy(i,j,{lo:0.25,hi:2.25,names:["C = 0","C = 1"],title:"A finite limit at a missing point",
    formula:"y'+y\\coth x=\\cosh x",bridge:"y=\\tfrac12\\sinh x+\\frac{C}{\\sinh x}",
    f:(x,k)=>sinh(x)/2+k/sinh(x),dy:(x,k)=>cosh(x)*(0.5-k/sinh(x)**2),
    rate:(x,y)=>cosh(x)-y/tanh(x),
    guide:"Move left towards zero from the positive side. Decide which solution can have a finite limit and predict that limit.",
    hint:"As x tends to zero from above, sinh x tends to zero. A non-zero constant produces an unbounded term."});
}
function lab(key:FP2FurtherFirstOrderModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>variableTrial(key,v).report};
}
export const fp2FurtherFirstOrderLabs:Record<FP2FurtherFirstOrderModel,Activity>={
  fp2FurtherFirstOrderRational:lab("fp2FurtherFirstOrderRational","Find a logarithmic derivative",[["sample",0,8,1],["Set C to 2",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2FurtherFirstOrderCircular:lab("fp2FurtherFirstOrderCircular","Separate the endpoints",[["sample",0,8,1],["Select the bounded curve",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2FurtherFirstOrderHyperbolic:lab("fp2FurtherFirstOrderHyperbolic","Fit a hyperbolic solution",[["sample",0,8,1],["Use the second initial value",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2FurtherFirstOrderParts:lab("fp2FurtherFirstOrderParts","Integrate a product",[["sample",0,8,1],["Set C to zero",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2FurtherFirstOrderLimit:lab("fp2FurtherFirstOrderLimit","Read a one-sided limit",[["sample",0,8,1],["Add a singular term",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ])
};
export const isFP2FurtherFirstOrderModel=(key:string):key is FP2FurtherFirstOrderModel=>Object.hasOwn(fp2FurtherFirstOrderLabs,key);
