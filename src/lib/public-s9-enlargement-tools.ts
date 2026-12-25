import type {Activity} from "./public-activities";
import {enlarge,shapeAt,showPoint,type Point} from "./public-simple-plane-transformations-tools";
export function rays9([x,y,h,k,shape,factor]:number[]){
  const centre:Point=[h,k],start=shapeAt(x,y,shape);
  const image=start.map(p=>enlarge(p,centre,factor));
  return {centre,start,image,factor};
}
// The target coordinates are fixed so that guessing a centre cannot move the image.
export const targets9:{corner:Point;shape:number;image:Point[]}[]=[
  {corner:[2,2],shape:1,image:[[5,3],[13,3],[5,7]]},
  {corner:[-2,0],shape:2,image:[[-8,2],[1,2],[1,8],[-8,8]]},
  {corner:[1,-1],shape:1,image:[[1,-1],[13,-1],[1,5]]},
  {corner:[-2,-2],shape:2,image:[[-3,-3],[3,-3],[3,1],[-3,1]]},
  {corner:[-4,1],shape:1,image:[[-8,-1],[0,-1],[-8,3]]},
  {corner:[0,0],shape:2,image:[[0,0],[6,0],[6,6],[0,6]]}
];
export function recoverCentre9([i,h,k,factor]:number[]){
  const {corner,shape,image}=targets9[i-1],centre:Point=[h,k];
  const start=shapeAt(corner[0],corner[1],shape),trial=start.map(p=>enlarge(p,centre,factor));
  const hits=trial.filter(([x,y],j)=>x===image[j][0]&&y===image[j][1]).length;
  return {centre,start,image,factor,trial,hits};
}
export type EnlargeFrom9Model="s9EnlargeRays"|"s9TestCentre";
export const enlargeFrom9Labs:Record<EnlargeFrom9Model,Activity>={
  s9EnlargeRays:{
    title:"Step along the ray",
    fields:[["A horizontal",-6,6,1],["A vertical",-6,6,1],["Centre x",-6,6,1],["Centre y",-6,6,1],["Point, triangle, rectangle or arrow",0,3,1],["Scale factor",1,4,1],["Rays",0,1,1],["Show image",0,1,1]],
    guide:["Compare one horizontal and one vertical move from the centre to A. Repeat each signed move the number of times given by the factor.",
      "Turn on construction rays. Each small dot on the first ray repeats the same step. Compare positions from a centre at a vertex, inside and outside.",
      "Change the centre while keeping the factor fixed. Which properties of the image stay the same?"],
    result:v=>{const p=rays9(v);return "Factor "+p.factor+" · A′ "+showPoint(p.image[0])}
  },
  s9TestCentre:{
    title:"Recover the centre from two drawings",
    fields:[["Drawing",1,targets9.length,1],["Trial centre x",-6,6,1],["Trial centre y",-6,6,1],["Trial factor",1,4,1],["Extend joins",0,1,1],["Compare trial",0,1,1]],
    guide:["The solid outline is the original and the dashed outline is the proposed image. Coordinates follow the vertices in the same order.",
      "Extend the lines joining corresponding vertices. Use two distinct non-parallel lines. A stationary point has no join.",
      "Try a centre and a positive whole-number factor. Check every vertex using the dotted trial outline. One drawing is deliberately distorted."],
    result:v=>{const p=recoverCentre9(v);return p.hits+" of "+p.image.length+" vertices match"}
  }
};
export const isEnlargeFrom9Model=(m:string):m is EnlargeFrom9Model=>Object.hasOwn(enlargeFrom9Labs,m);
