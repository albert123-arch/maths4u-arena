import type {Activity} from "./public-activities";
import {reduction} from "./public-fp2-reductions";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2TrigReductionsModel="fp2TrigReductionsSine"|"fp2TrigReductionsCosine"|"fp2TrigReductionsTangent"|"fp2TrigReductionsSinh"|"fp2TrigReductionsCosh";
export function trigReductionTrial(model:FP2TrigReductionsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {PI,LN2,sin,cos,tan,sinh,cosh,sqrt}=Math;
  const factor=(n:number)=>(n-1)/n;
  if(model==="fp2TrigReductionsSine"){
    return reduction(i,j,{title:"Zero endpoint product",formula:n=>"f(x)=\\sin^{"+n+"}x",
      guide:"Integrate over a quarter turn in radians. At index zero use the constant one. Follow the even and odd starting values separately.",
      hint:"The endpoint product vanishes at both limits. Collect all copies of the target integral on the left before dividing by n.",
      bridge:"nI_n=(n-1)I_{n-2}",a:0,b:PI/2,f:(x,n)=>sin(x)**n,
      base:[PI/2,1],term:()=>0,factor});
  }
  if(model==="fp2TrigReductionsCosine"){
    return reduction(i,j,{title:"A shorter interval",formula:n=>"f(x)=\\cos^{"+n+"}x",
      guide:"Stop at pi over three. Inspect the extra contribution in each table row. It includes division by the current index.",
      hint:"At the upper endpoint the sine is half root three and the cosine is one half. At zero the sine factor vanishes.",
      bridge:"I_n=\\frac{\\sqrt3}{n2^n}+\\frac{n-1}{n}I_{n-2}",a:0,b:PI/3,
      f:(x,n)=>cos(x)**n,base:[PI/3,sqrt(3)/2],term:n=>sqrt(3)/(n*2**n),factor});
  }
  if(model==="fp2TrigReductionsTangent"){
    return reduction(i,j,{title:"Remove a tangent square",formula:n=>"f(x)=\\tan^{"+n+"}x",
      guide:"Stop at pi over four, where tangent is one. Compare the added term with the sum of the two areas. Index zero means one throughout.",
      hint:"Split tangent squared into secant squared minus one. The derivative of tangent supplies a simple integral in the first term.",
      bridge:"I_n=1/(n-1)-I_{n-2}",a:0,b:PI/4,f:(x,n)=>tan(x)**n,base:[PI/4,LN2/2],term:n=>1/(n-1),factor:()=>-1});
  }
  if(model==="fp2TrigReductionsSinh"){
    return reduction(i,j,{title:"Subtract the lower power",formula:n=>"f(x)=\\sinh^{"+n+"}x",
      guide:"The upper limit is the natural logarithm of two. At index zero take the constant one. Higher powers shrink throughout this interval.",
      hint:"Hyperbolic cosine squared is one plus hyperbolic sine squared. After parts the reduced integral has a negative coefficient.",
      bridge:"nI_n=\\tfrac54(\\tfrac34)^{n-1}-(n-1)I_{n-2}",
      a:0,b:LN2,f:(x,n)=>sinh(x)**n,base:[LN2,.25],term:n=>1.25*.75**(n-1)/n,factor:n=>-factor(n)});
  }
  return reduction(i,j,{title:"Add the lower power",formula:n=>"f(x)=\\cosh^{"+n+"}x",
    guide:"Use the same upper limit, the natural logarithm of two. The vertical scale adjusts as the powers grow. Compare the two values in the table.",
    hint:"Hyperbolic sine squared is hyperbolic cosine squared minus one. The lower integral now contributes positively.",
    bridge:"nI_n=\\tfrac34(\\tfrac54)^{n-1}+(n-1)I_{n-2}",
    a:0,b:LN2,f:(x,n)=>cosh(x)**n,base:[LN2,.75],term:n=>.75*1.25**(n-1)/n,factor});
}
function lab(key:FP2TrigReductionsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>trigReductionTrial(key,v).report};
}
export const fp2TrigReductionsLabs:Record<FP2TrigReductionsModel,Activity>={
  fp2TrigReductionsSine:lab("fp2TrigReductionsSine","Follow the quarter period",[["step",2,9,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ]),
  fp2TrigReductionsCosine:lab("fp2TrigReductionsCosine","Keep a trigonometric endpoint",[["step",2,8,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ]),
  fp2TrigReductionsTangent:lab("fp2TrigReductionsTangent","Lower tangent powers algebraically",[["step",2,9,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ]),
  fp2TrigReductionsSinh:lab("fp2TrigReductionsSinh","Change the hyperbolic sign",[["step",2,7,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ]),
  fp2TrigReductionsCosh:lab("fp2TrigReductionsCosh","Compare the two reductions",[["step",2,7,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ])
};
export const isFP2TrigReductionsModel=(key:string):key is FP2TrigReductionsModel=>Object.hasOwn(fp2TrigReductionsLabs,key);
