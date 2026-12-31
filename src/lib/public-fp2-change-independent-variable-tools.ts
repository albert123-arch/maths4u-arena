import type {Activity} from "./public-activities";
import {solutionStudy} from "./public-fp2-ode";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2IndependentChangeModel="fp2IndependentChangeScale"|"fp2IndependentChangeRepeated"|"fp2IndependentChangeInverse"|"fp2IndependentChangeSquare"|"fp2IndependentChangeForcing";
export function independentTrial(model:FP2IndependentChangeModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {log,cos,sin,sqrt}=Math;
  if(model==="fp2IndependentChangeScale"){
    return solutionStudy(i,j,{lo:0.5,hi:2.5,names:["slope 0","slope 2"],title:"A parabola in logarithmic time",
      formula:"x^2y''+xy'=2",bridge:"t=\\ln x,\\quad Y=t^2+Bt+1",
      f:(x,k)=>log(x)**2+2*k*log(x)+1,dy:(x,k)=>(2*log(x)+2*k)/x,
      guide:"Multiply the displayed slope by x. Compare this with 2 ln x. What is the difference for each of the two curves?",
      hint:"The transformed slope is x times the original slope. It equals 2 ln x + B. At x = 1 the two slopes agree with their transformed values."});
  }
  if(model==="fp2IndependentChangeRepeated"){
    return solutionStudy(i,j,{lo:0.5,hi:2.5,names:["B = −1","B = 1"],title:"A logarithm beside a power",
      formula:"x^2y''-3xy'+4y=0",bridge:"y=x^2(1+B\\ln x)",
      f:(x,k)=>x*x*(1+(2*k-1)*log(x)),dy:(x,k)=>x*(2+(2*k-1)*(2*log(x)+1)),
      guide:"Compare the heights and slopes at x = 1. Divide the height by the square of x. Which curve has a decreasing ratio?",
      hint:"The height is 1 and the slope is 2 + B at x = 1. The ratio is 1 + B ln x, decreasing when B = −1."});
  }
  if(model==="fp2IndependentChangeInverse"){
    return solutionStudy(i,j,{lo:1,hi:3,names:["A = 0","A = −2"],title:"A decreasing new variable",
      formula:"x^4y''+2x^3y'=2",bridge:"t=1/x,\\quad Y=t^2+At+1",
      f:(x,k)=>1/(x*x)-2*k/x+1,dy:(x,k)=>(2*k*x-2)/(x**3),
      guide:"As x grows, does t increase or decrease? At x = 2 multiply the slope by −4. Check the result against the derivative of the quadratic in t.",
      hint:"Here dt/dx = −1/x². At x = 2 we have t = 1/2, so the transformed slope is 1 + A. Its sign is opposite to that of the original slope."});
  }
  if(model==="fp2IndependentChangeSquare"){
    return solutionStudy(i,j,{lo:1,hi:9,names:["initial slope 0","initial slope 1"],title:"A wave in square-root time",
      formula:"4xy''+2y'+y=0",bridge:"t=\\sqrt x,\\quad Y''+Y=0",
      f:(x,k)=>cos(sqrt(x)-1)+2*k*sin(sqrt(x)-1),dy:(x,k)=>(-sin(sqrt(x)-1)+2*k*cos(sqrt(x)-1))/(2*sqrt(x)),
      guide:"Use x = 1, 4 and 9 to compare equal steps of t. Convert the displayed slopes by multiplying by twice the square root of x.",
      hint:"The time steps 1 to 2 and 2 to 3 correspond to unequal x steps. The transformed initial slope is twice the original one, so it is 0 or 2."});
  }
  return solutionStudy(i,j,{lo:1,hi:5,names:["D = 0","D = 1"],title:"A line and a logarithmic wave",
    formula:"x^2y''+xy'+4y=5x",bridge:"y=x+\\cos(2\\ln x)+D\\sin(2\\ln x)",
    f:(x,k)=>x+cos(2*log(x))+k*sin(2*log(x)),dy:(x,k)=>1+2*(k*cos(2*log(x))-sin(2*log(x)))/x,
    guide:"Subtract x from the height. Compare the resulting deviations from the line. What happens to the two starting slopes when the sine term is switched?",
    hint:"The particular integral x has slope 1. The cosine term contributes zero slope at x = 1. Changing D from 0 to 1 raises the initial slope by 2."});
}
function lab(key:FP2IndependentChangeModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>independentTrial(key,v).report};
}
export const fp2IndependentChangeLabs:Record<FP2IndependentChangeModel,Activity>={
  fp2IndependentChangeScale:lab("fp2IndependentChangeScale","Rescale the derivative",[["sample",0,8,1],["Change the initial slope",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2IndependentChangeRepeated:lab("fp2IndependentChangeRepeated","Find a repeated root",[["sample",0,8,1],["Raise the logarithmic coefficient",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2IndependentChangeInverse:lab("fp2IndependentChangeInverse","Reverse the parameter",[["sample",0,8,1],["Add the linear term in t",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2IndependentChangeSquare:lab("fp2IndependentChangeSquare","Stretch the time axis",[["sample",0,8,1],["Add a sine term",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2IndependentChangeForcing:lab("fp2IndependentChangeForcing","Transform the right side",[["sample",0,8,1],["Change the sine coefficient",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ])
};
export const isFP2IndependentChangeModel=(key:string):key is FP2IndependentChangeModel=>Object.hasOwn(fp2IndependentChangeLabs,key);
