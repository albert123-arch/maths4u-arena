import type {Activity} from "./public-activities";
import {add,shapeAt,showPoint,type Point} from "./public-simple-plane-transformations-tools";

export function slideChain([x,y,a,b,c,d,stage,shape]:number[]){
  const first:Point=[a,b],second:Point=[c,d],net=add(first,second);
  const start=shapeAt(x,y,shape),middle=start.map(p=>add(p,first)),end=middle.map(p=>add(p,second));
  return {start,middle,end,net,shown:stage===1?middle:end};
}
export function repairedSlide([x,y,a,b,i,error]:number[]){
  const original=shapeAt(x,y,1);
  const correct=original.map(p=>add(p,[a,b]));
  const trial=correct.map((p,j)=>add(p,j+1===i?[error,0]:[0,0]));
  return {original,correct,trial};
}
export type SlideShapesModel="s7SlideChain"|"s7RepairSlide";
export const slideShapesLabs:Record<SlideShapesModel,Activity>={
  s7SlideChain:{title:"Make two slides into one",
    fields:[["Start x",-12,12,1],["Start y",-12,12,1],["First across",-12,12,1],["First up",-12,12,1],["Second across",-12,12,1],["Second up",-12,12,1],["First, both or direct",1,3,1],["Point, triangle or rectangle",0,2,1]],
    guide:["Calculate the position of A without a grid. Positive steps mean right or up. Negative steps mean left or down.",
      "Show both slides and check the corresponding corners. Switch to a single slide and compare the final positions.",
      "Change the second slide to undo the first. What must happen to each pair of steps? Does the rule depend on the shape?"],
    result:v=>{const g=slideChain(v);return "First A "+showPoint(g.middle[0])+" · final A "+showPoint(g.end[0])+" · across "+g.net[0]+" · up "+g.net[1];}
  },
  s7RepairSlide:{title:"Find the misplaced corner",
    fields:[["Start x",-10,10,1],["Start y",-10,10,1],["Across",-12,12,1],["Up",-12,12,1],["Test vertex A, B or C",1,3,1],["Horizontal error",-3,3,1]],
    guide:["A right triangle should move by the same horizontal and vertical steps at every corner. Inspect the proposed image.",
      "Identify a pair with the wrong difference. Predict where it belongs before restoring the corner.",
      "Try a different error. Explain why a single point in the right place is insufficient to prove a translation."],
    result:v=>{const g=repairedSlide(v);return v[5]?"Repair "+"ABC"[v[4]-1]+" to "+showPoint(g.correct[v[4]-1]):"All three corners match.";}
  }
};
export const isSlideShapesModel=(m:string):m is SlideShapesModel=>Object.hasOwn(slideShapesLabs,m);
