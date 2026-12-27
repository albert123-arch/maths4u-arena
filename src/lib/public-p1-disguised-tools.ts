import type {Activity} from "./public-activities";
import {polyText} from "./public-am-polynomial-roots-tools";
import {crossings} from "./public-completing-tools";

export type P1DisguisedModel="p1SquareInputs"|"p1RootInputs"|"p1InnerInputs"|"p1AngleInputs"|"p1ReciprocalInputs";
type Form="square"|"root"|"inner"|"sin"|"cos"|"tan"|"reciprocal";
type Trial=[form:Form,first:number,second:number,p?:number];
const cards:Record<P1DisguisedModel,Trial[]>={
  p1SquareInputs:[["square",4,9],["square",-1,4],["square",0,9],["square",4,4],["square",.5,5],["square",-1,7]],
  p1RootInputs:[["root",2,3],["root",-1.5,1],["root",.5,3],["root",0,3,2],["root",-3,-1,-1],["root",1,4,1],["root",-2,1,-2]],
  p1InnerInputs:[["inner",0,3,-2],["inner",-4,5,4],["inner",-5,5,-4],["inner",2,6,1],["inner",0,4,-3]],
  p1AngleInputs:[["sin",0,.5],["cos",-1,.5],["tan",-1,1],["sin",-2,.5],["cos",-1,0],["tan",-1,2],["cos",.5,1]],
  p1ReciprocalInputs:[["reciprocal",-2,2],["reciprocal",1,3],["reciprocal",-2.5,2.5],["reciprocal",-2,2.5],["reciprocal",-3,3]]
};

const steps:Record<P1DisguisedModel,[number,number]>={
  p1SquareInputs:[-4,18],p1RootInputs:[-6,8],p1InnerInputs:[-10,12],p1AngleInputs:[-4,4],p1ReciprocalInputs:[-8,8]
};
const rad=Math.PI/180;
const degree=(x:number)=>Math.round(((x+360)%360)*1e10)/1e10;
const distinct=(values:number[])=>[...new Set(values)].sort((a,b)=>a-b);

function inverse(form:Form,u:number,p:number){
  if(form==="square")return crossings(0,u);
  if(form==="root")return u<0?[]:[p+u*u];
  if(form==="inner")return crossings(-p/2,u+p*p/4);
  if(form==="reciprocal")return crossings(u/2,u*u/4-1);
  if(form==="tan"){
    const x=Math.atan(u)/rad;
    return distinct([degree(x),degree(x+180)]);
  }
  if(Math.abs(u)>1)return [];
  const x=(form==="sin"?Math.asin(u):Math.acos(u))/rad;
  return distinct([degree(x),degree(form==="sin"?180-x:-x)]);
}
const plain=(x:number)=>Number.isInteger(4*x)?String(x):"≈ "+Number(x.toFixed(3));
export function inputTrial(model:P1DisguisedModel,[step,card,view]:number[]){
  const [form,first,second,p=0]=cards[model][card-1];
  const angle=model==="p1AngleInputs";
  const map=(x:number)=>{
    if(form==="root")return x<p?null:Math.sqrt(x-p);
    if(form==="reciprocal")return x===0?null:x+1/x;
    if(form==="inner")return x*x+p*x;
    if(form==="square")return x*x;
    if(form==="tan"&&Math.abs(Math.cos(rad*x))<1e-10)return null;
    return Math[form](rad*x);
  };
  const levels=distinct([first,second]);
  const coefficient=[1,2,4].find(n=>Number.isInteger(n*(first+second))&&Number.isInteger(n*first*second))!;
  const reduced=polyText([coefficient,-coefficient*(first+second),coefficient*first*second]).replaceAll("x","u")+"=0";
  const substitution=form==="root"?"\\sqrt{"+polyText([1,-p])+"}":form==="reciprocal"?"x+\\frac1x":
    angle?"\\"+form+" x":polyText([1,p,0]);
  const u=step/2,inputs=inverse(form,u,p);
  const branches=levels.map(t=>({t,values:inverse(form,t,p)}));
  const answers=distinct(branches.flatMap(row=>row.values));
  const qualifies=levels.includes(u);
  const status=!qualifies?"Trial only.":inputs.length?"Valid level.":"Impossible level.";
  const show=(arr:number[])=>arr.map(n=>plain(n)+(angle?"°":"")).join(", ");
  const report="u = "+u+". "+status+" "+inputs.length+" matching "+(inputs.length===1?"input":"inputs")+". "+answers.length+" distinct "+(answers.length===1?"solution":"solutions")+" in total.";
  const hint={
    p1SquareInputs:"Above zero a horizontal line meets both arms. At zero only one input remains.",
    p1RootInputs:"A principal square root cannot have a negative output. Reject that level before squaring.",
    p1InnerInputs:"Complete the inner square to find the lowest possible level, which need not be zero.",
    p1AngleInputs:"Use degrees from 0 inclusive to 360 exclusive. The dashed vertical lines for tangent are outside its domain.",
    p1ReciprocalInputs:"Use x ≠ 0. Multiplying by x gives a quadratic in x for each u. Check its discriminant."
  }[model];
  return {form,p,angle,step,card,view,u,map,inputs,branches,levels,answers,qualifies,show,report,hint,substitution,reduced,
    count:cards[model].length,limits:steps[model]};
}

const lab=(model:P1DisguisedModel,title:string,guide:Activity["guide"]):Activity=>({
  title,fields:[["Half-steps",steps[model][0],steps[model][1],1],["Equation",1,cards[model].length,1],["View",0,2,1]],
  guide,result:v=>inputTrial(model,v).report
});
export const p1DisguisedLabs:Record<P1DisguisedModel,Activity>={
  p1SquareInputs:lab("p1SquareInputs","Recover both square roots",[
    "Find the quadratic roots in u.","Drag the level across the turning point.","Explain why a zero level contributes just one x."
  ]),
  p1RootInputs:lab("p1RootInputs","Filter square root outputs",[
    "Check the domain of the square root.","Try each root of the equation in u.","Explain why a negative level cannot be squared to give a solution."
  ]),
  p1InnerInputs:lab("p1InnerInputs","Look inside a second quadratic",[
    "Find the minimum of the inner expression.","Try a negative level above that minimum.","Compare the number of inputs below, at and above the minimum."
  ]),
  p1AngleInputs:lab("p1AngleInputs","Count angles in one turn",[
    "Mark the angular interval in degrees.","Match the levels to the graph and inspect the endpoints.","Explain why an inverse key alone may miss a solution."
  ]),
  p1ReciprocalInputs:lab("p1ReciprocalInputs","Test reciprocal levels",[
    "Exclude zero from the domain.","Slide a horizontal level from one branch to the other.","Relate the gap between the branches to a discriminant."
  ])
};
export const isP1DisguisedModel=(key:string):key is P1DisguisedModel=>Object.hasOwn(p1DisguisedLabs,key);
