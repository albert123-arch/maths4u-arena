import type {Activity} from "./public-activities";

export type GraphReview8Model="s8FiveEdges";
export function houseFrame([x,k]:number[]){
  const base=6*k,side=5*k,rise=4*k,perimeter=2*x+base+2*side;
  return {base,side,rise,perimeter};
}
export const graphReview8Labs:Record<GraphReview8Model,Activity>={
  s8FiveEdges:{
    title:"From a five-sided frame to a graph",
    fields:[["Wall length x (cm)",1,16,1],["Roof scale k",1,3,1],["Highlight variable edges",0,1,1],["View the graph",0,1,1]],
    guide:["Trace the two equal walls, the base and both sloping edges. Predict the perimeter before opening the graph.",
      "Hold the scale fixed. Increase the wall length by one and check the vertical step on the graph. Switch back to the frame.",
      "Now change only the roof scale. Which term changes in the perimeter rule? Why would a zero wall length change the kind of shape?"],
    result:v=>{const {base,side,perimeter}=houseFrame(v);return "Fixed length "+(base+2*side)+" cm · point ("+v[0]+", "+perimeter+")"}
  }
};
export const isGraphReview8Model=(m:string):m is GraphReview8Model=>Object.hasOwn(graphReview8Labs,m);
