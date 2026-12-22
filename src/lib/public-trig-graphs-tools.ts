import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {approx,rad} from "./public-right-triangle-ratios-tools";

export type TrigGraphsModel="tgSweep"|"tgCut"|"tgPeriod"|"tgPair";
export const trigNames=["sin","cos","tan"];
export function trigValue(fn:number,x:number){
  if(fn===2&&Math.abs(Math.cos(x*rad))<1e-12)return null;
  return [Math.sin,Math.cos,Math.tan][fn](x*rad);
}
export const period=(fn:number,k=1)=>(fn===2?180:360)/k;
const normalise=(a:number)=>Math.round(a*1e9)/1e9;
export function intersections(fn:number,level:number,k=1){
  if(fn!==2&&Math.abs(level)>1)return [];
  const angle=[Math.asin,Math.acos,Math.atan][fn](level)/rad;
  const start=fn===0?[angle,180-angle]:fn===1?[angle,-angle]:[angle];
  const roots=new Set<number>();
  for(const a of start){
    const step=period(fn);
    for(let t=-1;t<=2*k+1;t++){
      const x=normalise((a+t*step)/k);
      if(x>=0&&x<=360)roots.add(x);
    }
  }
  return [...roots].sort((a,b)=>a-b);
}
export function hits(fn:number,levels:number[]){
  return [...new Set(levels.flatMap(level=>intersections(fn,level)))].sort((a,b)=>a-b);
}
export const poles=(fn:number,k:number)=>fn===2?Array.from({length:2*k},(_,i)=>(90+180*i)/k):[];
// Never draw across a tangent pole or across an off-screen branch.
export function curves(fn:number,k:number,limit:number){
  const pieces:number[][][]=[];
  let line:number[][]=[];
  const close=()=>{if(line.length>1)pieces.push(line);line=[];};
  for(let i=0;i<=720*k;i++){
    const x=i/(2*k),y=trigValue(fn,i/2);
    if(y===null||Math.abs(y)>limit)close();
    else line.push([x,y]);
  }
  close();
  return pieces;
}
const show=(x:number|null)=>x===null?"not defined":String(approx(x));
const solutions=(fn:number,levels:number[])=>{
  const xs=hits(fn,levels);
  return xs.length?xs.length+" solution"+(xs.length===1?"":"s")+" · "+xs.map(a=>approx(a)+"°").join(", "):"No solutions in this turn.";
};
const which:Limit=["Function (sin cos tan)",0,2,1],level=(name:string):Limit=>[name,-3,3,0.01];
const angle:Limit=["Angle in degrees",0,360,1],toggle=(name:string):Limit=>[name,0,1,1];
export const trigGraphsLabs:Record<TrigGraphsModel,Activity>={
  tgSweep:{
    title:"Link a radius to a graph",fields:[which,angle,toggle("Draw projections")],
    guide:["Start at 0° on the positive horizontal axis. Predict the sign at the chosen angle.","Sweep the radius anticlockwise. Compare its vertical coordinate with sine and its horizontal coordinate with cosine.","Why is there a gap in the tangent graph at a vertical radius?"],
    result:([fn,x])=>trigNames[fn]+" "+x+"° · "+show(trigValue(fn,x))
  },
  tgCut:{
    title:"Count the intersections",fields:[which,level("Horizontal level"),toggle("Mark solutions")],
    guide:["Sketch a horizontal line across one complete turn. Predict the number of intersections.","Slide the level through 0, 1 and just above 1. Mark the solutions, including any at the endpoints.","How does a contact at a maximum differ from two crossings?"],
    result:([fn,y])=>solutions(fn,[y])
  },
  tgPeriod:{
    title:"Compare repeating sections",fields:[which,["Input multiplier",1,3,1],angle,toggle("Mark repeats")],
    guide:["Set the multiplier to 1 first. Find how far the graph moves before the entire pattern repeats.","Mark matching phases. Compare sine and tangent. For optional enrichment change the input multiplier.","Does repeating a single value guarantee that the whole curve has repeated?"],
    result:([fn,k,x])=>"Period "+period(fn,k)+"° · value at "+x+"° is "+show(trigValue(fn,k*x))
  },
  tgPair:{
    title:"Test two possible levels",fields:[which,level("First level"),level("Second level"),toggle("Mark solutions")],
    guide:["After factorising, consider each candidate value separately.","Move one level beyond the range of sine or cosine. Bring the two levels together.","When must duplicate solutions be removed?"],
    result:([fn,a,b])=>solutions(fn,[a,b])
  }
};
export const isTrigGraphsModel=(model:string):model is TrigGraphsModel=>Object.hasOwn(trigGraphsLabs,model);
