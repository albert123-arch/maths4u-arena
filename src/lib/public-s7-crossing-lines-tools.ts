import type {Activity} from "./public-activities";

export const thirdSector=([a,b]:number[])=>180-a-b;
export function railAngles([a,b]:number[]){
  return {left:[a,180-a],right:[b,180-b],apex:180-a-b};
}
export function tileRing([a,n,m]:number[]){
  const angles:number[]=[...Array(n).fill(a),...Array(m).fill(180-a)];
  const sum=n*a+m*(180-a);
  return {angles,sum,gap:360-sum};
}
export type CrossingLinesModel="s7ThreeLines"|"s7Rails"|"s7TileRing";
export const crossingLinesLabs:Record<CrossingLinesModel,Activity>={
  s7ThreeLines:{title:"Three lines at one point",
    fields:[["Sector A",1,178,1],["Sector B",1,178,1],["Mark opposite pairs",0,1,1]],
    guide:["Three straight lines through one point make six sectors. Predict the order of the angles on the second half turn.","Change A and keep B fixed. Make C as small as you can in whole degrees while all six angles remain positive.","How could you calculate the six angles from only two measurements?"],
    result:v=>thirdSector(v)>0?"C and F "+thirdSector(v)+"° · each half 180°":"A and B must total less than 180°"},
  s7Rails:{title:"Six crossings from two measurements",
    fields:[["Left base angle",45,80,1],["Right base angle",45,80,1],["Extend to meet",0,1,1],["Display pairs",0,1,1]],
    guide:["Three parallel rails meet two sloping lines. Measure one acute angle on each sloping line.","Use opposite pairs and corresponding angles to predict all 24 angles. Reveal the pairs and extend the sloping lines.","Which three angles form a triangle? Explain what happens when one measured angle increases by 5°."],
    result:v=>{const {left,right,apex}=railAngles(v);return "Left "+left.join("°, ")+"° · right "+right.join("°, ")+"° · top "+apex+"°";}},
  s7TileRing:{title:"Place rhombus tiles at a point",
    fields:[["Angle A",30,150,1],["Copies using A",0,12,1],["Copies using adjacent B",0,12,1]],
    guide:["A and B are neighbouring angles of the same rhombus. Choose how many of each corner will touch the centre.","Place one copy at a time. Count the gap or measure the overlap. Try two of each corner and vary A.","Can you explain an arrangement that fits for any rhombus using straight lines?"],
    result:v=>{const {sum,gap}=tileRing(v);return "Total "+sum+"° · "+(gap===0?"exact fit":gap>0?"gap "+gap+"°":"overlap "+(-gap)+"°");}}
};
export const isCrossingLinesModel=(m:string):m is CrossingLinesModel=>Object.hasOwn(crossingLinesLabs,m);
