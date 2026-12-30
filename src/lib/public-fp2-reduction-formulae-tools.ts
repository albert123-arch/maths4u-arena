import type {Activity} from "./public-activities";
import {reduction} from "./public-fp2-reductions";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2ReductionFormulaeModel="fp2ReductionFormulaeExp"|"fp2ReductionFormulaeEndpoints"|"fp2ReductionFormulaeReverse"|"fp2ReductionFormulaeLog"|"fp2ReductionFormulaeParity";
export function reductionTrial(model:FP2ReductionFormulaeModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {E,exp,log}=Math;
  if(model==="fp2ReductionFormulaeExp"){
    return reduction(i,j,{title:"One surviving endpoint",formula:n=>"f(x)=x^{"+n+"}e^x",
      guide:"The upper endpoint height stays fixed as n increases. Use powers of order zero as the constant one, including at zero.",
      hint:"Differentiate the power and integrate the exponential. The endpoint term is e for positive indices. At zero the integral is e minus one.",
      bridge:"I_n=e-nI_{n-1}",a:0,b:1,f:(x,n)=>x**n*exp(x),base:[E-1],term:()=>E,factor:n=>-n});
  }
  if(model==="fp2ReductionFormulaeEndpoints"){
    return reduction(i,j,{title:"A second boundary",formula:n=>"f(x)=x^{"+n+"}e^x",
      guide:"The lower limit is now one and the upper limit is two. Both endpoint products survive. The vertical scale adjusts to the heights.",
      hint:"Subtract the lower product at one every time. Compare the growth here with powers on the unit interval.",
      bridge:"I_n=2^ne^2-e-nI_{n-1}",a:1,b:2,f:(x,n)=>x**n*exp(x),base:[E*E-E],term:n=>2**n*E*E-E,factor:n=>-n});
  }
  if(model==="fp2ReductionFormulaeReverse"){
    return reduction(i,j,{title:"Reverse the power",formula:n=>"f(x)=(1-x)^{"+n+"}e^{-x}",
      guide:"Here the contribution at zero survives for positive n. At index zero read the power as one everywhere.",
      hint:"The primitive of the exponential has a minus sign. Subtract the lower endpoint to get one, then subtract the reduced integral multiplied by n.",
      bridge:"I_n=1-nI_{n-1}",a:0,b:1,f:(x,n)=>(1-x)**n*exp(-x),base:[1-1/E],term:()=>1,factor:n=>-n});
  }
  if(model==="fp2ReductionFormulaeLog"){
    return reduction(i,j,{title:"A logarithmic ladder",formula:n=>"f(x)=(\\ln x)^{"+n+"}",
      guide:"Run from one to e. For positive n the curve stays between zero and one. The zero index gives the constant one.",
      hint:"Integrating the factor one gives x. This cancels the denominator produced by differentiating the logarithm.",
      bridge:"I_n=e-nI_{n-1}",a:1,b:E,f:(x,n)=>log(x)**n,base:[E-1],term:()=>E,factor:n=>-n});
  }
  return reduction(i,j,{title:"Even and odd routes",formula:n=>"f(x)=x^{"+n+"}/(1+x^2)",
    guide:"Step down by two. Compare the first table entry for even and odd choices of n. The zero power means one everywhere.",
    hint:"Split the numerator using x squared equal to the denominator minus one. Use inverse tangent for index zero and a logarithm for index one.",
    bridge:"I_n=1/(n-1)-I_{n-2}",a:0,b:1,f:(x,n)=>x**n/(1+x*x),base:[Math.PI/4,log(2)/2],term:n=>1/(n-1),factor:()=>-1});
}
function lab(key:FP2ReductionFormulaeModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>reductionTrial(key,v).report};
}
export const fp2ReductionFormulaeLabs:Record<FP2ReductionFormulaeModel,Activity>={
  fp2ReductionFormulaeExp:lab("fp2ReductionFormulaeExp","Build from an exponential",[["step",1,6,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ]),
  fp2ReductionFormulaeEndpoints:lab("fp2ReductionFormulaeEndpoints","Keep both boundaries",[["step",1,4,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ]),
  fp2ReductionFormulaeReverse:lab("fp2ReductionFormulaeReverse","Move the power to the other end",[["step",1,6,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ]),
  fp2ReductionFormulaeLog:lab("fp2ReductionFormulaeLog","Lower a logarithmic power",[["step",1,6,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ]),
  fp2ReductionFormulaeParity:lab("fp2ReductionFormulaeParity","Find the right base case",[["step",2,8,1],["Plot the earlier index",0,1,1],["View",0,2,1]],[
    "Select an index.","Plot its predecessor.","Rebuild the target from the table."
  ])
};
export const isFP2ReductionFormulaeModel=(key:string):key is FP2ReductionFormulaeModel=>Object.hasOwn(fp2ReductionFormulaeLabs,key);
