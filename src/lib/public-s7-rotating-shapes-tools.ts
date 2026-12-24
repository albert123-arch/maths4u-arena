import type {Activity} from "./public-activities";
import {turn,showPoint,type Point} from "./public-simple-plane-transformations-tools";

export function rotatedTiles([w,h,u,v,k]:number[]){
  const centre:Point=[u,v],object:Point[]=[[0,0],[w,0],[w,h],[0,h]],image=object.map(p=>turn(p,centre,k));
  const xs=image.map(p=>p[0]),ys=image.map(p=>p[1]);
  const left=Math.max(0,Math.min(...xs)),right=Math.min(w,Math.max(...xs));
  const bottom=Math.max(0,Math.min(...ys)),top=Math.min(h,Math.max(...ys));
  const dx=Math.max(0,right-left),dy=Math.max(0,top-bottom);
  return {object,image,centre,left,bottom,dx,dy,shared:dx*dy,covered:2*w*h-dx*dy};
}
export function turnedOutline([x,y,shape,step,clockwise]:number[]){
  const points:Point[]=shape?[[x,y],[x+4,y],[x+4,y+2],[x+2,y+4],[x,y+2]]:[[x,y],[x+3,y],[x,y+2]];
  const frames=Array.from({length:step+1},(_,i)=>points.map(p=>turn(p,[0,0],clockwise?-i:i)));
  return {frames,current:frames[step]};
}
export type TurnShapesModel="s7TurningTiles"|"s7TurningRoof";
export const turnShapesLabs:Record<TurnShapesModel,Activity>={
  s7TurningTiles:{title:"Shared unit squares",
    fields:[["Width",1,8,1],["Height",1,8,1],["Centre x",-3,8,1],["Centre y",-3,8,1],["Anticlockwise quarter turns",0,3,1],["Mark common squares",0,1,1]],
    guide:["The solid rectangle starts at (0, 0). Each small square has area one. The cross is the centre of rotation. The dashed outline shows the image.",
      "Predict the shared region. Mark the common squares and check the width and height of the overlap. Try a different centre.",
      "Why is the area covered by the two rectangles sometimes less than twice the original area? What if the rectangles share only an edge?"],
    result:v=>{const g=rotatedTiles(v);return "Shared "+g.shared+" · covered "+g.covered+" square units";}
  },
  s7TurningRoof:{title:"Follow the same corner",
    fields:[["Corner A x",-5,5,1],["Corner A y",-5,5,1],["Triangle or house",0,1,1],["Quarter turns",0,4,1],["Clockwise",0,1,1],["Keep previous outlines",0,1,1]],
    guide:["Begin with the circle at corner A. Each step turns the entire outline through 90 degrees about the origin.",
      "Predict the position of A and one other vertex after each turn. Retain old outlines to test your prediction. Compare the sides of the shapes.",
      "Explain why four steps return to the start and why a half turn gives the same result in either direction."],
    result:v=>{const {current:p}=turnedOutline(v);return "A "+showPoint(p[0])+" · B "+showPoint(p[1])+" · "+(v[2]?"roof ":"C ")+showPoint(p[v[2]?3:2]);}
  }
};
export const isTurnShapesModel=(m:string):m is TurnShapesModel=>Object.hasOwn(turnShapesLabs,m);
