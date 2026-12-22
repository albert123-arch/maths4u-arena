import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {exactLength} from "./public-pythagoras-tools";

export type SpaceModel="spaceDiagonal";
const size=(s:string):Limit=>[s,1,24,1];
export const diagonalSquares=(w:number,d:number,h:number)=>{
  const base=w*w+d*d;
  return {base,total:base+h*h};
};
export const spaceLabs:Record<SpaceModel,Activity>={
  spaceDiagonal:{
    title:"Through a cuboid",fields:[size("Width"),size("Depth"),size("Height"),["Turn",0,359,1],["Triangle",1,2,1]],
    guide:["First find the diagonal across the floor. Then use it as one leg of a second right triangle.","Turn the cuboid. Switch triangles and compare the flat sketch below with the view in space.","Why can you keep the squared floor diagonal without rounding a square root?"],
    result:([w,d,h])=>{
      const {base,total}=diagonalSquares(w,d,h);
      return "Floor diagonal "+exactLength(base)+" · space diagonal "+exactLength(total)+" · squared length "+total;
    }
  }
};
export const isSpaceModel=(m:string):m is SpaceModel=>Object.hasOwn(spaceLabs,m);
