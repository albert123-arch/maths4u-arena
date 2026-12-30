import type {Activity} from "./public-activities";
import {logStep} from "./public-fp2-hyperbolic";
import {display,sketch,valuePairs,valueTable} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2HyperbolicIdentitiesModel="fp2IdentityCore"|"fp2IdentityBounded"|"fp2IdentityGap"|"fp2IdentitySign"|"fp2IdentityRule";
export function identityTrial(model:FP2HyperbolicIdentitiesModel,values:number[]):ProofTrial{
  const [i,j]=values,x=i/4;
  const s=(u:number)=>Math.sinh(u)**2,c=(u:number)=>Math.cosh(u)**2;
  const xs=[-.75,0,.75];
  if(model==="fp2IdentityCore"){
    const fn=(u:number)=>c(u)+(j?1:-1)*s(u);
    return {title:"Is it constant?",formula:"y=\\cosh^2x"+(j?"+":"-")+"\\sinh^2x",
      guide:"One step is 0.25. Compare the solid curve with the dotted level one. The two candidates agree at zero. Test another input before using the definitions.",
      hint:"Factor the difference of two squares. The factors are exp(x) and exp(−x). Changing to a sum adds twice the square of sinh.",
      bridge:j?"y=1+2\\sinh^2x":"y=e^xe^{-x}=1",
      panel:sketch(fn,{probe:x,compare:()=>1,xStep:.25}),caption:"At x = "+x+" get "+display(fn(x)),
      report:(j?"Sum":"Difference")+" at "+x+" gives "+display(fn(x))+".",
      table:valuePairs("Subtract the two squares",xs,c,s,"cosh²","sinh²")};
  }
  if(model==="fp2IdentityBounded"){
    const a=(u:number)=>Math.tanh(u)**2,b=(u:number)=>1/c(u),fn=j?b:a,other=j?a:b;
    return {title:"Two pieces of one",formula:"\\tanh^2x+\\operatorname{sech}^2x=1",
      guide:"One step is 0.25. The solid curve carries the marker. The dotted curve shows the other term. Switch the terms to see how their heights add to one.",
      hint:"Divide the identity for cosh and sinh by the square of cosh. This is allowed everywhere because cosh is at least one.",
      bridge:j?"\\operatorname{sech}^2x=1-\\tanh^2x":"\\tanh^2x=1-\\operatorname{sech}^2x",
      panel:sketch(fn,{probe:x,compare:other,xStep:.5,yStep:.25}),
      caption:(j?"sech²":"tanh²")+" at "+x+" gives "+display(fn(x)),
      report:(j?"sech²":"tanh²")+" = "+display(fn(x))+". Other term = "+display(other(x))+".",
      table:valuePairs("Complementary values",[-1,0,1],a,b,"tanh²","sech²")};
  }
  if(model==="fp2IdentityGap"){
    const fn=(u:number)=>u===0?null:j?c(u)/s(u):1;
    return {title:"Can the gap be filled?",formula:j?"y=\\coth^2x":"y=\\coth^2x-\\operatorname{cosech}^2x",
      guide:"Step through zero in quarters. The open point belongs to neither expression. Switch to the first term alone to see its vertical asymptote.",
      hint:"Dividing by sinh squared requires a non-zero input. The difference simplifies to one on its domain. At zero the original expression still has no value.",
      bridge:j?"\\coth^2x=1+\\operatorname{cosech}^2x":"y=1,\\quad x\\ne0",
      panel:sketch(fn,{probe:x,poles:j?[0]:[],holes:j?[]:[[0,1]],xStep:.5,yStep:j?4:.25}),
      caption:"At x = "+x+" get "+display(fn(x)),report:(j?"First term":"Difference")+" at "+x+": "+display(fn(x))+".",
      table:valueTable("Inspect the original domain",xs,fn)};
  }
  if(model==="fp2IdentitySign"){
    const {x:t,exact}=logStep(j?-i:i),u=Math.cosh(t),v=Math.sinh(t);
    const top=(x:number)=>x<1?null:Math.sqrt(x*x-1);
    return {title:"One input, two possible signs",formula:"(x,y)=(\\cosh t,\\sinh t)",
      guide:"Here the horizontal coordinate is cosh t. The vertical coordinate is sinh t. From index zero the magnitude of t is the log of 1, 2, 3 and so on. Switch the sign of t to exchange branches.",
      hint:"The square root gives the magnitude of sinh. Negative t places the point below the axis. For zero the two signs give the same point.",
      bridge:"y^2=x^2-1,\\quad x\\ge1",
      panel:sketch(top,{second:x=>x<1?null:-Math.sqrt(x*x-1),points:[[u,v]],knots:[1],xStep:.5,yStep:.5}),
      caption:"("+exact.cosh+", "+exact.sinh+")",
      report:"cosh t = "+exact.cosh+". sinh t = "+exact.sinh+".",
      table:valuesTable("Exact pairs",["Index","cosh t","sinh t"],[0,1,2,3,4].map(n=>{
        const e=logStep(j?-n:n).exact;return [String(n),e.cosh,e.sinh];
      }))};
  }
  const fn=(u:number)=>1+(j?-2:2)*s(u),target=(u:number)=>Math.cosh(2*u);
  return {title:"An identity or a coincidence?",formula:"y=1"+(j?"-":"+")+"2\\sinh^2x",
    guide:"Step in quarters. The dotted target is cosh of twice the input. The solid curve is a proposed formula. A match at one input cannot establish an identity.",
    hint:"A pair of sine factors changes the sign of its term in the hyperbolic version. Prove the resulting identity by expanding the square using exponentials.",
    bridge:"\\cosh(2x)=1+2\\sinh^2x",
    panel:sketch(fn,{probe:x,compare:target,xStep:.25}),caption:"Test x = "+x,
    report:(!j||!i?"Match":"Mismatch")+" at "+x+". Target "+display(target(x))+".",
    table:valuePairs("Three tests of the claim",[0,.5,1],fn,target,"Claim","Target")};
}
function lab(key:FP2HyperbolicIdentitiesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>identityTrial(key,v).report};
}
export const fp2HyperbolicIdentitiesLabs:Record<FP2HyperbolicIdentitiesModel,Activity>={
  fp2IdentityCore:lab("fp2IdentityCore","A difference of squares",[["step",-4,4,1],["Test the sum instead",0,1,1],["View",0,2,1]],[
    "Compare against one.","Reverse the sign.","Find an input that separates the claims."
  ]),
  fp2IdentityBounded:lab("fp2IdentityBounded","A pair of complementary squares",[["step",-5,5,1],["Exchange the two squares",0,1,1],["View",0,2,1]],[
    "Move along the curve.","Compare each value with its complement.","Add the values in the table."
  ]),
  fp2IdentityGap:lab("fp2IdentityGap","Keep the original domain",[["step",-4,4,1],["Show coth squared",0,1,1],["View",0,2,1]],[
    "Track the gap at zero.","Inspect the separate quotient.","Check the cancelled expression again."
  ]),
  fp2IdentitySign:lab("fp2IdentitySign","Choose the branch by sign",[["index",0,4,1],["Take a negative parameter",0,1,1],["View",0,2,1]],[
    "Fix the cosh value.","Switch the sign of the argument.","Read the exact sinh value."
  ]),
  fp2IdentityRule:lab("fp2IdentityRule","A sign rule on trial",[["step",-3,3,1],["Use the circular sign unchanged",0,1,1],["View",0,2,1]],[
    "Compare with cosh of twice the input.","Search for an accidental match.","Test another point and explain it."
  ])
};
export const isFP2HyperbolicIdentitiesModel=(key:string):key is FP2HyperbolicIdentitiesModel=>Object.hasOwn(fp2HyperbolicIdentitiesLabs,key);
