import type {Activity} from "./public-activities";

import {value} from "./public-fractions-tools";
import type {Limit} from "./public-number-tools";
export type LineOrderingModel="s8SignedLine"|"s8StepCards"|"s8Between";
const pair:Limit[]=[["Top A",-150,150,1],["Bottom A",1,150,1],["Top B",-150,150,1],["Bottom B",1,150,1]];
export function betweenTicks([a,b,c,d,k]:number[]){
  const first=Math.floor(Math.min(a*d,c*b)*k/(b*d))+1,last=Math.ceil(Math.max(a*d,c*b)*k/(b*d))-1;
  return {first,last,count:Math.max(0,last-first+1)};
}
export const orders=[
  [[3,4],[7,10],[4,5]],
  [[-1,3],[-3,10],[-7,20]],
  [[5,8],[31,50],[2,3]],
  [[-3,5],[0,1],[-5,8]],
  [[7,6],[23,20],[6,5]],
  [[3,7],[11,25],[5,12]],
  [[-7,9],[-39,50],[-3,4]],
  [[7,12],[3,5],[5,8]],
  [[11,15],[3,4],[4,5]]
];
export function cardOrder(index:number){
  return orders[index-1].map(([n,d],i)=>({n,d,id:i+1})).sort((a,b)=>a.n*b.d-b.n*a.d);
}
export const lineOrderingLabs:Record<LineOrderingModel,Activity>={
  s8SignedLine:{
    title:"Magnify a signed interval",fields:[...pair,["Zoom",0,1,1]],
    guide:["Predict which marker will lie to the left of the other.",
      "Compare on the same line, then zoom to see a small gap. Make both numerators negative and check again.",
      "Can you prove the order with a shared denominator even if the markers appear to coincide?"],
    result:([a,b,c,d])=>value(a,b)+(a*d===b*c?" = ":a*d<b*c?" < ":" > ")+value(c,d)+" · gap "+value(Math.abs(a*d-b*c),b*d)
  },
  s8StepCards:{
    title:"Order three hidden cards",fields:[["Set",1,orders.length,1],["Cards uncovered",0,3,1],["Show positions",0,1,1]],
    guide:["Uncover one card at a time. Predict where the next card will fit.",
      "Compare the exact fractions before revealing the order. Decimals on question cards appear here as equivalent fractions.",
      "Find a common denominator or a benchmark that explains which number lies in the middle."],
    result:([n])=>{const sorted=cardOrder(n);return "Card order "+sorted.map(t=>t.id).join(", ")+" · "+sorted.map(t=>value(t.n,t.d)).join(" < ");}
  },
  s8Between:{
    title:"Find fractions in the gap",fields:[...pair,["Grid denominator",1,150,1]],
    guide:["Can you find a fraction strictly between A and B with this denominator?",
      "Increase the grid denominator. Keep all points inside the open interval, excluding both endpoints.",
      "A grid may show no solution. How could you make the unit smaller to find one?"],
    result:v=>{
      const {first,last,count}=betweenTicks(v);
      return count?count+" inside · first "+first+"/"+v[4]+" · last "+last+"/"+v[4]:"No grid point strictly inside";
    }
  }
};
export const isLineOrderingModel=(m:string):m is LineOrderingModel=>Object.hasOwn(lineOrderingLabs,m);
