import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {surveys,tidy} from "./public-histograms-tools";

export type CumulativeModel="cfPlot"|"cfBetween"|"cfRank"|"cfSpread"|"cfCompare";
const route=(code:string,counts:number[])=>({name:"Route "+code+" (min)",edges:[0,10,20,30,40,50],counts});
export const samples=[
  route("A",[10,20,40,20,10]),route("B",[5,15,25,35,20]),route("C",[4,16,40,16,4]),
  {name:"Plant height (cm)",edges:[20,25,30,35,40],counts:[12,20,16,12]},
  surveys[4],surveys[0],{name:"Battery life (h)",edges:[0,2,4,6,8,10],counts:[8,24,0,32,16]},
  route("D",[12,24,48,24,12])
];
function interpolate(u:number[],v:number[],at:number){
  const i=u.findIndex(n=>n>=at);
  if(i<0)return v.at(-1)!;
  if(!i)return v[0];
  return v[i-1]+(at-u[i-1])*(v[i]-v[i-1])/(u[i]-u[i-1]);
}
export function distribution(id:number){
  const {name,edges,counts}=samples[id-1],cum=[0];
  for(const n of counts)cum.push(cum.at(-1)!+n);
  const n=cum.at(-1)!,low=edges[0],high=edges.at(-1)!;
  const below=(x:number)=>interpolate(edges,cum,x);
  const value=(p:number)=>interpolate(cum,edges,n*p/100);
  const position=(p:number)=>low+(high-low)*p/100;
  const [q1,median,q3]=[25,50,75].map(value);
  return {name,edges,counts,cum,n,low,high,below,value,position,q1,median,q3,iqr:q3-q1};
}
export function curveInterval([id,a,b]:number[]){
  const d=distribution(id),lo=d.position(Math.min(a,b)),hi=d.position(Math.max(a,b));
  const f=d.below(lo),g=d.below(hi);
  return {lo,hi,f,g,count:g-f};
}
export function compareRoutes([which,p]:number[]){
  const a=distribution(1),b=distribution([2,3,8][which-1]);
  return {a,b,first:a.value(p),second:b.value(p)};
}

const sample:Limit=["Sample",1,samples.length,1],pct:Limit=["Percentile",0,100,0.5],table:Limit=["Show totals",0,1,1];
export const cumulativeLabs:Record<CumulativeModel,Activity>={
  cfPlot:{
    title:"Plot a running total",fields:[sample,["Class number",1,4,1],["Trial total",0,120,1],table],
    guide:["Each class includes the lower boundary and excludes the upper one. Start at zero on the first boundary and plot a running total at each upper limit.",
      "Tap or drag to choose the missing height. Use the trial slider for fine control. Reveal the totals to compare your point with the target.",
      "A cumulative graph can be level across an empty class. Why can it never fall?"],
    result:([id,i,h])=>{
      const {edges,cum,n}=distribution(id);
      return "Upper limit "+edges[i]+" · trial "+h+" · "+(h===cum[i]?"match":h<cum[i-1]||h>(cum[i+1]??n)?"impossible total":"check the class count");
    }
  },
  cfBetween:{
    title:"Read two thresholds",fields:[sample,["First marker (%)",0,100,0.25],["Second marker (%)",0,100,0.25],table],
    guide:["Marker percentages refer to the horizontal span. Read each actual threshold below the graph. The corresponding heights count values strictly below it.",
      "Drag the markers with the sliders. Subtract the lower reading from the upper one. Straight joins assume an even spread inside each class.",
      "When does this subtraction recover an exact frequency?"],
    result:v=>{const {f,g,count}=curveInterval(v);return "Readings "+tidy(f)+" and "+tidy(g)+" · difference "+tidy(count);}
  },
  cfRank:{
    title:"Trace a percentile",fields:[sample,pct,table],
    guide:["Take the required percentage of the total. Move across from this count to the polygon, then down to the horizontal axis.",
      "Tap a height or change the percentile. Compare 25%, 50% and 75%. At a flat section use its left end for the first crossing.",
      "How does using a straight segment affect the accuracy of an estimate?"],
    result:([id,p])=>{const d=distribution(id);return "Level "+tidy(d.n*p/100)+" · value "+tidy(d.value(p));}
  },
  cfSpread:{
    title:"Bracket the middle half",fields:[sample,["Show median",0,1,1],["Show quartiles",0,1,1],table],
    guide:["The middle half lies between the first and third quartiles. The horizontal distance between them measures spread.",
      "Reveal each guide. Read both values before taking their difference. Compare samples 1 and 3.",
      "Could two samples have matching medians but different interquartile ranges?"],
    result:([id])=>{const {q1,median,q3,iqr}=distribution(id);return "Quartiles "+[q1,median,q3].map(tidy).join(", ")+" · IQR "+tidy(iqr);}
  },
  cfCompare:{
    title:"Compare journey times",fields:[["Compare with B, C or D",1,3,1],pct,["Use percentages",0,1,1]],
    guide:["Route A is solid. The broken line shows B, C or D. All four use the same time intervals. Sample sizes can differ.",
      "Read the same percentile on each line. Switch from counts to percentages so that both guides start at the same height.",
      "Which pair of curves coincide on a percentage scale? What does that tell you about the raw counts?"],
    result:v=>{const {first,second}=compareRoutes(v);return "Route A "+tidy(first)+" · comparison "+tidy(second)+" min";}
  }
};
export const isCumulativeModel=(m:string):m is CumulativeModel=>Object.hasOwn(cumulativeLabs,m);
