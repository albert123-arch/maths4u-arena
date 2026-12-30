import type {Activity} from "./public-activities";
import {point,studyCurve,trace,gradient,lineSlope,type Point} from "./public-fp2-tangents";
import {display} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2InverseDerivativesModel="fp2SlopeCircle"|"fp2SlopePlus"|"fp2SlopeBranch"|"fp2SlopeStrip"|"fp2SlopeCancel";
function contact(path:Point[],p:Point,v:Point){
  const m=gradient(v);
  return {panel:studyCurve([path],p,v),caption:"x = "+display(p[0])+"   y = "+display(p[1]),
    report:"Slope "+lineSlope(v)+". Input "+display(p[0])+".",
    table:valuesTable("Point and tangent direction",["Quantity","Horizontal","Vertical"],[
      ["Point",display(p[0]),display(p[1])],["Direction",display(v[0]),display(v[1])],
      ["Per unit x",m===null?"No step":"1",lineSlope(v)]])};
}
export function inverseDerivativeTrial(model:FP2InverseDerivativesModel,values:number[]):ProofTrial{
  const [i,j]=values,{PI,sin,cos,sinh,cosh,tanh,asinh,atan}=Math;
  const note="The dashed line shows the tangent. ";
  if(model==="fp2SlopeCircle"){
    const t=i*PI/8,fn=(u:number)=>point(sin(u),j?PI/2-u:u);
    return {title:"Choose the principal angle",formula:j?"y=\\cos^{-1}x":"y=\\sin^{-1}x",
      guide:note+"Each step increases the auxiliary angle by one eighth of pi. Both curves include their endpoints. Compare slopes at the same input.",
      hint:"At either endpoint the tangent is vertical. Inside the interval the principal range fixes the sign when taking a square root.",
      bridge:j?"y'=-1/\\sqrt{1-x^2}":"y'=1/\\sqrt{1-x^2}",
      ...contact(trace(fn,-PI/2,PI/2),fn(t),point(cos(t),j?-1:1))};
  }
  if(model==="fp2SlopePlus"){
    const x=i/2,fn=(u:number)=>point(u,j?atan(u):asinh(u));
    return {title:"Same slope at zero",formula:j?"y=\\tan^{-1}x":"y=\\sinh^{-1}x",
      guide:note+"Change x in half steps. These two increasing functions have matching tangents at zero. Find where their slopes differ.",
      hint:"The derivative of inverse hyperbolic sine has a square root below the fraction bar. Inverse tangent has a full quadratic denominator.",
      bridge:j?"y'=1/(1+x^2)":"y'=1/\\sqrt{1+x^2}",
      ...contact(trace(fn,-5,5),fn(x),point(1,(1+x*x)**(j?-1:-.5)))};
  }
  if(model==="fp2SlopeBranch"){
    const y=i*Math.LN2/2,k=j?2:1,fn=(u:number)=>point(cosh(u)/k,u);
    return {title:"A finite left endpoint",formula:j?"y=\\cosh^{-1}(2x)":"y=\\cosh^{-1}x",
      guide:note+"Increase the output by half the natural logarithm of two per step. Read the input from the graph and compare both horizontal scales.",
      hint:"Trace x as a function of y with non-negative output y. At zero output the horizontal rate vanishes, giving a vertical tangent.",
      bridge:j?"y'=2/\\sqrt{4x^2-1}":"y'=1/\\sqrt{x^2-1}",
      ...contact(trace(fn,0,3.2),fn(y),point(sinh(y)/k,1))};
  }
  if(model==="fp2SlopeStrip"){
    const k=j?2:1,u=i/5,fn=(v:number)=>point(tanh(v)/k,v);
    return {title:"Two open boundaries",formula:j?"y=\\tanh^{-1}(2x)":"y=\\tanh^{-1}x",
      guide:note+"Set the inner value in fifths. The graph extends beyond the window as that value approaches either boundary.",
      hint:"The inner value stays strictly between minus one and one. Doubling the inner rate at a fixed inner value doubles the gradient.",
      bridge:j?"y'=2/(1-4x^2)":"y'=1/(1-x^2)",
      ...contact(trace(fn,-5,5),fn(Math.atanh(u)),point((1-u*u)/k,1))};
  }
  const x=i/2,fn=(u:number)=>point(u,u*asinh(u)-j*Math.hypot(1,u));
  return {title:"Remove a matching term",
    formula:j?"y=x\\sinh^{-1}x-\\sqrt{1+x^2}":"y=x\\sinh^{-1}x",
    guide:note+"Slide x in half steps. Subtract the radical and compare the slope with the value of inverse hyperbolic sine at that input.",
    hint:"The product contributes two terms. The derivative of the radical cancels exactly the term containing a fraction.",
    bridge:j?"y'=\\sinh^{-1}x":"y'=\\sinh^{-1}x+x/\\sqrt{1+x^2}",
    ...contact(trace(fn,-5,5),fn(x),point(1,asinh(x)+(1-j)*x/Math.hypot(1,x)))};
}
function lab(key:FP2InverseDerivativesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>inverseDerivativeTrial(key,v).report};
}
export const fp2InverseDerivativesLabs:Record<FP2InverseDerivativesModel,Activity>={
  fp2SlopeCircle:lab("fp2SlopeCircle","Read a principal angle",[["step",-4,4,1],["Use inverse cosine",0,1,1],["View",0,2,1]],[
    "Move from one endpoint to the other.","Check the sign of the inner rate.","Test for a vertical tangent."
  ]),
  fp2SlopePlus:lab("fp2SlopePlus","Compare two positive denominators",[["step",-4,4,1],["Use inverse tangent",0,1,1],["View",0,2,1]],[
    "Try the origin.","Compare both slopes at two.","Identify the different powers."
  ]),
  fp2SlopeBranch:lab("fp2SlopeBranch","Inspect the principal branch",[["step",0,3,1],["Halve the horizontal scale",0,1,1],["View",0,2,1]],[
    "Start at the left endpoint.","Move upwards in equal increments.","Locate the new endpoint."
  ]),
  fp2SlopeStrip:lab("fp2SlopeStrip","Approach the excluded boundaries",[["step",-4,4,1],["Double the inner rate",0,1,1],["View",0,2,1]],[
    "Move towards a boundary.","Keep the inner value fixed.","Compare the two slopes."
  ]),
  fp2SlopeCancel:lab("fp2SlopeCancel","Cancel a product term",[["step",-4,4,1],["Subtract the radical",0,1,1],["View",0,2,1]],[
    "Differentiate the product.","Remove a matching derivative.","Check the gradient against the inverse."
  ])
};
export const isFP2InverseDerivativesModel=(key:string):key is FP2InverseDerivativesModel=>Object.hasOwn(fp2InverseDerivativesLabs,key);
