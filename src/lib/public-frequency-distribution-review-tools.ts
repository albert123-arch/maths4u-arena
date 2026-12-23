import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {tidy} from "./public-histograms-tools";

export type DistributionsReviewModel="fdLink"|"fdCut"|"fdSector";
const records=[
  {name:"Museum entry",edges:[0,4,10,18,30],counts:[8,24,16,12]},
  {name:"Coat collection",edges:[0,6,10,20,30],counts:[18,24,20,10]},
  {name:"Lunch counter",edges:[0,5,15,20,30],counts:[10,30,20,30]}
];
export function waits(id:number){
  const {name,edges,counts}=records[id-1],total=counts.reduce((s,f)=>s+f,0);
  let n=0;
  const rows=counts.map((f,i)=>{
    const a=edges[i],b=edges[i+1],width=b-a,start=n;
    n+=f;
    return {a,b,width,start,end:n,f,d:f/width,mid:(a+b)/2,angle:360*f/total};
  });
  const below=(t:number)=>rows.reduce((s,r)=>s+r.d*Math.min(r.width,Math.max(0,t-r.a)),0);
  return {rows,name,total,edges,below};
}
export function deadline([id,p,q]:number[]){
  const {below}=waits(id),a=Math.min(p,q),b=Math.max(p,q);
  return {a,b,lo:below(a),hi:below(b),count:below(b)-below(a)};
}
const set:Limit=["Queue",1,3,1],group:Limit=["Class number",1,4,1];
export const distributionsReviewLabs:Record<DistributionsReviewModel,Activity>={
  fdLink:{
    title:"From area to rise",fields:[set,group,["Show counts",0,1,1]],
    guide:["Each queue records waiting times in minutes. The upper graph shows densities and the lower graph shows running totals for the same waits.",
      "Pick a class. Multiply its width by its density. Find the increase over the same horizontal interval on the lower graph. Reveal the counts to compare.",
      "Why does a high bar correspond to a steep segment?"],
    result:([id,i])=>{const r=waits(id).rows[i-1];return "Density "+r.d+" · area "+r.f+" · rise "+(r.end-r.start);}
  },
  fdCut:{
    title:"Slide two time limits",fields:[set,["First time",0,30,0.25],["Second time",0,30,0.25],["Show readings",0,1,1]],
    guide:["Read the shaded minutes on both graphs. The top area and the rise between the bottom guides represent the same count.",
      "Tap either end of the window or drag a time slider. Straight joins assume waiting times are evenly spread within each class.",
      "What happens to the estimate if both markers stop at class boundaries?"],
    result:v=>{const {lo,hi,count}=deadline(v);return "Readings "+tidy(lo)+" and "+tidy(hi)+" · count "+tidy(count);}
  },
  fdSector:{
    title:"Make a sector from a frequency",fields:[set,group,["Trial angle",0,360,1],["Overlay target",0,1,1]],
    guide:["The full circle represents everyone in one queue. The selected class takes the same fraction of 360° as its fraction of the people.",
      "Change the trial angle until it represents the class count. Overlay the target and compare the arcs.",
      "If the class width doubles but the count stays the same, does the angle change?"],
    result:([id,i,angle])=>{const {rows,total}=waits(id),r=rows[i-1];return "Trial count "+tidy(total*angle/360)+" · target "+r.f+(angle===r.angle?" · match":" · adjust angle");}
  }
};
export const isDistributionsReviewModel=(m:string):m is DistributionsReviewModel=>Object.hasOwn(distributionsReviewLabs,m);
