import type {Activity} from "./public-activities";
import {sketch,display} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2PolynomialAnglesModel="fp2PolynomialAnglesCosine"|"fp2PolynomialAnglesFifth"|"fp2PolynomialAnglesTangent"|"fp2PolynomialAnglesReciprocal"|"fp2PolynomialAnglesDeduce";

type Study={
  title:string;formula:string;guide:string;hint:string;bridge:string;
  angles:number[];den:number;map:(a:number)=>number;f:(x:number)=>number;
  xStep:number;yStep:number;
};

function roots(n:number,d:Study):ProofTrial{
  const entries=d.angles.map(k=>({angle:k+"π/"+d.den,x:d.map(k*Math.PI/d.den)}));
  const {angle,x}=entries[n-1];
  return {title:d.title,guide:"Move the dashed line through the roots. "+d.guide,
    formula:d.formula,bridge:d.bridge,hint:d.hint,caption:"Root "+n+"   x ≈ "+display(x),
    report:"Angle "+angle+". Root "+display(x)+". Polynomial value "+display(d.f(x))+".",
    panel:sketch(d.f,{probe:x,xStep:d.xStep,yStep:d.yStep,knots:entries.map(r=>r.x),
      points:entries.map(r=>[r.x,0])}),
    table:valuesTable("Angle order and rounded roots",["Number","Angle","Root"],
      entries.map((e,i)=>[String(i+1),e.angle,display(e.x)]))};
}

export function polynomialTrial(model:FP2PolynomialAnglesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {sin,cos,tan}=Math;
  if(model==="fp2PolynomialAnglesCosine"){
    return roots(i,{title:"A triple-angle cubic",formula:j?"8x^3-6x+1=0":"8x^3-6x-1=0",
      f:x=>8*x**3-6*x+(j?1:-1),map:cos,angles:j?[2,4,8]:[1,5,7],den:9,xStep:.25,yStep:.75,
      bridge:j?"x=\\cos\\theta,\\quad \\cos3\\theta=-1/2":"x=\\cos\\theta,\\quad \\cos3\\theta=1/2",
      guide:"As the angle increases from zero to π, which way does the chosen point move?",
      hint:"Cosine decreases on this interval. Reversing the target sign reflects the set of roots through zero."});
  }
  if(model==="fp2PolynomialAnglesFifth"){
    return roots(i,{title:"Remove the zero factor",formula:"16x^4-20x^2+5=0",
      f:x=>16*x**4-20*x*x+5,map:j?sin:cos,angles:j?[-2,-1,1,2]:[1,3,7,9],den:j?5:10,xStep:.25,yStep:1,
      bridge:j?"x=\\sin\\theta,\\quad \\sin5\\theta=0":"x=\\cos\\theta,\\quad \\cos5\\theta=0",
      guide:"Switch the substitution. The crossings stay fixed but their order changes.",
      hint:"Multiplication by x introduces zero into the fifth-degree equation. Check the original quartic to remove that extra candidate."});
  }
  if(model==="fp2PolynomialAnglesTangent"){
    const k=j?-1:1;
    return roots(i,{title:"One tangent interval",formula:j?"x^3+3x^2-3x-1=0":"x^3-3x^2-3x+1=0",
      f:x=>x**3-3*k*x*x-3*x+k,map:tan,angles:j?[-5,-1,3]:[-3,1,5],den:12,xStep:1,yStep:2,
      bridge:j?"x=\\tan\\theta,\\quad \\tan3\\theta=-1":"x=\\tan\\theta,\\quad \\tan3\\theta=1",
      guide:"Select each angle strictly between minus π over two and π over two.",
      hint:"Check that one minus three times the square of the root is nonzero before using the ratio."});
  }
  if(model==="fp2PolynomialAnglesReciprocal"){
    return roots(i,{title:"A reciprocal substitution",formula:"x^4-8x^2+8=0",
      f:x=>x**4-8*x*x+8,map:t=>1/(j?sin(t):cos(t)),angles:j?[-3,-1,1,3]:[1,3,5,7],den:8,xStep:.5,yStep:2,
      bridge:j?"x=1/\\sin\\theta,\\quad \\cos4\\theta=0":"x=1/\\cos\\theta,\\quad \\cos4\\theta=0",
      guide:"Switch between secant and cosecant. Look at the gap around zero.",
      hint:"No root has magnitude below one. The four distinct values exhaust the degree, so this substitution misses no other roots."});
  }
  return roots(i,{title:"Two squared values",formula:j?"5x^2-10x+1=0":"x^2-10x+5=0",
    f:x=>j?5*x*x-10*x+1:x*x-10*x+5,map:t=>j?1/tan(t)**2:tan(t)**2,
    angles:[1,2],den:5,xStep:j ? .5 : 2,yStep:j?1:4,
    bridge:j?"x=\\cot^2\\theta,\\quad \\tan5\\theta=0":"x=\\tan^2\\theta,\\quad \\tan5\\theta=0",
    guide:"Compare the angles π over five and twice that. Watch the axis scale change when taking reciprocals.",
    hint:"The smaller acute angle gives the smaller tangent squared and the larger cotangent squared. This tells you which sign to choose in the quadratic formula."});
}
function lab(key:FP2PolynomialAnglesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>polynomialTrial(key,v).report};
}
export const fp2PolynomialAnglesLabs:Record<FP2PolynomialAnglesModel,Activity>={
  fp2PolynomialAnglesCosine:lab("fp2PolynomialAnglesCosine","Three distinct cosines",[["root number",1,3,1],["Change the sign",0,1,1],["View",0,2,1]],[
    "Select a crossing.","Compare its angle with nearby values.","Check the root list against the degree."
  ]),
  fp2PolynomialAnglesFifth:lab("fp2PolynomialAnglesFifth","Two routes to four roots",[["root number",1,4,1],["Use sine",0,1,1],["View",0,2,1]],[
    "Select a crossing.","Compare its angle with nearby values.","Check the root list against the degree."
  ]),
  fp2PolynomialAnglesTangent:lab("fp2PolynomialAnglesTangent","Cubic from a tangent",[["root number",1,3,1],["Target minus one",0,1,1],["View",0,2,1]],[
    "Select a crossing.","Compare its angle with nearby values.","Check the root list against the degree."
  ]),
  fp2PolynomialAnglesReciprocal:lab("fp2PolynomialAnglesReciprocal","Take reciprocal ratios",[["root number",1,4,1],["Use cosecant",0,1,1],["View",0,2,1]],[
    "Select a crossing.","Compare its angle with nearby values.","Check the root list against the degree."
  ]),
  fp2PolynomialAnglesDeduce:lab("fp2PolynomialAnglesDeduce","Extract exact squares",[["root number",1,2,1],["Use cotangent squared",0,1,1],["View",0,2,1]],[
    "Select a crossing.","Compare its angle with nearby values.","Check the root list against the degree."
  ])
};
export const isFP2PolynomialAnglesModel=(key:string):key is FP2PolynomialAnglesModel=>Object.hasOwn(fp2PolynomialAnglesLabs,key);
