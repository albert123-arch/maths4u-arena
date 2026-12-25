import type {Activity} from "./public-activities";
import {shiftPoint} from "./public-standard-tools";

export type DigitalStorage9Model="s9ByteScale"|"s9FileBudget"|"s9Transfer";
export const byteUnits9=["B","kB","MB","GB","TB"];
export function byteScale9([a,b,from,to]:number[]){
  const exponent=b+3*(from-to);
  return {original:shiftPoint(a,b),exponent,value:shiftPoint(a,exponent)};
}
export function fileBudget9([total,reserve,per,wanted]:number[]){
  const used=Math.round(total*reserve/100),free=total-used,unit=Math.round(per*100);
  const fit=Math.floor(free*100/unit),remaining=(free*100-fit*unit)/100;
  return {used,free,fit,remaining,spare:(free*100-wanted*unit)/100};
}
export function transfer9([mb,speed,bits,s]:number[]){
  const rate=speed/(bits?8:1),time=mb/rate;
  return {rate,time,done:Math.min(mb,rate*s),whole:Math.ceil(time)};
}
export const digitalStorage9Labs:Record<DigitalStorage9Model,Activity>={
  s9ByteScale:{
    title:"Move a file along the scale",
    fields:[["Coefficient",1,9.99,.01],["Power",-5,6,1],["Input unit",1,5,1],["Output unit",1,5,1],["Show value",0,1,1]],
    guide:["Use decimal labels. Each unit holds 1000 of the previous unit. The lower-case k means kilo and B means byte.",
      "Move the destination one step. Predict whether the number grows or shrinks. Compare the powers of ten.",
      "Try two different starting labels that describe the same file. A fractional byte can be a conversion result but cannot be stored as a whole byte."],
    result:v=>{const r=byteScale9(v);return r.original+" "+byteUnits9[v[2]-1]+" = "+r.value+" "+byteUnits9[v[3]-1]}
  },
  s9FileBudget:{
    title:"Plan the space before copying",
    fields:[["Total space (MB)",100,50000,100],["Reserved (%)",0,100,1],["Each file (MB)",.1,2000,.1],["Files to copy",0,2000,1],["Show limit",0,1,1]],
    guide:["The hatched area is already in use. Predict how many complete files fit in the space left.",
      "Change the number to copy. Compare the last count that fits with the first count that fails. Assume no extra space for file information.",
      "Double each file size. Must the number of files that fit be exactly half the original count? Test your rule."],
    result:v=>{const r=fileBudget9(v);return r.fit+" whole files · "+r.remaining+" MB left at the limit"}
  },
  s9Transfer:{
    title:"Track a transfer",
    fields:[["File size (MB)",1,5000,1],["Rate",1,200,1],["Rate in megabits",0,1,1],["Elapsed seconds",0,600,1],["Show time",0,1,1]],
    guide:["Compare a rate in MB per second with the same number in Mb per second. Eight bits make one byte.",
      "Assume a steady rate with no interruptions. Find the first whole second at which the transfer is complete.",
      "When the exact time is not a whole number, explain why rounding to the nearest second could be misleading."],
    result:v=>{const r=transfer9(v);return r.done+" MB transferred · first whole second "+r.whole}
  }
};
export const isDigitalStorage9Model=(m:string):m is DigitalStorage9Model=>Object.hasOwn(digitalStorage9Labs,m);
