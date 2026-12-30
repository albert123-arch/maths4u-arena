import type {Activity} from "./public-activities";
import {point,pairLabel,studyCurve,trace,type Point} from "./public-fp2-tangents";
import {display} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2ParametricDerivativesModel="fp2ParamRate"|"fp2ParamVertical"|"fp2ParamAngle"|"fp2ParamLog"|"fp2ParamStop";
function motion(path:Point[],P:Point,v:Point,a:Point,limit?:[number,number]){
  const [dx,dy]=v,[u,w]=a;
  const p=dx?dy/dx:limit?.[0]??null;
  const q=dx?(w*dx-dy*u)/dx**3:limit?.[1]??null;
  const status=limit?"Use elimination":p===null?"Vertical":Math.abs(p)>1e-9?"Sloping":q!>0?"Minimum":q!<0?"Maximum":"Check signs";
  return {panel:studyCurve([path],P,limit?[1,limit[0]]:v,false,q??undefined),caption:"P "+pairLabel(P),
    report:status+". First "+display(p)+". Second "+display(q)+".",
    table:valuesTable("Rates with respect to t",["Order","x","y"],[
      ["Position",display(P[0]),display(P[1])],["First",display(dx),display(dy)],["Second",display(u),display(w)]])};
}
export function parametricTrial(model:FP2ParametricDerivativesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const note="The dashed line is tangent. Where available the dotted arc gives a quadratic approximation. ";
  if(model==="fp2ParamRate"){
    const k=j?2:1,fn=(t:number)=>point(k*t,t*t);
    return {title:"Divide a second time",formula:j?"x=2t,\\quad y=t^2":"x=t,\\quad y=t^2",
      guide:note+"Keep t fixed and double the horizontal rate. Compare how the first and second derivatives with respect to x change.",
      hint:"The derivative with respect to x divides the parameter derivative by the horizontal rate. Apply this conversion to the first derivative as well.",
      bridge:j?"y'=t,\\quad y''=1/2":"y'=2t,\\quad y''=2",
      ...motion(trace(fn,-2.5,2.5),fn(i),[k,2*i],[0,2])};
  }
  if(model==="fp2ParamVertical"){
    const b=j?1:-3,t=i/2,fn=(v:number)=>point(v*v,v**3+b*v);
    return {title:"Horizontal or vertical?",formula:j?"x=t^2,\\quad y=t^3+t":"x=t^2,\\quad y=t^3-3t",
      guide:note+"Move t in half steps. At zero the horizontal rate vanishes but the vertical rate survives. Test each sign of t at the same x.",
      hint:"A stationary point of y as a function of x requires zero vertical rate and a non-zero horizontal rate on a regular arc. A vertical tangent is different.",
      bridge:j?"y'=\\frac{3t^2+1}{2t}":"y'=\\frac{3t^2-3}{2t}",
      ...motion(trace(fn,-2.5,2.5),fn(t),[2*t,3*t*t+b],[2,6*t])};
  }
  if(model==="fp2ParamAngle"){
    const t=i*Math.PI/4;
    const fn=(u:number)=>j?point(4*Math.sin(u),2*Math.cos(u)):point(4*Math.cos(u),2*Math.sin(u));
    const P=fn(t),v=fn(t+Math.PI/2);
    return {title:"One turn in eight steps",formula:j?"x=4\\sin t,\\quad y=2\\cos t":"x=4\\cos t,\\quad y=2\\sin t",
      guide:note+"Each step is a quarter of pi radians. Exchanging sine and cosine changes the starting position and direction. Compare derivatives at the same physical point.",
      hint:"At the top the vertical rate is zero. Divide its derivative by the square of the horizontal rate there. Away from stationary points keep the full quotient rule.",
      bridge:j?"y'=-\\tfrac12\\tan t":"y'=-\\tfrac12\\cot t",
      ...motion(trace(fn,0,2*Math.PI),P,v,[-P[0],-P[1]])};
  }
  if(model==="fp2ParamLog"){
    const t=i/2,k=j?-1:1,fn=(v:number)=>point(Math.log(v),v+k/v);
    return {title:"A logarithmic parameter",formula:j?"x=\\ln t,\\quad y=t-1/t":"x=\\ln t,\\quad y=t+1/t",
      guide:note+"Set the numerator of t over two. Zero and negative values are excluded. Compare the gradient at t = 1 for the two choices.",
      hint:"Differentiation with respect to x multiplies the derivative with respect to t by t. Apply this twice and compare the result with the ordinate.",
      bridge:"\\frac{d}{dx}=t\\frac{d}{dt}",
      ...motion(trace(fn,.15,6),fn(t),[1/t,1-k/t**2],[-1/t**2,2*k/t**3])};
  }
  const t=i/2,n=j?3:6,fn=(u:number)=>point(u**3,u**n);
  return {title:"A stop in the parameter",formula:j?"x=t^3,\\quad y=t^3":"x=t^3,\\quad y=t^6",
    guide:note+"Move in half steps towards zero. Both coordinate rates vanish at the origin. Use the Cartesian curve to recover the tangent and second derivative there.",
    hint:"Every real x has a real cube root. Eliminate t before assigning a slope at zero. A zero divided by zero is not a gradient.",
    bridge:j?"y=x":"y=x^2",
    ...motion(trace(fn,-1.8,1.8),fn(t),[3*t*t,n*t**(n-1)],[6*t,n*(n-1)*t**(n-2)],t?undefined:j?[1,0]:[0,2])};
}
function lab(key:FP2ParametricDerivativesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>parametricTrial(key,v).report};
}
export const fp2ParametricDerivativesLabs:Record<FP2ParametricDerivativesModel,Activity>={
  fp2ParamRate:lab("fp2ParamRate","Change the horizontal rate",[["parameter",-2,2,1],["Double the horizontal rate",0,1,1],["View",0,2,1]],[
    "Follow the moving tangent.","Compare the two rates.","Divide again for the second derivative."
  ]),
  fp2ParamVertical:lab("fp2ParamVertical","Test a zero denominator",[["step",-3,3,1],["Use the increasing cubic",0,1,1],["View",0,2,1]],[
    "Compare the branch directions.","Look at parameter zero.","Find both horizontal tangents."
  ]),
  fp2ParamAngle:lab("fp2ParamAngle","Differentiate a trigonometric path",[["step",0,8,1],["Exchange sine and cosine",0,1,1],["View",0,2,1]],[
    "Trace a full turn.","Separate horizontal and vertical contacts.","Read the second derivative at the top."
  ]),
  fp2ParamLog:lab("fp2ParamLog","Use a positive parameter",[["numerator",1,6,1],["Replace the sum by a difference",0,1,1],["View",0,2,1]],[
    "Set a positive parameter.","Find a stationary point.","Test the change of sign."
  ]),
  fp2ParamStop:lab("fp2ParamStop","When both rates vanish",[["step",-2,2,1],["Use the straight path",0,1,1],["View",0,2,1]],[
    "Approach parameter zero.","Check both coordinate rates.","Eliminate the parameter at the stop."
  ])
};
export const isFP2ParametricDerivativesModel=(key:string):key is FP2ParametricDerivativesModel=>Object.hasOwn(fp2ParametricDerivativesLabs,key);
