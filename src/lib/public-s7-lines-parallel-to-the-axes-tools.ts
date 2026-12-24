import type {Activity} from "./public-activities";

export function edges([a,b,c,d]:number[],square:boolean){
  const left=square?a-c:Math.min(a,b),right=square?a+c:Math.max(a,b);
  const low=square?b-c:Math.min(c,d),high=square?b+c:Math.max(c,d);
  return {left,right,low,high,x:(left+right)/2,y:(low+high)/2,area:(right-left)*(high-low)};
}
export type AxisParallelsModel="s7GridBox"|"s7SquareCentre";
export const axisParallelsLabs:Record<AxisParallelsModel,Activity>={
  s7GridBox:{title:"Four boundary lines",
    fields:[["First x",-6,6,1],["Second x",-6,6,1],["First y",-6,6,1],["Second y",-6,6,1],["Draw diagonals",0,1,1]],
    guide:["Pick two different x-values and two different y-values. Predict the four intersections.",
      "Change just one boundary. Compare the width, height and area. Draw the diagonals and read the centre.",
      "What happens when two parallel boundaries move onto each other? Which boundary can move without affecting the width?"],
    result:v=>{const r=edges(v,false);return r.area?"Width "+(r.right-r.left)+" · height "+(r.high-r.low)+" · area "+r.area:"No rectangle · two boundaries coincide";}},
  s7SquareCentre:{title:"From centre to sides",
    fields:[["Centre x",-3,3,1],["Centre y",-3,3,1],["Half side",1,3,1],["Show diagonals",0,1,1]],
    guide:["The cross marks the centre of a square with sides parallel to the axes. Predict each side equation using half the side length.",
      "Move the centre by one unit horizontally. Track which equations change. Draw the diagonals and check their meeting point.",
      "What stays fixed if the centre moves but the half side stays the same? How do the four equations change when you increase the half side?"],
    result:v=>{const r=edges(v,true);return "x = "+r.left+", x = "+r.right+" · y = "+r.low+", y = "+r.high;}}
};
export const isAxisParallelsModel=(m:string):m is AxisParallelsModel=>Object.hasOwn(axisParallelsLabs,m);
