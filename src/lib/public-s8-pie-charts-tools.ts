import type {Activity} from "./public-activities";
import {shares,roundShare} from "./public-s7-pie-charts-and-waffle-diagrams-tools";

export type PieCharts8Model="s8ComparePies"|"s8UndoSector";
export function comparePies8(v:number[]){
  const [left,right]=[0,3].map(i=>shares([...v.slice(i,i+3),v[6]]));
  const counts=[left.counts[v[6]],right.counts[v[6]]];
  const side=(a:number,b:number)=>a===b?"equal":a>b?"left":"right";
  return {left,right,counts,largerShare:side(counts[0]*right.total,counts[1]*left.total),largerCount:side(counts[0],counts[1])};
}
export function undoSector8([known,angle,other]:number[]){
  return {total:360*known/angle,count:other*known/angle,rest:(360-angle)*known/angle,valid:360*known%angle===0&&other*known%angle===0};
}
export const pieCharts8Labs:Record<PieCharts8Model,Activity>={
  s8ComparePies:{
    title:"Compare two surveys",
    fields:[["Left A",1,120,1],["Left B",0,120,1],["Left C",0,120,1],["Right A",1,120,1],["Right B",0,120,1],["Right C",0,120,1],["Category · A, B or C",0,2,1],["Show angle table",0,1,1]],
    guide:["Each circle is a separate whole. Compare the marked sectors, then compare the totals. The two drawn circles have equal radius.",
      "Select another category. Change one survey until it has a larger count but a smaller share than the other.",
      "Explain what happens to the angles if every count in one survey doubles. Compare fractions before rounding the displayed percentages."],
    result:v=>{const p=comparePies8(v);return "Larger share · "+p.largerShare+" · larger count · "+p.largerCount}
  },
  s8UndoSector:{
    title:"Scale a known sector to the whole",
    fields:[["Count in known sector",1,240,1],["Known angle (°)",1,360,1],["Angle to test (°)",0,360,1],["Show proportional scale",0,1,1]],
    guide:["The two charts use the same total. Set the first sector to the known angle and count. Predict how many fit a full turn.",
      "Change the test angle on a separate copy of the circle. Set it to half a turn, then a full turn. The two marked sectors do not have to fit alongside one another.",
      "Explain why exact angles and counts of people sometimes conflict. An exact count must be a whole number, even if the displayed decimal rounds to one."],
    result:v=>{const p=undoSector8(v);return "Whole "+roundShare(p.total)+" · test "+roundShare(p.count)+" · "+(p.valid?"whole counts":"check fractions")}
  }
};
export const isPieCharts8Model=(m:string):m is PieCharts8Model=>Object.hasOwn(pieCharts8Labs,m);
