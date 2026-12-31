import type {Activity} from "./public-activities";
import {solutionStudy} from "./public-fp2-ode";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2DependentChangeModel="fp2DependentChangeProduct"|"fp2DependentChangeWeight"|"fp2DependentChangeSquare"|"fp2DependentChangeRoot"|"fp2DependentChangeLog";
export function dependentTrial(model:FP2DependentChangeModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {sin,cos,exp,sqrt,log}=Math;
  if(model==="fp2DependentChangeProduct"){
    return solutionStudy(i,j,{lo:0.5,hi:2.5,names:["slope 1","slope 3"],title:"A shared value at x = 1",
      formula:"xy''+2y'=6x",bridge:"u=xy,\\quad u''=6x",
      f:(x,k)=>x*x+1+2*k+(1-2*k)/x,dy:(x,k)=>2*x-(1-2*k)/(x*x),
      guide:"At x = 1 the two heights agree. Calculate the slope of u = xy for each curve there. Compare it with the slope of y.",
      hint:"At x = 1 we have u′ = y + y′. The heights are 3 and the slopes of y are 1 and 3. The slopes of u are therefore 4 and 6."});
  }
  if(model==="fp2DependentChangeWeight"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["slope −1","slope 1"],title:"Remove exponential decay",
      formula:"y''+2y'+2y=0",bridge:"u=e^xy,\\quad u''+u=0",
      f:(x,k)=>exp(-x)*(cos(x)+2*k*sin(x)),dy:(x,k)=>exp(-x)*((2*k-1)*cos(x)-(1+2*k)*sin(x)),
      guide:"Compare the two slopes at zero. Compute u′ there. Why does only one transformed solution need a sine term?",
      hint:"The transformed slope is y(0) + y′(0). Here it is 0 or 2, which is exactly the coefficient of sin x in u."});
  }
  if(model==="fp2DependentChangeSquare"){
    return solutionStudy(i,j,{lo:-2,hi:2,names:["positive branch","negative branch"],title:"One square, two signs",
      formula:"yy''+(y')^2=1",bridge:"u=y^2=x^2+4",
      f:(x,k)=>(1-2*k)*sqrt(x*x+4),dy:(x,k)=>(1-2*k)*x/sqrt(x*x+4),
      guide:"At the same x compare the two heights and slopes. Calculate 2y times the slope on both branches. What information did squaring erase?",
      hint:"Both branches give 2y y′ = 2x. Squaring erases the sign of y. The initial height selects a branch, and the two branches never meet."});
  }
  if(model==="fp2DependentChangeRoot"){
    return solutionStudy(i,j,{lo:0,hi:2,names:["minimum 1","minimum 4"],title:"Undo the square root",
      formula:"2yy''-(y')^2=8y^{3/2}",bridge:"u=\\sqrt y=(x-1)^2+c",
      f:(x,k)=>((x-1)**2+1+k)**2,dy:(x,k)=>4*(x-1)*((x-1)**2+1+k),
      guide:"At x = 0 compare y′ divided by twice the square root of y. Do the two transformed slopes agree? Find both minimum heights.",
      hint:"Both curves have transformed slope −2 at zero. The minima of u are 1 and 2, so the minimum values of y are 1 and 4."});
  }
  return solutionStudy(i,j,{lo:0,hi:1.4,names:["B = 0","B = 1"],title:"Before the logarithm fails",
    formula:"y''+(y')^2=-1",bridge:"e^y=\\cos x+B\\sin x",
    f:(x,k)=>log(cos(x)+k*sin(x)),dy:(x,k)=>(k*cos(x)-sin(x))/(cos(x)+k*sin(x)),
    guide:"Compare the slopes near the right edge. Which solution can pass through π/2? Use the sign of the logarithm argument to justify the answer.",
    hint:"The cosine vanishes at π/2, while cosine plus sine is 1 there. For B = 1 the first positive zero of the argument occurs at 3π/4."});
}
function lab(key:FP2DependentChangeModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>dependentTrial(key,v).report};
}
export const fp2DependentChangeLabs:Record<FP2DependentChangeModel,Activity>={
  fp2DependentChangeProduct:lab("fp2DependentChangeProduct","Multiply the unknown by x",[["sample",0,8,1],["Raise the initial slope",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2DependentChangeWeight:lab("fp2DependentChangeWeight","Remove a first derivative",[["sample",0,8,1],["Start with positive slope",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2DependentChangeSquare:lab("fp2DependentChangeSquare","Select the sign of a root",[["sample",0,8,1],["Take the negative branch",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2DependentChangeRoot:lab("fp2DependentChangeRoot","Recover the positive square root",[["sample",0,8,1],["Raise the minimum",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2DependentChangeLog:lab("fp2DependentChangeLog","Inspect the interval",[["sample",0,8,1],["Include a sine term",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ])
};
export const isFP2DependentChangeModel=(key:string):key is FP2DependentChangeModel=>Object.hasOwn(fp2DependentChangeLabs,key);
