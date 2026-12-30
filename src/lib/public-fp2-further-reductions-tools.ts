import type {Activity} from "./public-activities";
import {reduction} from "./public-fp2-reductions";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2FurtherReductionsModel="fp2FurtherReductionsSec"|"fp2FurtherReductionsPower"|"fp2FurtherReductionsTwice"|"fp2FurtherReductionsNegative"|"fp2FurtherReductionsZero";
export function furtherReductionTrial(model:FP2FurtherReductionsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {PI,sqrt,log,cos}=Math,h=PI/2;
  if(model==="fp2FurtherReductionsSec"){
    return reduction(i,j,{title:"A secant recurrence",formula:n=>"f(x)=\\sec^{"+n+"}x",
      guide:"Use a quarter of pi as the upper bound. Compare the two base cases. The height scale adjusts to the current power.",
      hint:"Differentiate tangent times secant to the power n minus two. Replace the tangent square by secant squared minus one.",
      bridge:"(n-1)I_n=2^{(n-2)/2}+(n-2)I_{n-2}",
      a:0,b:PI/4,f:(x,n)=>cos(x)**(-n),base:[PI/4,log(1+sqrt(2))],term:n=>2**((n-2)/2)/(n-1),factor:n=>(n-2)/(n-1)});
  }
  if(model==="fp2FurtherReductionsPower"){
    return reduction(i,j,{title:"A quadratic factor",formula:n=>"f(x)=(1+x^2)^{"+n+"}",
      guide:"Inspect the contribution from the upper endpoint. The integral increases with n and the vertical scale changes.",
      hint:"Differentiate x times the displayed power. Replace x squared by the bracket minus one and collect the two powers.",
      bridge:"(2n+1)I_n=2^n+2nI_{n-1}",a:0,b:1,
      f:(x,n)=>(1+x*x)**n,base:[1],term:n=>2**n/(2*n+1),factor:n=>2*n/(2*n+1)});
  }
  if(model==="fp2FurtherReductionsTwice"){
    return reduction(i,j,{title:"A double reduction",formula:n=>"f(x)=x^{"+n+"}\\cos x",
      guide:"Integrate to half pi. Follow both chains and check why the first power has a different base. Read the zero power as one throughout.",
      hint:"The first integration by parts leaves a sine integral. The second returns cosine at an index two lower. The second endpoint product vanishes only from index two onwards.",
      bridge:"I_n=(\\pi/2)^n-n(n-1)I_{n-2}",a:0,b:h,
      f:(x,n)=>x**n*cos(x),base:[1,h-1],term:n=>h**n,factor:n=>-n*(n-1)});
  }
  if(model==="fp2FurtherReductionsNegative"){
    return reduction(i,j,{title:"A shifted index",formula:n=>"f(x)=(1+x^2)^{-"+(n+1)+"}",
      guide:"At index zero the exponent is minus one. Increasing the index makes the exponent more negative. Check which area is smaller.",
      hint:"Differentiate x divided by the bracket to the power n. The constant starting integral is a quarter of pi.",
      bridge:"2nI_n=2^{-n}+(2n-1)I_{n-1}",a:0,b:1,
      f:(x,n)=>(1+x*x)**(-n-1),base:[PI/4],term:n=>2**(-n)/(2*n),factor:n=>(2*n-1)/(2*n)});
  }
  return reduction(i,j,{title:"Both endpoints vanish",formula:n=>"f(x)=(1-x^2)^{"+n+"}",
    guide:"Use powers on the unit interval. At index zero the integrand is one. Compare the ratios of successive areas.",
    hint:"Differentiate x times the displayed power. For positive indices the product vanishes at each boundary, leaving no added term.",
    bridge:"(2n+1)I_n=2nI_{n-1}",a:0,b:1,
    f:(x,n)=>(1-x*x)**n,base:[1],term:()=>0,factor:n=>2*n/(2*n+1)});
}
function lab(key:FP2FurtherReductionsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>furtherReductionTrial(key,v).report};
}
export const fp2FurtherReductionsLabs:Record<FP2FurtherReductionsModel,Activity>={
  fp2FurtherReductionsSec:lab("fp2FurtherReductionsSec","Differentiate the given product",[["step",2,8,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ]),
  fp2FurtherReductionsPower:lab("fp2FurtherReductionsPower","Rewrite a quadratic factor",[["step",1,6,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ]),
  fp2FurtherReductionsTwice:lab("fp2FurtherReductionsTwice","Use parts twice",[["step",2,6,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ]),
  fp2FurtherReductionsNegative:lab("fp2FurtherReductionsNegative","Run through negative exponents",[["step",1,6,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ]),
  fp2FurtherReductionsZero:lab("fp2FurtherReductionsZero","Remove the boundary product",[["step",1,7,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ])
};
export const isFP2FurtherReductionsModel=(key:string):key is FP2FurtherReductionsModel=>Object.hasOwn(fp2FurtherReductionsLabs,key);
