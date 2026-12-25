import type {Activity} from "./public-activities";
import {prismMesh} from "./public-s8-using-expressions-and-formulae-tools";
import type {Mesh,Point3} from "./public-solid-view";

export type TriangularVolume8Model="s8PrismSlice"|"s8RoofBlock"|"s8PrismDesign";
export function prismSection8([b,h,l]:number[],wall=0){
  const end=b*h/2,roof=end*l,block=wall*b*l;
  return {end,roof,block,total:roof+block};
}
export function slidingPrism8(b:number,h:number,l:number,offset:number):Mesh{
  const prism=prismMesh(b,h,l);
  const shift=b*offset/100;
  for(const [i,p] of prism.points.entries())p[0]+=shift*((i%3===2?1:0)-1/3);
  return prism;
}
export function roofBlock8(b:number,h:number,l:number,w:number):Mesh{
  const points:Point3[]=[];
  for(const z of [l/2,-l/2]){
    points.push([-b/2,-w/2,z],[b/2,-w/2,z],[b/2,w/2,z],[0,w/2+h,z],[-b/2,w/2,z]);
  }
  return {points,faces:[[0,1,2,3,4],[5,6,7,8,9],...points.slice(0,5).map((_,i)=>{
    const j=(i+1)%5;
    return [i,j,j+5,i+5];
  })]};
}
const dimensions:Activity["fields"]=[["End base",.5,40,.5],["Triangle height",.5,40,.5],["Prism length",.5,60,.5],["Turn (°)",0,359,1]];
const tidy=(x:number)=>Number(x.toFixed(6));
export const triangularVolume8Labs:Record<TriangularVolume8Model,Activity>={
  s8PrismSlice:{
    title:"Cut a prism parallel to an end",
    fields:[...dimensions,["Apex position across base (%)",0,100,10],["Slice position along length (%)",0,100,5],["Keep view level while turning",0,1,1]],
    guide:["Turn the prism to see the copper cross-section. The dotted line in the end is its perpendicular height.",
      "Move the slice along the prism. Move the apex sideways without changing the end base or height. Compare a right triangle with an isosceles one.",
      "Explain why the volume before the slice can change while the volume of the whole prism stays constant."],
    result:v=>{const p=prismSection8(v);return "End area "+p.end+" · to slice "+tidy(p.roof*v[5]/100)+" · whole volume "+p.roof}
  },
  s8RoofBlock:{
    title:"Split a solid below the roof",
    fields:[...dimensions,["Wall height",.5,30,.5],["Show cut",0,1,1],["Keep view level while turning",0,1,1]],
    guide:["Find a rectangular block below a triangular prism. The roof height is measured above the walls.",
      "Turn the solid and mark the horizontal cut. Check which dimensions both parts share. Try increasing the wall height alone.",
      "Compare multiplying the whole end area by the length with adding the separate volumes."],
    result:v=>{const p=prismSection8(v,v[4]);return "Block "+p.block+" · roof "+p.roof+" · total "+p.total}
  },
  s8PrismDesign:{
    title:"Design to a target volume",
    fields:[...dimensions,["Required volume",1,5000,1],["Mark target length",0,1,1],["Keep view level while turning",0,1,1]],
    guide:["Estimate the length needed for the target volume. Start with the triangular end.",
      "Mark the target length and turn the model for a side view. Change the end dimensions until the current and required lengths agree.",
      "Explain why doubling just one end measurement halves the required length. Slider steps may bracket the exact length."],
    result:v=>{const p=prismSection8(v);return "Volume "+p.roof+" · required length ≈ "+tidy(v[4]/p.end)+" · difference "+tidy(p.roof-v[4])}
  }
};
export const isTriangularVolume8Model=(m:string):m is TriangularVolume8Model=>Object.hasOwn(triangularVolume8Labs,m);
