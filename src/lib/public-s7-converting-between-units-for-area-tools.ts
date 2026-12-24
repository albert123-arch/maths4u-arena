import type {Activity} from "./public-activities";

export function scaleSquare([pair,level]:number[]){
  const [large,small]=[["cm","mm"],["m","cm"],["m","mm"],["100 m","m"]][pair];
  const side=[10,100,1000,100][pair],factor=side*side;
  return {large,small,side,factor,marked:[1,side,factor][level]};
}

export function tiledCorner([width,height,w,h,side]:number[]){
  const cutWidth=Math.min(width-1,w),cutHeight=Math.min(height-1,h);
  const removed=cutWidth*cutHeight,tiles=width*height-removed;
  return {cutWidth,cutHeight,removed,tiles,cm2:tiles*side*side};
}

export type AreaUnitsModel="s7InsideUnit"|"s7CornerFloor";
export const areaUnitsLabs:Record<AreaUnitsModel,Activity>={
  s7InsideUnit:{
    title:"One square, one row, every row",
    fields:[["cm to mm, m to cm, m to mm or ha to m²",0,3,1],["One, row or all",0,2,1]],
    guide:["Start with one tiny square. How many copies make the bottom row? The detail window always shows ten by ten small squares.",
      "Complete one row and count the number of rows needed. Predict the total before filling the square.",
      "Change the units. Use the two directions to explain why the area multiplier is the square of the length multiplier."],
    result:v=>{const r=scaleSquare(v);return r.side+" × "+r.side+" = "+r.factor+" "+r.small+"²";}
  },
  s7CornerFloor:{
    title:"Tile a room with a corner missing",
    fields:[["Tiles across",2,18,1],["Tiles up",2,15,1],["Corner columns",0,12,1],["Corner rows",0,12,1],["Tile edge (cm)",5,100,5],["Show rectangle split",0,1,1]],
    guide:["Read the room in whole tiles. The cut at the top right always leaves at least one row and one column.",
      "Find the number of tiles by subtracting the missing corner. Change the tile edge and predict what happens to the area.",
      "Split the floor into strips and add their areas. Does this agree with your first calculation?"],
    result:v=>{const r=tiledCorner(v);return r.tiles+" tiles · "+r.cm2+" cm² · "+r.cm2/10000+" m²";}
  }
};
export const isAreaUnitsModel=(m:string):m is AreaUnitsModel=>Object.hasOwn(areaUnitsLabs,m);
