import type {Activity} from "./public-activities";
import {exactLength} from "./public-pythagoras-tools";

export type ShorterSide9Model="s9TileDesign"|"s9RatioTile";
export function tileDesign9([c,a,b]:number[]){
  const left=c*c-a*a,right=c*c-b*b;
  return {left,right,valid:left>0&&right>0};
}
export function tileRatio9([x,y,c]:number[]){
  const scale=c/Math.hypot(x,y);
  return {width:x*scale,height:y*scale};
}
export const shorterSide9Labs:Record<ShorterSide9Model,Activity>={
  s9TileDesign:{
    title:"Which tile has more area?",
    fields:[["Shared diagonal",2,60,1],["Width A",1,60,1],["Width B",1,60,1],["Show diagonals",0,1,1],["Compare areas",0,1,1]],
    guide:["Choose two widths for tiles with equal diagonals. Both widths must be shorter than the diagonal.",
      "Reveal each diagonal. Subtract the square of each width from the same square to obtain the two missing heights squared.",
      "Predict which tile has the larger area, then compare. What happens when a width gets very close to the diagonal?"],
    result:v=>{const {valid,left,right}=tileDesign9(v);return valid?"Heights A "+exactLength(left)+" · B "+exactLength(right):"Each width must be smaller than the diagonal."}
  },
  s9RatioTile:{
    title:"Scale a rectangle to a diagonal",
    fields:[["Width parts",1,15,1],["Height parts",1,15,1],["Diagonal",1,65,1],["Show lengths",0,1,1]],
    guide:["A ratio gives the shape of a rectangle. Work out the squared diagonal in parts before finding its length in parts.",
      "Keep the ratio fixed. Double the diagonal, then reveal the lengths to check your predictions.",
      "Explain why multiplying both ratio numbers by the same amount leaves the final rectangle unchanged."],
    result:v=>{const {width,height}=tileRatio9(v);return "Width "+width.toFixed(2)+" · height "+height.toFixed(2)+" (2 d.p.)"}
  }
};
export const isShorterSide9Model=(m:string):m is ShorterSide9Model=>Object.hasOwn(shorterSide9Labs,m);
