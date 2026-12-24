import type {Activity} from "./public-activities";

import {placeMove} from "./public-s8-multiplying-and-dividing-by-tenths-and-hundredths-tools";

export function diamondValues(v:number[]){
  const corners=v.slice(0,4),sums=corners.map((x,i)=>x+corners[(i+1)%4]),total=corners.reduce((a,b)=>a+b,0);
  return {corners:corners.map(n=>placeMove(n,1)),means:sums.map(n=>placeMove(5*n,2)),
    total:placeMove(total,1),opposite:placeMove(5*total,2),centre:placeMove(25*total,3)};
}
export function recoverDiamond(v:number[]){
  const edges=v.slice(0,4),values=[v[4]];
  for(const n of edges)values.push(n*2-values.at(-1)!);
  return {means:edges.map(n=>placeMove(n,1)),corners:values.slice(0,4).map(n=>placeMove(n,1)),
    returned:placeMove(values[4],1),closed:values[4]===v[4],gap:placeMove(values[4]-v[4],1)};
}
export type DiamondDecimalsModel="s8Diamond"|"s8DiamondBack";
export const diamondDecimalsLabs:Record<DiamondDecimalsModel,Activity>={
  s8Diamond:{title:"Build the inner diamond",
    fields:[["A in tenths",-90,90,1],["B in tenths",-90,90,1],["C in tenths",-90,90,1],["D in tenths",-90,90,1],["Show edge values",0,1,1],["Show centre",0,1,1]],
    guide:["Read A, B, C and D clockwise from the top left. At the midpoint of each side, put the average of the two corner numbers.",
      "Reveal the four edge values. Add opposite pairs and compare their sums. The centre is the average of either opposite pair.",
      "Change one corner by a tenth and explain which two edges change. Can you alter the corners while keeping all four edges fixed?"],
    result:v=>{const t=diamondValues(v);return "Edges "+t.means.join(", ")+" · opposite sum "+t.opposite+" · centre "+t.centre;}},
  s8DiamondBack:{title:"Rebuild the outer square",
    fields:[["Top in tenths",-90,90,1],["Right in tenths",-90,90,1],["Bottom in tenths",-90,90,1],["Left in tenths",-90,90,1],["Trial A in tenths",-90,90,1],["Steps shown",0,4,1]],
    guide:["Start with the chosen A. The two corners of each side must add to twice its edge value.",
      "Work clockwise, doubling each mean and subtracting the known corner. The fourth step returns to A. Compare that result with your start.",
      "Try another starting number with the same four edges. If the last step misses A, compare the opposite edge sums before adjusting a clue."],
    result:v=>{const t=recoverDiamond(v);return "Corners "+t.corners.join(", ")+" · returns to "+t.returned+(t.closed?" · closes":" · mismatch");}}
};
export const isDiamondDecimalsModel=(m:string):m is DiamondDecimalsModel=>Object.hasOwn(diamondDecimalsLabs,m);
