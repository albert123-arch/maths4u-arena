import type {Activity} from "./public-activities";
import {solutionStudy} from "./public-fp2-ode";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2FirstSubstitutionModel="fp2FirstSubstitutionRatio"|"fp2FirstSubstitutionLost"|"fp2FirstSubstitutionSum"|"fp2FirstSubstitutionReciprocal"|"fp2FirstSubstitutionExponential";
export function ratioTrial(model:FP2FirstSubstitutionModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {exp,log}=Math;
  if(model==="fp2FirstSubstitutionRatio"){
    return solutionStudy(i,j,{lo:0.5,hi:2.5,names:["C = 0","C = 1"],title:"A product with a changing ratio",
      formula:"y'=1+y/x",bridge:"y=x(C+\\ln x)",
      f:(x,k)=>x*(k+log(x)),dy:(x,k)=>1+k+log(x),rate:(x,y)=>1+y/x,
      guide:"Compare y divided by x with the slope at each sample. Which quantity is greater? Change the value of y at x = 1 and try again.",
      hint:"Writing y = xu gives y′ = u + xu′. The equation requires xu′ = 1, so the slope is always one more than the ratio."});
  }
  if(model==="fp2FirstSubstitutionLost"){
    return solutionStudy(i,j,{lo:0.5,hi:4.5,names:["u = x/(x + 1)","u = 1"],title:"A line lost by division",
      formula:"y'=2y/x-(y/x)^2",bridge:"u=y/x,\\quad xu'=u(1-u)",
      f:(x,k)=>k?x:x*x/(x+1),dy:(x,k)=>k?1:1-1/(x+1)**2,rate:(x,y)=>2*y/x-(y/x)**2,
      guide:"Switch from the curved solution to the line. Check the slope on the line directly. Which second constant ratio would also give a solution?",
      hint:"Dividing by u(1 − u) requires checking both 0 and 1. They give y = 0 and y = x. The curved solution has ratio x/(x + 1)."});
  }
  if(model==="fp2FirstSubstitutionSum"){
    return solutionStudy(i,j,{lo:0,hi:1.5,names:["u = 1/(2 − x)","u = 0"],title:"Separate the sum x + y",
      formula:"y'=(x+y)^2-1",bridge:"u=x+y,\\quad u'=u^2",
      f:(x,k)=>(1-k)/(2-x)-x,dy:(x,k)=>(1-k)/(2-x)**2-1,rate:(x,y)=>(x+y)**2-1,
      guide:"Add x to the selected height. Predict the slope from the sum. Which curve has a constant slope? What happens to the other as x approaches 2 from below?",
      hint:"The zero sum gives y = −x. For the other curve x + y = 1/(2 − x), which becomes unbounded as x approaches 2 from below."});
  }
  if(model==="fp2FirstSubstitutionReciprocal"){
    return solutionStudy(i,j,{lo:0,hi:3,names:["positive solution","zero solution"],title:"A missing horizontal solution",
      formula:"y'=2y-y^2",bridge:"u=1/y,\\quad u'+2u=1",
      f:(x,k)=>2*(1-k)/(1+exp(-2*x)),dy:(x,k)=>4*(1-k)*exp(-2*x)/(1+exp(-2*x))**2,rate:(_,y)=>y*(2-y),
      guide:"Compare the rising curve with the horizontal one. Which one cannot be written using a finite reciprocal? Read the other equilibrium from the equation.",
      hint:"The positive solution starts at 1 and tends to 2. Setting y = 0 works directly. Taking its reciprocal would divide by zero."});
  }
  return solutionStudy(i,j,{lo:0,hi:4,names:["C = 0.5","C = 2"],title:"Keep the logarithm real",
    formula:"y'=(x+1)e^{-y}",bridge:"e^y=\\tfrac12x^2+x+C",
    f:(x,k)=>log((x+1)**2/2+1.5*k),dy:(x,k)=>(x+1)/((x+1)**2/2+1.5*k),rate:(x,y)=>(x+1)*exp(-y),
    guide:"Compare the initial slopes. Complete the square in the expression for exp(y). Which curve cannot be continued through x = −1?",
    hint:"For C = 0.5 the argument is half the square of x + 1. It vanishes at −1. For C = 2 the minimum argument is 1.5, so every real x is allowed."});
}
function lab(key:FP2FirstSubstitutionModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>ratioTrial(key,v).report};
}
export const fp2FirstSubstitutionLabs:Record<FP2FirstSubstitutionModel,Activity>={
  fp2FirstSubstitutionRatio:lab("fp2FirstSubstitutionRatio","Differentiate a ratio",[["sample",0,8,1],["Raise the initial ratio",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2FirstSubstitutionLost:lab("fp2FirstSubstitutionLost","Rescue a straight line",[["sample",0,8,1],["Show the lost line",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2FirstSubstitutionSum:lab("fp2FirstSubstitutionSum","Separate a moving sum",[["sample",0,8,1],["Show the zero sum",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2FirstSubstitutionReciprocal:lab("fp2FirstSubstitutionReciprocal","Recover a missing equilibrium",[["sample",0,8,1],["Select the equilibrium",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2FirstSubstitutionExponential:lab("fp2FirstSubstitutionExponential","Check a logarithm",[["sample",0,8,1],["Change the integration constant",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ])
};
export const isFP2FirstSubstitutionModel=(key:string):key is FP2FirstSubstitutionModel=>Object.hasOwn(fp2FirstSubstitutionLabs,key);
