import type {Activity} from "./public-activities";
import {signedRatio} from "./public-s8-gradient-and-intercept-tools";
import type {Point} from "./public-simple-plane-transformations-tools";

export function planeLine9(a:number,b:number,c:number){
  const text=(a?a===1?"x":a===-1?"−x":a+"x":"")+(b?(a?(b<0?" − ":" + "):b<0?"−":"")+(Math.abs(b)===1?"":Math.abs(b))+"y":"");
  const equation=(text||"0")+" = "+c;
  const first:Point=b?[0,c/b]:a?[c/a,0]:[0,0];
  const second:Point=[first[0]+b,first[1]-a];
  const report=b?"Gradient "+signedRatio(-a,b)+" · intercept "+signedRatio(c,b):a?"Vertical · x = "+signedRatio(c,a):c?"No points":"All points";
  const along=(t:number):Point=>[first[0]+t*b,first[1]-t*a];
  return {a,b,c,first,second,report,equation,along};
}
export function reflected9([a,b,c,axis]:number[]){
  const base=planeLine9(a,b,c);
  const other=planeLine9(axis===2?-a:a,axis===1?-b:b,c);
  return {base,other,report:(axis?"Image · ":"")+other.report};
}
export type LineRule9Model="s9ReadLine";
export const lineRule9Labs:Record<LineRule9Model,Activity>={
  s9ReadLine:{
    title:"Reveal a gradient and its reflection",
    fields:[["Coefficient of x",-20,20,1],["Coefficient of y",-20,20,1],["Right side",-80,80,1],["Original, mirror in x or mirror in y",0,2,1],["Draw step triangle",0,1,1],["Show values",0,1,1]],
    guide:["Use ax + by = c. The solid line is the original and the dashed line is a reflection when selected.",
      "Trace the triangle on the original. A horizontal change b and vertical change −a keep the total fixed. A vertical line has no finite gradient.",
      "Reflect in the horizontal or vertical axis. Compare the signed gradient and the point on the y-axis. Set both coefficients to zero and explain why the result no longer represents one line."],
    result:v=>reflected9(v).report
  }
};
export const isLineRule9Model=(m:string):m is LineRule9Model=>Object.hasOwn(lineRule9Labs,m);
