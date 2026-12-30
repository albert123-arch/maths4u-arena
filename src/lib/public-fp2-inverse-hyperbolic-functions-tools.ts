import type {Activity} from "./public-activities";
import {hyper,inversePair,inverseValue,operator,type Hyperbolic} from "./public-fp2-hyperbolic";
import {display,sketch,valueTable} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2HyperbolicInverseModel="fp2InverseMirror"|"fp2InversePrincipal"|"fp2InverseStrip"|"fp2InverseBranches"|"fp2InverseCompose";
export function inverseTrial(model:FP2HyperbolicInverseModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2InverseCompose"){
    const fn=(v:number)=>j?v:Math.abs(v);
    return {title:"Can the sign be recovered?",formula:j?"y=\\sinh^{-1}(\\sinh x)":"y=\\cosh^{-1}(\\cosh x)",
      guide:"The dotted reference is y = x. Follow the solid output to a negative input and switch functions. Where do you get the input back unchanged?",
      hint:"Cosh gives identical values at opposite arguments. Its inverse always chooses the non-negative argument. Sinh is one-to-one on all real inputs.",
      bridge:j?"y=x":"y=\\lvert x\\rvert",panel:sketch(fn,{probe:i,compare:v=>v}),
      caption:"Input "+i+" returns "+fn(i),report:"Input "+i+" returns "+fn(i)+".",
      table:valueTable("Outputs at opposite inputs",[-2,-1,0,1,2],fn)};
  }
  const mirror=model==="fp2InverseMirror",principal=model==="fp2InversePrincipal",strip=model==="fp2InverseStrip";
  const f:Hyperbolic=mirror?"sinh":principal?(j?"sech":"cosh"):strip?"tanh":j?"coth":"cosech";
  const scale=mirror&&j?2:strip&&j?.5:1,input=i/(mirror?4:2);
  const fn=(t:number)=>principal&&t<0?null:hyper[f](scale*t);
  const bounds=strip||f==="coth"?[-1,1]:f==="sech"||f==="cosech"?[0]:[];
  const panel=inversePair(fn,input,bounds),w=panel.output;
  const coords=w===null?"No point at zero":"("+display(w)+", "+input+")";
  const note=mirror?"Each step is a quarter. Try doubling the argument.":principal?"Use half steps. Only the non-negative half of the original graph is drawn.":
    strip?"Each step is a half. Compare the solid curve with the two vertical boundaries.":"Move by halves. The original curve has no point at zero. Keep its two branches separate.";
  const hint=mirror?"The inverse undoes both operations in reverse order. Apply inverse sinh before undoing any scaling of the input.":
    principal?"Cosh and sech are even. Their restrictions to non-negative inputs are one-to-one. The first point reflects to (1, 0) in both cases.":
    strip?"The horizontal limits of tanh become vertical asymptotes of the inverse. Halving the original input doubles every inverse output.":
    "Cosech never reaches zero. Coth has magnitude strictly above one. These restrictions on output become restrictions on the input of the inverse.";
  const argument=scale===2?"2t":scale===.5?"(t/2)":"t";
  const bridge=mirror?(j?"f^{-1}(x)=\\tfrac12\\sinh^{-1}x":"f^{-1}(x)=\\sinh^{-1}x"):
    principal?(j?"0<x\\le1":"x\\ge1"):strip?"-1<x<1":j?"\\lvert x\\rvert>1":"x\\ne0";
  const samples=principal?[0,1,2]:[-1,0,1];
  return {title:"Read the reflected point",formula:"f(t)="+operator(f)+" "+argument,
    guide:"The dashed original carries a square. Its reflection in the diagonal is solid and carries a dot. "+note,
    hint,bridge,panel,caption:coords,report:w===null?"Undefined input. No reflected point.":"Inverse point "+coords+".",
    table:valuesTable("Swap coordinates, then check",["t","f(t)","Inverse"],samples.map(n=>{
      const y=fn(n),back=y===null?null:inverseValue(f,y);
      return [String(n),display(y),display(back===null?null:back/scale)];
    }))};
}
function lab(key:FP2HyperbolicInverseModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>inverseTrial(key,v).report};
}
export const fp2HyperbolicInverseLabs:Record<FP2HyperbolicInverseModel,Activity>={
  fp2InverseMirror:lab("fp2InverseMirror","Reflect a one-to-one curve",[["step",-4,4,1],["Double the original argument",0,1,1],["View",0,2,1]],[
    "Follow the square.","Exchange the two coordinates.","Compare the inverse curves."
  ]),
  fp2InversePrincipal:lab("fp2InversePrincipal","Restrict before reflecting",[["step",0,4,1],["Use the reciprocal sech",0,1,1],["View",0,2,1]],[
    "Choose a non-negative argument.","Locate the endpoint.","Read the inverse domain."
  ]),
  fp2InverseStrip:lab("fp2InverseStrip","Follow a horizontal limit",[["step",-8,8,1],["Halve the original argument",0,1,1],["View",0,2,1]],[
    "Follow the changing point.","Compare with the boundary lines.","Reflect the asymptote."
  ]),
  fp2InverseBranches:lab("fp2InverseBranches","Separate two inverse branches",[["step",-5,5,1],["Reflect coth instead",0,1,1],["View",0,2,1]],[
    "Move towards the forbidden input.","Compare the two branches.","Read the missing interval."
  ]),
  fp2InverseCompose:lab("fp2InverseCompose","Undo the original function",[["input",-3,3,1],["Use sinh instead",0,1,1],["View",0,2,1]],[
    "Start with a negative argument.","Compare with the identity line.","Find where the original sign is lost."
  ])
};
export const isFP2HyperbolicInverseModel=(key:string):key is FP2HyperbolicInverseModel=>Object.hasOwn(fp2HyperbolicInverseLabs,key);
