import type {Activity} from "./public-activities";
import {solutionStudy} from "./public-fp2-ode";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2ComplementaryFunctionsModel="fp2ComplementaryFunctionsFirst"|"fp2ComplementaryFunctionsDistinct"|"fp2ComplementaryFunctionsRepeated"|"fp2ComplementaryFunctionsConjugate"|"fp2ComplementaryFunctionsConstruct";
export function auxiliaryTrial(model:FP2ComplementaryFunctionsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {exp,sin,cos}=Math;
  if(model==="fp2ComplementaryFunctionsFirst"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["A = 2","A = −2"],title:"One rate, two starting signs",
      formula:"2y'+y=0",bridge:"2m+1=0,\\quad y=Ae^{-x/2}",
      f:(x,k)=>(2-4*k)*exp(-x/2),dy:(x,k)=>(2*k-1)*exp(-x/2),rate:(_,y)=>-y/2,
      guide:"Compare the gradient with the height at the same input. What remains unchanged when you reverse the starting sign?",
      hint:"The ratio of slope to non-zero height is −1/2. A change of sign reflects the entire graph across the horizontal axis."});
  }
  if(model==="fp2ComplementaryFunctionsDistinct"){
    return solutionStudy(i,j,{lo:-1,hi:2,names:["A = 1","A = 0"],title:"Two real roots",
      formula:"y''+y'-2y=0",bridge:"y=Ae^x+e^{-2x}",
      f:(x,k)=>(1-k)*exp(x)+exp(-2*x),dy:(x,k)=>(1-k)*exp(x)-2*exp(-2*x),
      guide:"One term is fixed and decays. Compare the right ends of the curves, then look for a change in the sign of the gradient.",
      hint:"The factors (m − 1)(m + 2) give growth and decay. Only the mixed curve turns, at x = ln(2)/3."});
  }
  if(model==="fp2ComplementaryFunctionsRepeated"){
    return solutionStudy(i,j,{lo:0,hi:4,names:["B = 0","B = 2"],title:"Equal heights, different slopes",
      formula:"y''+2y'+y=0",bridge:"y=(1+Bx)e^{-x}",
      f:(x,k)=>(1+2*k*x)*exp(-x),dy:(x,k)=>(2*k-1-2*k*x)*exp(-x),
      guide:"Check both curves at zero. Hold the starting value fixed and change the initial slope. Locate the maximum of the second curve.",
      hint:"A second copy of the same exponential cannot change the slope while keeping the height fixed. The term x exp(−x) can."});
  }
  if(model==="fp2ComplementaryFunctionsConjugate"){
    return solutionStudy(i,j,{lo:0,hi:6,names:["Cosine term","Sine term"],title:"A shrinking oscillation",
      formula:"y''+y'+\\tfrac{17}4 y=0",bridge:"m=-\\tfrac12\\pm2i",
      f:(x,k)=>exp(-x/2)*(k?sin(2*x):cos(2*x)),
      dy:(x,k)=>exp(-x/2)*(k?2*cos(2*x)-sin(2*x)/2:-2*sin(2*x)-cos(2*x)/2),
      guide:"Compare the starting values and slopes, then follow successive zeros. Estimate the spacing of zeros for either curve.",
      hint:"The real part −1/2 controls decay. The imaginary part has magnitude 2, so successive zeros of each curve are π/2 apart."});
  }
  return solutionStudy(i,j,{lo:0,hi:3,names:["A = 0","A = 2"],title:"What does a zero root add?",
    formula:"y''+2y'=0",bridge:"m(m+2)=0,\\quad y=A+e^{-2x}",
    f:(x,k)=>2*k+exp(-2*x),dy:x=>-2*exp(-2*x),
    guide:"Change the constant and compare slopes at matching inputs. What happens to the long-term value?",
    hint:"The root zero gives a constant solution because exp(0x) = 1. The two curves have identical slopes but different limits."});
}
function lab(key:FP2ComplementaryFunctionsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>auxiliaryTrial(key,v).report};
}
export const fp2ComplementaryFunctionsLabs:Record<FP2ComplementaryFunctionsModel,Activity>={
  fp2ComplementaryFunctionsFirst:lab("fp2ComplementaryFunctionsFirst","A first-order equation",[["sample",0,8,1],["Reverse the starting sign",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2ComplementaryFunctionsDistinct:lab("fp2ComplementaryFunctionsDistinct","Separate two rates",[["sample",0,8,1],["Remove the growing term",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2ComplementaryFunctionsRepeated:lab("fp2ComplementaryFunctionsRepeated","Find a second direction",[["sample",0,8,1],["Add the x term",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2ComplementaryFunctionsConjugate:lab("fp2ComplementaryFunctionsConjugate","Compare sine and cosine",[["sample",0,8,1],["Select the sine term",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ]),
  fp2ComplementaryFunctionsConstruct:lab("fp2ComplementaryFunctionsConstruct","Identify the missing term",[["sample",0,8,1],["Include the constant",0,1,1],["View",0,2,1]],[
    "Choose a point on the solid curve.","Switch curves and compare slopes.","Check the values against the equation."
  ])
};
export const isFP2ComplementaryFunctionsModel=(key:string):key is FP2ComplementaryFunctionsModel=>Object.hasOwn(fp2ComplementaryFunctionsLabs,key);
