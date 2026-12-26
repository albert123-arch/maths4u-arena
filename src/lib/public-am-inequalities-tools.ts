import type {Activity} from "./public-activities";
import {crossings,polyText} from "./public-completing-tools";
import type {Limit} from "./public-number-tools";

export type AmInequalityModel="amSigns"|"amShade"|"amIntegers";
export const comparisons=["<","≤",">","≥"] as const;
const factors:Limit[]=[["First zero",-5,5,0.5],["Second zero",-5,5,0.5]];
const controls:Limit[]=[["Stretch",1,4,1],["Open downwards",0,1,1],["Relation",0,3,1]];
const trial:Limit=["Test input",-8,8,0.25];
const show=(n:number)=>String(n).replace("-","−");

export function inequalityData(model:AmInequalityModel,[u,v,mag,down,op,t,radius]:number[]){
  const moving=model==="amShade",discrete=model==="amIntegers";
  const a=down?-mag:mag;
  const h=moving?u:(u+v)/2,q=moving?v:((u-v)/2)**2;
  const roots=crossings(h,q);
  // Squaring a computed surd can otherwise put a boundary on the wrong side of zero.
  const f=(x:number)=>roots.includes(x)?0:a*((x-h)**2-q);
  const expression=polyText([a,-2*a*h,a*(h*h-q)]);
  const relation=comparisons[op],include=op%2===1,positive=op>=2;
  const accepts=(x:number)=>{const y=f(x);return y===0?include:positive?y>0:y<0;};
  const outside=positive===(a>0);
  const span=discrete?Math.max(7,Math.abs(t)+radius+1):Math.max(9,Math.ceil(Math.abs(h)+Math.sqrt(Math.max(0,q)))+1);
  const labels=roots.map((x,i)=>Number.isInteger(2*x)?show(x):
    (h?show(h)+(i?" + ":" − "):i?"":"−")+"√"+show(q));
  const cuts=[-span,...roots,span];
  const parts=cuts.slice(1).map((r,i)=>{
    const l=cuts[i],x=(l+r)/2;
    return {l,r,sign:f(x)>0?"+":"−",allowed:accepts(x)};
  });
  const integers=discrete?Array.from({length:2*radius+1},(_,i)=>t-radius+i):[];
  const selected=integers.filter(accepts);
  const low=include?"≤":"<",high=include?"≥":">";
  let solution:string;
  if(discrete)solution=selected.length?"{"+selected.map(show).join(", ")+"}":"No solutions";
  else if(!roots.length)solution=outside?"All real x":"No solutions";
  else if(roots.length===1)solution=outside?(include?"All real x":"x ≠ "+labels[0]):(include?"x = "+labels[0]:"No solutions");
  else solution=outside?"x "+low+" "+labels[0]+" or x "+high+" "+labels[1]:labels[0]+" "+low+" x "+low+" "+labels[1];
  const report=solution+". "+(discrete?selected.length+" integer solution"+(selected.length===1?"":"s")+" in the window.":
    "At x = "+show(t)+", f(x) = "+show(f(t))+". "+(accepts(t)?"Included.":"Excluded."));
  return {a,h,q,f,expression,relation,include,accepts,roots,labels,parts,span,integers,selected,solution,report};
}

export const amInequalityLabs:Record<AmInequalityModel,Activity>={
  amSigns:{
    title:"Test the sign of each region",
    fields:[...factors,...controls,trial],
    guide:["Test a point in each region cut out by the zeros. Predict which intervals belong to the answer.",
      "Move the test input across each zero. Switch between strict and inclusive inequalities, then turn the parabola over.",
      "Why does the sign between consecutive zeros stay constant? Which change affects only the endpoints?"],
    result:v=>inequalityData("amSigns",v).report
  },
  amShade:{
    title:"Move the vertex across the axis",
    fields:[["Centre",-3,3,0.5],["Squared distance target",-4,25,0.25],...controls,trial],
    guide:["The expression is a times ((x − h)² − q), with q the target. Predict what happens as q falls to zero.",
      "Try a positive target, zero and a negative target. Compare the curve and the solution line each time.",
      "Can an inequality have just one solution? Can it include every real input except one?"],
    result:v=>inequalityData("amShade",v).report
  },
  amIntegers:{
    title:"Keep the permitted integers",
    fields:[...factors,...controls,["Window centre",-3,3,1],["Window radius",1,5,1]],
    guide:["Solve over the real numbers first. Which integer points in the window survive?",
      "Move the centre of the window. Switch between strict and inclusive signs at an integer zero and a fractional zero.",
      "When can the interval change without changing the permitted integers?"],
    result:v=>inequalityData("amIntegers",v).report
  }
};
export const isAmInequalityModel=(key:string):key is AmInequalityModel=>Object.hasOwn(amInequalityLabs,key);
