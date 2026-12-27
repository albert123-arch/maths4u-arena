import type {Activity} from "./public-activities";
import {polyText} from "./public-completing-tools";
import {highestFactor} from "./public-equivalent-tools";
import {value} from "./public-fractions-tools";

export type P1InequalitiesModel="p1Zeros"|"p1SignIntervals"|"p1Surds"|"p1Touches"|"p1Restrictions";
type Case=[a:number,b:number,c:number,firstInteger?:number,lastInteger?:number];
const cases:Record<P1InequalitiesModel,Case[]>={
  p1Zeros:[[2,5,-12],[4,-4,-3],[1,2,-7],[2,3,-1],[1,-3,-4]],
  p1SignIntervals:[[1,1,-12],[2,-5,-3],[-1,3,4],[1,-1,-6],[-4,0,9],[1,1,-6],[-2,-1,6]],
  p1Surds:[[1,-4,1],[1,2,-4],[3,-2,-2],[-2,-1,4],[3,-6,-18],[1,-6,7]],
  p1Touches:[[4,-12,9],[-1,-6,-9],[2,4,5],[-1,4,-9],[1,4,4],[1,2,0],[1,2,1],[1,2,2]],
  p1Restrictions:[[1,-5,-6],[2,3,-5,-4,4],[-1,2,8,0,6],[-1,8,-12,0,6],[1,-1,-6,1,6],[1,2,-3,-5,2]]
};
export const relations=["=","<","≤",">","≥"];
const minus=(n:number)=>String(n).replace("-","−");
function exactRoots(a:number,b:number,D:number){
  const m=-b*Math.sign(a),q=2*Math.abs(a);
  if(D<0)return [];
  if(D===0)return [value(m,q).replace("-","−")];
  const r=Math.sqrt(D);
  if(Number.isInteger(r))return [m-r,m+r].map(v=>value(v,q).replace("-","−"));
  let s=Math.floor(r);
  while(D%(s*s))s--;
  const g=highestFactor(highestFactor(Math.abs(m),s),q);
  const radical=(s===g?"":String(s/g))+"√"+D/(s*s);
  return ["−","+"].map(sign=>{
    const raw=m?minus(m/g)+" "+sign+" "+radical:(sign==="−"?"−":"")+radical;
    return q===g?raw:(m?"("+raw+")":raw)+"/"+q/g;
  });
}

export function signTrial(model:P1InequalitiesModel,[x,card,op,discrete,view]:number[]){
  const [a,b,c,lo=-6,hi=6]=cases[model][card-1];
  const D=b*b-4*a*c,h=-b/(2*a);
  const roots=D<0?[]:D===0?[h]:[h-Math.sqrt(D)/(2*Math.abs(a)),h+Math.sqrt(D)/(2*Math.abs(a))];
  const labels=exactRoots(a,b,D);
  const f=(v:number)=>roots.includes(v)?0:(a*v+b)*v+c;
  const closed=op%2===0;
  const accepts=(v:number)=>f(v)===0?closed:op===0?false:op<3?f(v)<0:f(v)>0;
  const stops=[-7,...roots,7];
  const intervals=stops.slice(1).map((r,i)=>{
    const l=stops[i],mid=(l+r)/2;
    return {l,r,sign:f(mid)>0?"+":"−",on:accepts(mid)};
  });
  const lt=closed?"≤":"<",gt=closed?"≥":">",outside=intervals[0].on;
  const real=op===0?(labels.length?"x = "+labels.join(" or x = "):"No real solution"):
    !roots.length?(outside?"All real x":"No real solution"):
    roots.length===1?(outside?(closed?"All real x":"All real x except "+labels[0]):closed?"x = "+labels[0]:"No real solution"):
    outside?"x "+lt+" "+labels[0]+" or x "+gt+" "+labels[1]:labels[0]+" "+lt+" x "+lt+" "+labels[1];
  const integers=Array.from({length:hi-lo+1},(_,n)=>lo+n);
  const kept=integers.filter(accepts);
  const solution=discrete?"Integers from "+lo+" to "+hi+": "+(kept.length?kept.map(minus).join(", "):"none"):real;
  const on=accepts(x)&&(!discrete||x>=lo&&x<=hi);
  const report=solution+". At x = "+x+", f(x) = "+f(x)+". "+(on?"Included.":"Excluded.");
  const hint={
    p1Zeros:"Find the zeros by factors or the formula. Switch from equality to a strict inequality to see the change.",
    p1SignIntervals:"Test one point between each pair of boundaries. Switch the relation and explain which signs you keep.",
    p1Surds:"Use the displayed radical boundaries. A rounded root could put a test point on the wrong side.",
    p1Touches:"Check the sign on both sides of a double root. Try including equality at the point of contact.",
    p1Restrictions:"Solve over the reals first, then count only marked integers within the displayed window."
  }[model];
  return {a,b,c,x,card,op,view,count:cases[model].length,relation:relations[op],discrete:!!discrete,lo,hi,D,h,f,roots,labels,
    closed,accepts,intervals,integers,kept,on,real,report,hint,expression:polyText([a,b,c])};
}

const lab=(model:P1InequalitiesModel,title:string,guide:Activity["guide"]):Activity=>({
  title,fields:[["Probe x",-6,6,1],["Curve",1,cases[model].length,1],["Relation",0,4,1],["Integers",0,1,1],["View",0,2,1]],
  guide,result:v=>signTrial(model,v).report
});
export const p1InequalitiesLabs:Record<P1InequalitiesModel,Activity>={
  p1Zeros:lab("p1Zeros","Locate the boundary solutions",[
    "Start with equality. Predict the zeros.","Drag x and check the sign of the expression.","Change the relation. What replaces the two isolated solutions?"
  ]),
  p1SignIntervals:lab("p1SignIntervals","Build the sign chart",[
    "Predict the signs before and after each zero.","Check a test value in each region.","Compare the open and filled endpoints as you include equality."
  ]),
  p1Surds:lab("p1Surds","Keep the exact cut points",[
    "Find the discriminant and write exact roots.","Compare the roots with the integer ticks.","Switch to integers and explain the extreme choices without rounding."
  ]),
  p1Touches:lab("p1Touches","Trace a double root",[
    "Check how many times the curve meets zero.","Compare a strict sign with its inclusive version.","Explain why a solution may be one point, all real values or an empty set."
  ]),
  p1Restrictions:lab("p1Restrictions","Filter an integer window",[
    "Identify the real solution first.","Choose Integers and look at the permitted window.","Move the probe outside the window and explain why satisfying the sign alone may fail."
  ])
};
export const isP1InequalitiesModel=(key:string):key is P1InequalitiesModel=>Object.hasOwn(p1InequalitiesLabs,key);
