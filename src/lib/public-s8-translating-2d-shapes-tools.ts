import type {Activity} from "./public-activities";
import {add,subtract,showPoint,shapeAt,turn,type Point} from "./public-simple-plane-transformations-tools";

export type TranslateShapes8Model="s8VectorTrace"|"s8ImageTest";
export function vectorTrace8([x,y,a,b,shape,percent]:number[]){
  const start=shapeAt(x,y,shape),offset:Point=[a*percent/100,b*percent/100];
  const end=start.map(p=>add(p,[a,b])),position=start.map(p=>add(p,offset));
  return {start,end,position,offset};
}
export function imageTest8([x,y,a,b,mode]:number[]){
  const start=shapeAt(x,y,1),target:Point=[x+a,y+b];
  const end=start.map(p=>{
    const [u,v]=subtract(p,start[0]);
    const rel:Point=mode===1?turn([u,v],[0,0],1):mode===2?[-u,v]:mode===3?[2*u,v]:mode===4?[u+v/2,v]:[u,v];
    return add(target,rel);
  });
  const moves=end.map((p,i)=>subtract(p,start[i]));
  const same=moves.every(([h,k])=>h===a&&k===b);
  return {start,end,moves,same,congruent:mode<=2};
}
const component=(label:string):[string,number,number,number]=>[label,-12,12,1];
const fields=["Start x","Start y","Across","Up"].map(component);
export const translateShapes8Labs:Record<TranslateShapes8Model,Activity>={
  s8VectorTrace:{
    title:"Carry a column vector to each corner",
    fields:[...fields,["Shape",0,3,1],["Percentage of move",0,100,5],["Trace every vertex",0,1,1]],
    guide:["Read the top component as horizontal movement and the lower one as vertical movement. Predict the final position of A.",
      "Move the object part of the way. Trace every corner, then complete the move. Compare the direction and length of the traces.",
      "Repeat with a new starting point. Which coordinates change and which vector stays fixed?"],
    result:v=>{const {end}=vectorTrace8(v);return "Full move · A′ "+showPoint(end[0])+" · undo "+showPoint([-v[2],-v[3]])}
  },
  s8ImageTest:{
    title:"Test the proposed translation",
    fields:[...fields,["Candidate",0,4,1],["Corresponding corner",1,3,1]],
    guide:["Check whether all three sides have been preserved. Look for changes in size and orientation.",
      "Compare A to A′, B to B′ and C to C′. Change the candidate while keeping the proposed displacement of A fixed.",
      "Distinguish an image with the same size and shape from one made by a single translation. Which evidence settles each question?"],
    result:v=>{const g=imageTest8(v);return "Move "+showPoint(g.moves[v[5]-1])+" · "+(g.same?"translation":g.congruent?"congruent, different moves":"not congruent")}
  }
};
export const isTranslateShapes8Model=(m:string):m is TranslateShapes8Model=>Object.hasOwn(translateShapes8Labs,m);
