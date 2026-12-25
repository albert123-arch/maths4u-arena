import type {Activity} from "./public-activities";
import {planeLine9} from "./public-s9-deducing-equations-from-graphs-tools";
export function reduceRows9(v:number[]){
  const [a,b,c,d,e,f,p,q,subtract]=v;
  const top=[a*p,b*p,c*p],bottom=[d*q,e*q,f*q];
  const total=top.map((x,i)=>x+(subtract?-1:1)*bottom[i]);
  const [u,w,h]=total;
  const feedback=u&&w?"Both remain":u?"Eliminated y":w?"Eliminated x":h?"Contradiction":"Identity";
  const report=feedback+" · "+planeLine9(u,w,h).equation;
  return {top,bottom,total,report};
}
export type RowOps9Model="s9RowOps";
export const rowOps9Labs:Record<RowOps9Model,Activity>={
  s9RowOps:{
    title:"Combine whole equations",
    fields:[["First x",-12,12,1],["First y",-12,12,1],["First total",-99,99,1],
      ["Second x",-12,12,1],["Second y",-12,12,1],["Second total",-99,99,1],["First multiplier",1,12,1],["Second multiplier",1,12,1],["Add or subtract",0,1,1],["Reveal row",0,1,1]],
    guide:["The columns show the coefficients of x and y and the total. Start with both multipliers at 1.",
      "Choose addition or subtraction. Predict the bottom row, then reveal it. Aim for a single zero in the two variable columns.",
      "If needed, scale an entire row before combining. Solve the remaining equation and check both original rows."],
    result:v=>reduceRows9(v).report
  }
};
export const isRowOps9Model=(m:string):m is RowOps9Model=>Object.hasOwn(rowOps9Labs,m);
