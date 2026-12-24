import type {Activity} from "./public-activities";
import {enlarge,showPoint,type Point} from "./public-simple-plane-transformations-tools";

export function fromCentre([x,y,u,v,k,style]:number[]){
  const centre:Point=[u,v];
  const corners:Point[]=style===0?[[x,y]]:style===1?[[x,y],[x+3,y],[x,y+2]]:
    style===2?[[x,y],[x+4,y],[x+4,y+2],[x,y+2]]:
    [[x,y],[x+4,y],[x+7,y+4],[x+4,y+8],[x,y+8]];
  return {centre,corners,image:corners.map(p=>enlarge(p,centre,k))};
}
export function compareFrame([w,h,k,error]:number[]){
  const width=w*k,height=h*k+error;
  return {width,height,valid:height===h*k,perimeter:2*(width+height),before:2*(w+h)};
}
export type ScaleShapesModel="s7FromCentre"|"s7FrameCheck";
export const scaleShapesLabs:Record<ScaleShapesModel,Activity>={
  s7FromCentre:{title:"Keep every corner on its ray",
    fields:[["Start x",-6,6,1],["Start y",-6,6,1],["Centre x",-6,6,1],["Centre y",-6,6,1],["Scale factor",1,6,1],["Point, triangle, rectangle or flag",0,3,1],["Show rays",0,1,1]],
    guide:["The cross is the centre. The solid shape is the original, the dashed shape is its image. Count horizontal and vertical steps from the cross to A.",
      "Predict the image of A by multiplying both steps by the same integer. Show the rays and check the other vertices.",
      "Try factor one, then a factor greater than one. Which angles stay equal? Which vertices stay fixed when the centre is a corner?"],
    result:v=>{const g=fromCentre(v);return "A′ "+showPoint(g.image[0])+" · factor "+v[4];}
  },
  s7FrameCheck:{title:"Check a proposed copy",
    fields:[["Width",1,15,1],["Height",1,15,1],["Factor",1,8,1],["Extra height",0,8,1],["Show correct outline",0,1,1]],
    guide:["The small frame has known width and height. The proposed copy uses the stated factor for its width. Does the height follow the same rule?",
      "Reveal the correct outline. Change the extra height or repair the copy, then compare both perimeters.",
      "Can all four corners be right angles while the rectangles are not similar? What do you need to check as well?"],
    result:v=>{const r=compareFrame(v);return (r.valid?"Same factor":"Height mismatch")+" · perimeters "+r.before+" and "+r.perimeter;}
  }
};
export const isScaleShapesModel=(m:string):m is ScaleShapesModel=>Object.hasOwn(scaleShapesLabs,m);
