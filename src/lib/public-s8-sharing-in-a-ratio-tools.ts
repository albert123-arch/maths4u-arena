import type {Activity} from "./public-activities";

export type ShareRatios8Model="s8ShareBar"|"s8RatioWalk"|"s8FairSplit";
export function shareText8(n:number,d:number){
  if(n%d===0)return String(n/d);
  const gcd=(x:number,y:number):number=>y?gcd(y,x%y):x;
  const g=gcd(n,d);
  return n/g+"/"+d/g;
}
export function ratioPlan8(total:number,weights:number[]){
  const count=weights.reduce((sum,n)=>sum+n,0);
  return {count,one:shareText8(total,count),shares:weights.map(w=>shareText8(total*w,count)),whole:weights.every(w=>(total*w)%count===0)};
}
export function fairWeights8([,a,b,c,mode]:number[]){
  const list=[a,b,c];
  return mode===0?[1,1,1]:mode===1?list:list.map(n=>Math.max(...list)+1-n);
}
export function sides8([,a,b,c]:number[]){
  const sides=c?[a,b,c]:[a,b,a,b];
  return {sides,valid:!c||2*Math.max(a,b,c)<a+b+c};
}
const amount=():[string,number,number,number]=>["Amount to share",1,5000,1];
const part=(s:string):[string,number,number,number]=>[s,1,30,1];
export const shareRatios8Labs:Record<ShareRatios8Model,Activity>={
  s8ShareBar:{
    title:"One bar for the whole amount",
    fields:[amount(),part("A parts"),part("B parts"),["C parts (0 to omit)",0,30,1],["Mark equal parts",0,1,1]],
    guide:["Predict which share is largest. Add the numbers of parts and find the value of a single part.",
      "Show equal parts. Check that multiplying by each weight gives shares that add back to the original amount.",
      "Try doubling every weight. Can a fractional value for one part give whole-number shares?"],
    result:([total,a,b,c])=>{const r=ratioPlan8(total,c?[a,b,c]:[a,b]);return r.count+" parts · one part "+r.one+" · shares "+r.shares.join(", ")+(r.whole?" · whole shares":" · fractional shares")}
  },
  s8RatioWalk:{
    title:"Walk around a perimeter",
    fields:[["Perimeter (cm)",1,800,1],part("First side parts"),part("Second side parts"),["Third side (0 for rectangle)",0,30,1],["Trace edges",0,1,1]],
    guide:["Choose a triangle with a positive third term or a rectangle with zero in that control. Predict how many parts you pass on a complete circuit.",
      "Trace all the sides, counting opposite sides separately in the rectangle. Try changing the total perimeter.",
      "Explain why a triangle cannot be made when the longest side is at least as long as the other two together."],
    result:v=>{const {sides,valid}=sides8(v),r=ratioPlan8(v[0],sides);return valid?r.count+" parts · sides "+r.shares.join(", ")+" cm":"No triangle · check the longest side"}
  },
  s8FairSplit:{
    title:"Choose a sharing rule",
    fields:[amount(),part("A score"),part("B score"),part("C score"),["Rule (0 equal, 1 by score, 2 by shortfall)",0,2,1]],
    guide:["State the goal before sharing. Compare equal shares with sharing in proportion to each score.",
      "Try a needs-based rule. Set a target one above the largest score and use the amounts missing from that target as weights.",
      "Which rules favour the highest and lowest scores? Explain how a birthday or one extra hour of work could affect the allocation."],
    result:v=>{const w=fairWeights8(v);return "Weights "+w.join(" : ")+" · shares "+ratioPlan8(v[0],w).shares.join(", ")}
  }
};
export const isShareRatios8Model=(m:string):m is ShareRatios8Model=>Object.hasOwn(shareRatios8Labs,m);
