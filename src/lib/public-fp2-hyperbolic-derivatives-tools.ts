import type {Activity} from "./public-activities";
import {point,studyCurve,trace} from "./public-fp2-tangents";
import {logStep} from "./public-fp2-hyperbolic";
import {display} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2HyperbolicDerivativesModel="fp2DiffExponent"|"fp2DiffRatio"|"fp2DiffPole"|"fp2DiffInner"|"fp2DiffMinimum";
const {sinh:s,cosh:c,tanh:t}=Math;
type Rule={title:string;formula:string;bridge:string;guide:string;hint:string};
function slope(x:number,f:(v:number)=>number,m:number,rule:Rule,split=false):ProofTrial{
  const fn=(u:number)=>point(u,f(u));
  const paths=split?[trace(fn,-5,-.125),trace(fn,.125,5)]:[trace(fn,-5,5)];
  const direction=Math.abs(m)<1e-9?"Stationary":m>0?"Rising":"Falling";
  return {...rule,guide:"The dashed line is tangent. "+rule.guide,
    caption:"x = "+display(x)+"   Slope "+display(m),
    report:direction+". Value "+display(f(x))+". Slope "+display(m)+".",
    panel:studyCurve(paths,fn(x),point(1,m)),
    table:valuesTable("Estimate the slope from two nearby points",["Step","Left rate","Right rate"],[.1,.01,.001].map(h=>[
      display(h),display((f(x)-f(x-h))/h),display((f(x+h)-f(x))/h)
    ]))};
}
export function hyperDerivativeTrial(model:FP2HyperbolicDerivativesModel,values:number[]):ProofTrial{
  const [i,j]=values,{x,z}=logStep(i);
  if(model==="fp2DiffExponent"){
    return slope(x,j?c:s,j?s(x):c(x),{
      title:"Compare exponential pairs",formula:j?"y=\\cosh x":"y=\\sinh x",
      bridge:j?"y'=\\sinh x":"y'=\\cosh x",
      guide:"Here x is the logarithm of "+z+". Swap the curve and its derivative. Which curve has a horizontal tangent?",
      hint:"The derivative of the negative exponential introduces a minus sign. A difference turns into a sum and a sum into a difference."
    });
  }
  if(model==="fp2DiffRatio"){
    return slope(x,j?u=>1/c(u):t,j?-t(x)/c(x):1/c(x)**2,{
      title:"Ratio or reciprocal?",formula:j?"y=\\operatorname{sech}x":"y=\\tanh x",
      bridge:j?"y'=-\\operatorname{sech}x\\tanh x":"y'=\\operatorname{sech}^2x",
      guide:"Use x equal to the logarithm of "+z+". Test whether the slope keeps its sign when the input changes sign.",
      hint:"The denominator is a squared hyperbolic cosine in either case. Compare the numerators after differentiating."
    });
  }
  if(model==="fp2DiffPole"){
    const u=(2*i+1)/4;
    return slope(u,j?v=>1/s(v):v=>1/t(v),j?-c(u)/s(u)**2:-1/s(u)**2,{
      title:"Keep the branches separate",formula:j?"y=\\operatorname{cosech}x":"y=\\coth x",
      bridge:j?"y'=-\\operatorname{cosech}x\\coth x":"y'=-\\operatorname{cosech}^2x",
      guide:"Use odd multiples of a quarter. The two central positions straddle the excluded input zero. Compare the slopes across the gap.",
      hint:"Each branch decreases. No tangent exists at zero because zero is outside the domain."
    },true);
  }
  if(model==="fp2DiffInner"){
    const u=i/4,k=j?2:1;
    return slope(u,v=>t(k*v),k/c(k*u)**2,{
      title:"Stretch the input",formula:j?"y=\\tanh(2x)":"y=\\tanh x",
      bridge:j?"y'=2\\operatorname{sech}^2(2x)":"y'=\\operatorname{sech}^2 x",
      guide:"Move in steps of a quarter. A doubled inner rate doubles the slope at zero. Check the effect when x is one.",
      hint:"Both the outer derivative and its argument matter. The factor of two multiplies a derivative evaluated at twice the original input."
    });
  }
  const u=i*Math.log(3)/4,k=j?1:-1;
  return slope(u,v=>2*c(v)+k*s(v),2*s(u)+k*c(u),{
    title:"Find the turning point",formula:j?"y=2\\cosh x+\\sinh x":"y=2\\cosh x-\\sinh x",
    bridge:j?"y'=0\\iff\\tanh x=-1/2":"y'=0\\iff\\tanh x=1/2",
    guide:"Each step is one quarter of the natural logarithm of three. Compare the two minima and explain their symmetry.",
    hint:"Divide the derivative by the positive hyperbolic cosine. At the stationary input the second derivative equals the positive ordinate."
  });
}
function lab(key:FP2HyperbolicDerivativesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>hyperDerivativeTrial(key,v).report};
}
export const fp2HyperbolicDerivativesLabs:Record<FP2HyperbolicDerivativesModel,Activity>={
  fp2DiffExponent:lab("fp2DiffExponent","Differentiate the exponentials",[["step",-4,4,1],["Use hyperbolic cosine",0,1,1],["View",0,2,1]],[
    "Move between logarithmic inputs.","Compare both tangents at zero.","Recover the derivative from exponentials."
  ]),
  fp2DiffRatio:lab("fp2DiffRatio","Separate a ratio and a reciprocal",[["step",-4,4,1],["Switch to sech",0,1,1],["View",0,2,1]],[
    "Read the slope at the origin.","Track the sign on each side.","Compare with the quotient rule."
  ]),
  fp2DiffPole:lab("fp2DiffPole","Follow two disconnected branches",[["step",-4,3,1],["Switch to cosech",0,1,1],["View",0,2,1]],[
    "Keep away from the pole.","Jump between the central steps.","Compare signs and magnitudes."
  ]),
  fp2DiffInner:lab("fp2DiffInner","Scale the inner function",[["step",-4,4,1],["Double the argument",0,1,1],["View",0,2,1]],[
    "Hold x at zero.","Double the argument.","Compare slopes away from zero."
  ]),
  fp2DiffMinimum:lab("fp2DiffMinimum","Move the minimum",[["step",-2,2,1],["Add instead of subtract",0,1,1],["View",0,2,1]],[
    "Look for zero slope.","Reverse one sign.","Relate both stationary inputs."
  ])
};
export const isFP2HyperbolicDerivativesModel=(key:string):key is FP2HyperbolicDerivativesModel=>Object.hasOwn(fp2HyperbolicDerivativesLabs,key);
