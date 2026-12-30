import type {Activity} from "./public-activities";
import {integralStudy} from "./public-fp2-integral-plot";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2HyperbolicIntegrationModel="fp2HyperbolicIntegrationChange"|"fp2HyperbolicIntegrationOdd"|"fp2HyperbolicIntegrationSquare"|"fp2HyperbolicIntegrationLog"|"fp2HyperbolicIntegrationIdentity";
export function hyperIntegralTrial(model:FP2HyperbolicIntegrationModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {sinh:s,cosh:c,tanh:t,log}=Math,b=i/4;
  if(model==="fp2HyperbolicIntegrationChange"){
    const k=j?2:1;
    return integralStudy({title:"A chain factor",formula:j?"f(x)=\\cosh(2x)":"f(x)=\\cosh x",
      a:0,b,hi:1.5,f:x=>c(k*x),F:x=>s(k*x)/k,
      bridge:j?"F(x)=\\tfrac12\\sinh(2x)":"F(x)=\\sinh x",
      guide:"Set b in quarter steps. Double the argument and compare the new integral with the original. The vertical scale adjusts to the integrand.",
      hint:"An inner rate of two doubles the derivative. Divide the proposed primitive by two to compensate."});
  }
  if(model==="fp2HyperbolicIntegrationOdd"){
    return integralStudy({title:"Cancellation across zero",formula:j?"f(x)=\\cosh x":"f(x)=\\sinh x",
      a:-1,b,hi:1,f:j?c:s,F:j?s:c,bridge:j?"F(x)=\\sinh x":"F(x)=\\cosh x",
      guide:"Use quarter steps for b. Shading below the axis counts negatively. What happens at the rightmost setting?",
      hint:"An odd integrand cancels over matching intervals on either side of zero. An even integrand contributes twice the right half."});
  }
  if(model==="fp2HyperbolicIntegrationSquare"){
    return integralStudy({title:"Two reciprocal squares",formula:j?"f(x)=\\operatorname{cosech}^2x":"f(x)=\\operatorname{sech}^2x",
      a:.25,b,hi:1.5,f:x=>1/(j?s(x):c(x))**2,F:j?x=>-1/t(x):t,
      bridge:j?"F(x)=-\\coth x":"F(x)=\\tanh x",
      guide:"Start at one quarter. Move b in quarters and inspect the positive contribution near the left end. Neither interval crosses a pole.",
      hint:"Hyperbolic cotangent has a negative derivative on this interval. Negate it to integrate the positive reciprocal square."});
  }
  if(model==="fp2HyperbolicIntegrationLog"){
    return integralStudy({title:"A logarithmic primitive",formula:j?"f(x)=\\coth x":"f(x)=\\tanh x",
      a:.25,b,hi:1.5,f:j?x=>1/t(x):t,F:x=>log(j?s(x):c(x)),
      bridge:j?"F(x)=\\ln(\\sinh x)\\quad(x>0)":"F(x)=\\ln(\\cosh x)",
      guide:"Use quarter steps for b above one quarter. Compare the changes in the logarithms and the signs of the integrands.",
      hint:"The numerator is the derivative of the denominator. Both denominators are positive on the marked interval."});
  }
  return integralStudy({title:"A constant difference",formula:j?"f(x)=\\cosh^2 x":"f(x)=\\sinh^2 x",
    a:0,b,hi:1.5,f:x=>(j?c(x):s(x))**2,F:x=>s(2*x)/4+(j?x:-x)/2,
    bridge:j?"F(x)=\\sinh(2x)/4+x/2":"F(x)=\\sinh(2x)/4-x/2",
    guide:"Move b in quarter steps. Compare the two integrals at the same upper limit. Their difference equals the width.",
    hint:"Subtract the two double-angle expressions. The integrands differ by one, which contributes exactly the interval length."});
}
function lab(key:FP2HyperbolicIntegrationModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>hyperIntegralTrial(key,v).report};
}
export const fp2HyperbolicIntegrationLabs:Record<FP2HyperbolicIntegrationModel,Activity>={
  fp2HyperbolicIntegrationChange:lab("fp2HyperbolicIntegrationChange","Change the inner rate",[["step",1,6,1],["Double the inner rate",0,1,1],["View",0,2,1]],[
    "Choose a positive upper limit.","Compare the endpoint heights.","Reverse the chain rule."
  ]),
  fp2HyperbolicIntegrationOdd:lab("fp2HyperbolicIntegrationOdd","Track signed area",[["step",-3,4,1],["Use the even integrand",0,1,1],["View",0,2,1]],[
    "Move across zero.","Watch the negative contribution.","Test a symmetric interval."
  ]),
  fp2HyperbolicIntegrationSquare:lab("fp2HyperbolicIntegrationSquare","Reverse a reciprocal derivative",[["step",2,6,1],["Use cosech squared",0,1,1],["View",0,2,1]],[
    "Stay to the right of zero.","Check the primitive sign.","Compare the two decays."
  ]),
  fp2HyperbolicIntegrationLog:lab("fp2HyperbolicIntegrationLog","Find a logarithm",[["step",2,6,1],["Use hyperbolic cotangent",0,1,1],["View",0,2,1]],[
    "Look for a logarithmic derivative.","Check both endpoints.","Take the difference of logs."
  ]),
  fp2HyperbolicIntegrationIdentity:lab("fp2HyperbolicIntegrationIdentity","Separate a constant",[["step",1,6,1],["Use cosh squared",0,1,1],["View",0,2,1]],[
    "Start with a double angle.","Compare the squares.","Measure the difference of areas."
  ])
};
export const isFP2HyperbolicIntegrationModel=(key:string):key is FP2HyperbolicIntegrationModel=>Object.hasOwn(fp2HyperbolicIntegrationLabs,key);
