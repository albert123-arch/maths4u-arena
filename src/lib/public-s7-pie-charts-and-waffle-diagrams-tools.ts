import type {Activity} from "./public-activities";

export const roundShare=(v:number)=>Number(v.toFixed(2));
export function shares([a,b,c,focus]:number[]){
  const total=a+b+c,counts=[a,b,c],angles=counts.map(n=>360*n/total);
  const start=[0,angles[0],angles[0]+angles[1]];
  const columns=Math.min(10,total),rows=Math.ceil(total/columns);
  return {counts,total,angles,start,rows,columns,sector:angles[focus],percent:counts[focus]*100/total};
}
export function sectorPath(from:number,angle:number){
  const position=(v:number)=>[180+99*Math.sin(v*Math.PI/180),115-99*Math.cos(v*Math.PI/180)].join(" ");
  if(angle===360)return "M180 16a99 99 0 1 1 0 198a99 99 0 1 1 0 -198Z";
  return angle?"M180 115L"+position(from)+"A99 99 0 "+Number(angle>180)+" 1 "+position(from+angle)+"Z":"";
}
export type WafflePieModel="s7WafflePie";
export const wafflePieLabs:Record<WafflePieModel,Activity>={
  s7WafflePie:{title:"One survey, two pictures",
    fields:[["A count",1,100,1],["B count",0,100,1],["C count",0,100,1],["Focus · A, B or C",0,2,1],["Waffle view",0,1,1],["Show angle table",0,1,1]],
    guide:["Each waffle cell is one response. Count complete rows, then any extra cells. The last row may be shorter.",
      "Change to the circle. The selected group has a heavy outline. Predict its angle using the same fraction of a full turn.",
      "Show the table to check. Try doubling all three counts. What happens to each angle? Rounded entries are shown to at most two decimal places."],
    result:v=>{const r=shares(v);return "ABC"[v[3]]+" · "+r.counts[v[3]]+" of "+r.total+" · "+roundShare(r.percent)+"% · "+roundShare(r.sector)+"°";}
  }
};
export const isWafflePieModel=(m:string):m is WafflePieModel=>Object.hasOwn(wafflePieLabs,m);
