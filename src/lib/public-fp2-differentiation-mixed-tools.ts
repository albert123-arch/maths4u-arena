import type {Activity} from "./public-activities";
import {point,studyCurve,trace,type Point} from "./public-fp2-tangents";
import {display} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2DifferentiationMixedModel="fp2DiffReviewEllipse"|"fp2DiffReviewRates"|"fp2DiffReviewDouble"|"fp2DiffReviewInverse"|"fp2DiffReviewProduct";
function inspect(paths:Point[][],P:Point,v:Point,q:number|null){
  const [x,y]=P,p=v[0]?v[1]/v[0]:null;
  const label=p===null?"Vertical":Math.abs(p)<1e-10?"Stationary":"Sloping";
  return {panel:studyCurve(paths,P,v,false,q??undefined),caption:"x = "+display(x)+"   y = "+display(y),
    report:label+". First "+display(p)+". Second "+display(q)+".",
    table:valuesTable("Local expansion about the marked input",["Term","Derivative","Coefficient"],[
      ["Constant",display(y),display(y)],["Linear",display(p),display(p)],
      ["Quadratic",display(q),display(q===null?null:q/2)]])};
}
export function diffMixedTrial(model:FP2DifferentiationMixedModel,values:number[]):ProofTrial{
  const [i,j]=values,{sqrt,sin,cos,PI,sinh,cosh,exp}=Math;
  const note="Compare the dashed tangent and the dotted quadratic where it exists. ";
  if(model==="fp2DiffReviewEllipse"){
    const x=i/2,d=(j?-1:1)*sqrt(28-3*x*x),y=(d-x)/2,a=Math.sqrt(28/3);
    const path=trace(u=>point(a*cos(u),sqrt(7)*sin(u)-a*cos(u)/2),0,2*PI);
    return {title:"Choose a branch",formula:"x^2+xy+y^2=7",
      guide:note+"Change x in halves. Compare the two points above the same input. Watch the second derivative reverse sign.",
      hint:"Keep both terms when differentiating the product. The denominator of the first derivative is x plus twice y.",
      bridge:"y''=-42/(x+2y)^3",...inspect([path],point(x,y),point(d,-2*x-y),-42/d**3)};
  }
  if(model==="fp2DiffReviewRates"){
    const k=j?-1:1,t=i/2,a=t+k,b=t-k,fn=(v:number)=>point(v*v+2*k*v,v*v-2*k*v);
    return {title:"Exchange the coordinates",formula:j?"x=t^2-2t,\\ y=t^2+2t":"x=t^2+2t,\\ y=t^2-2t",
      guide:note+"Use half steps of the parameter. Test both ends. Exchanging coordinates converts a horizontal tangent to a vertical one.",
      hint:"Simplify the ratio of rates, differentiate it with respect to the parameter, then divide by the horizontal rate.",
      bridge:j?"y'=(t+1)/(t-1)":"y'=(t-1)/(t+1)",
      ...inspect([trace(fn,-2,2)],fn(t),point(2*a,2*b),a?k/a**3:null)};
  }
  if(model==="fp2DiffReviewDouble"){
    const t=i*Math.LN2/2,k=j?2:1,fn=(u:number)=>point(sinh(u),cosh(k*u));
    return {title:"Hyperbolic elimination",formula:j?"x=\\sinh t,\\ y=\\cosh(2t)":"x=\\sinh t,\\ y=\\cosh t",
      guide:note+"Each parameter step is half the natural logarithm of two. Doubling the second argument turns the curve into a quadratic.",
      hint:"Write hyperbolic cosine in terms of hyperbolic sine. Check whether the second derivative is constant.",
      bridge:j?"y=1+2x^2":"y=\\sqrt{1+x^2}",
      ...inspect([trace(fn,-2.5,2.5)],fn(t),point(cosh(t),k*sinh(k*t)),j?4:1/cosh(t)**3)};
  }
  if(model==="fp2DiffReviewInverse"){
    const x=i/5,k=j?-1:1,fn=(u:number)=>point(u,j?Math.atanh(u):Math.atan(u));
    const a=1+k*x*x;
    return {title:"Compare inverse functions",formula:j?"y=\\tanh^{-1}x":"y=\\tan^{-1}x",
      guide:note+"Move x in fifths. Which derivative first gives different Maclaurin coefficients at zero?",
      hint:"Both derivatives are one at zero and both second derivatives vanish there. Expand the reciprocal quadratic to find the cubic term of each function.",
      bridge:j?"y'=1/(1-x^2)":"y'=1/(1+x^2)",
      ...inspect([trace(fn,j?-.999:-5,j?.999:5)],fn(x),point(a,1),-2*k*x/a**2)};
  }
  const x=i/4,f=j?cosh:cos,g=j?sinh:sin,k=j?1:-1,fn=(u:number)=>point(u,exp(u)*f(u));
  return {title:"Compare quadratic terms",formula:j?"y=e^x\\cosh x":"y=e^x\\cos x",
    guide:note+"Move x in quarters. Return to zero and compare the two quadratic approximations. Explain any overlap with the tangent.",
    hint:"Use the product rule twice. In the circular case the two contributions involving cosine cancel in the second derivative.",
    bridge:j?"y''=2e^{2x}":"y''=-2e^x\\sin x",
    ...inspect([trace(fn,-5,2)],fn(x),point(1,exp(x)*(f(x)+k*g(x))),j?2*exp(2*x):-2*exp(x)*sin(x))};
}
function lab(key:FP2DifferentiationMixedModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>diffMixedTrial(key,v).report};
}
export const fp2DifferentiationMixedLabs:Record<FP2DifferentiationMixedModel,Activity>={
  fp2DiffReviewEllipse:lab("fp2DiffReviewEllipse","Investigate an implicit conic",[["step",-5,5,1],["Choose the lower root",0,1,1],["View",0,2,1]],[
    "Set x in halves.","Compare both tangents.","Keep the branch sign in the second derivative."
  ]),
  fp2DiffReviewRates:lab("fp2DiffReviewRates","Look for exceptional parameters",[["step",-2,2,1],["Exchange x and y",0,1,1],["View",0,2,1]],[
    "Move the parameter.","Identify a horizontal contact.","Exchange the rates."
  ]),
  fp2DiffReviewDouble:lab("fp2DiffReviewDouble","Eliminate a hyperbolic parameter",[["step",-2,2,1],["Double the argument of cosh",0,1,1],["View",0,2,1]],[
    "Start at the vertex.","Inspect both second derivatives.","Compare with elimination."
  ]),
  fp2DiffReviewInverse:lab("fp2DiffReviewInverse","Build an inverse expansion",[["step",-4,4,1],["Use inverse hyperbolic tangent",0,1,1],["View",0,2,1]],[
    "Compare two inverse slopes.","Use zero as the centre.","Test the sign of the second derivative."
  ]),
  fp2DiffReviewProduct:lab("fp2DiffReviewProduct","Predict a missing power",[["step",-4,4,1],["Use hyperbolic cosine",0,1,1],["View",0,2,1]],[
    "Compare the values at zero.","Inspect the local parabola.","Decide whether the quadratic term survives."
  ])
};
export const isFP2DifferentiationMixedModel=(key:string):key is FP2DifferentiationMixedModel=>Object.hasOwn(fp2DifferentiationMixedLabs,key);
