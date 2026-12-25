import type {Activity} from "./public-activities";
import {add,reflect,shapeAt,showPoint,times} from "./public-simple-plane-transformations-tools";

export type Reflecting8Model="s8MirrorGap"|"s8GuessMirror"|"s8FourImages";
export function mirrorLine8(axis:number,k:number){
  return ["x = "+k,"y = "+k,"y = x","y = −x"][axis];
}
export function fold8([x,y,axis,k,shape]:number[]){
  const original=shapeAt(x,y,shape),image=original.map(p=>reflect(p,axis,axis<2?k:0));
  const feet=original.map((p,i)=>times(add(p,image[i]),.5));
  const fixed=original.filter(([a,b],i)=>image[i][0]===a&&image[i][1]===b).length;
  return {original,image,feet,fixed,name:mirrorLine8(axis,k)};
}
export function matchingLines8([x,y,u,v]:number[]){
  if(x===u&&y===v)return [];
  const lines:string[]=[];
  if(y===v)lines.push(mirrorLine8(0,(x+u)/2));
  if(x===u)lines.push(mirrorLine8(1,(y+v)/2));
  if(x===v&&y===u)lines.push(mirrorLine8(2,0));
  if(x===-v&&y===-u)lines.push(mirrorLine8(3,0));
  return lines;
}
const coord=(title:string):[string,number,number,number]=>[title,-12,12,.5];
const point=[coord("Point x"),coord("Point y")];
export const reflecting8Labs:Record<Reflecting8Model,Activity>={
  s8MirrorGap:{
    title:"Check a perpendicular crossing",
    fields:[...point,["Mirror",0,3,1],["Vertical or horizontal line value",-8,8,.5],["Shape",0,3,1],["Reveal image",0,1,1]],
    guide:["Choose a point or a shape. Predict the nearest point on the mirror. For either diagonal the mirror passes through the origin.",
      "Reveal the image. Trace the equal perpendicular steps on the two sides. Move A until it stays fixed.",
      "For a vertical line check the two horizontal coordinates. For a diagonal compare both coordinates. What rule describes each case?"],
    result:v=>{const g=fold8(v);return g.name+" · A′ "+showPoint(g.image[0])+" · fixed vertices "+g.fixed}
  },
  s8GuessMirror:{
    title:"Recover a possible mirror",
    fields:[...point,coord("Image x"),coord("Image y"),["Show the bisector",0,1,1]],
    guide:["Join the pair. Before showing a mirror, estimate the midpoint of the join and the perpendicular direction.",
      "Reveal the perpendicular bisector. Decide if it is horizontal, vertical or one of the two diagonals through the origin.",
      "Investigate a fixed point. Explain why it gives less information than a point that actually moves."],
    result:v=>v[0]===v[2]&&v[1]===v[3]?"Fixed point · any mirror through it":matchingLines8(v)[0]??"A different perpendicular bisector"
  },
  s8FourImages:{
    title:"Build a four-mirror pattern",
    fields:[...point,["Vertical mirror",-8,8,1],["Horizontal mirror",-8,8,1],["Active reflection",0,3,1],["Show all four",0,1,1]],
    guide:["Make each reflection from the original point. Set two axis-parallel lines and use the two diagonals through the origin.",
      "Predict the four positions. Reveal all and look for images that coincide.",
      "Try an original point on two of the lines. How many different positions can you see, including the original?"],
    result:([x,y,a,b])=>[0,1,2,3].map(i=>showPoint(reflect([x,y],i,[a,b,0,0][i]))).join(" · ")
  }
};
export const isReflecting8Model=(m:string):m is Reflecting8Model=>Object.hasOwn(reflecting8Labs,m);
