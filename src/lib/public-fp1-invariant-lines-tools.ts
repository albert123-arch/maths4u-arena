import type {Activity} from "./public-activities";
import type {Matrix} from "./public-fp1-matrix";
import {mapLine,readPoint,type Point} from "./public-fp1-matrix-plane";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1InvariantLinesModel="fp1LineSlope"|"fp1LineVertical"|"fp1LineCollapse"|"fp1LineOffset"|"fp1LineParameter";
function testLine(M:Matrix,P:Point,d:Point){
  const {panel,invariant,collapsed,direction:e}=mapLine(M,P,d),Q=panel.after[0];
  return {panel,caption:"P "+readPoint(P)+" → "+readPoint(Q),
    report:(collapsed?"Collapsed to a point.":invariant?"Invariant line.":"Different line.")+" Direction image "+readPoint(e)+".",
    table:valuesTable("Check the direction and a point",["Object","Original","Image"],[
      ["Direction",readPoint(d),readPoint(e)],["Point P",readPoint(P),readPoint(Q)]])};
}
export function invariantLineTrial(model:FP1InvariantLinesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1LineSlope"){
    const M=j?[[1,-1],[1,1]]:[[2,1],[1,2]];
    return {title:"Does the direction survive?",formula:j?"M=\\begin{pmatrix}1&-1\\\\1&1\\end{pmatrix}":"M=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}",
      guide:"The dashed line has slope m and passes through O. The solid line is its image. Change m and look for a solid line directly under the dashes. The ring tracks the image of (1, m).",
      hint:"Require the image of (1, m) to be a non-zero multiple of (1, m). Compare the two components without dividing by a possibly zero x-coordinate.",
      bridge:j?"1+m=m(1-m)":"1+2m=m(2+m)",...testLine(M,[1,i],[1,i])};
  }
  if(model==="fp1LineVertical"){
    const M=j?[[2,1],[0,1]]:[[1,0],[1,1]];
    return {title:"A line with no finite slope",formula:j?"(X,Y)=(2x+y,y)":"(X,Y)=(x,x+y)",
      guide:"The dashed line is x = h. Its square point has height one. Look at the solid image and compare the two direction vectors. A vertical line has direction (0, 1).",
      hint:"Substitute (h, t) for all real t. Keeping the x-coordinate equal to h is necessary. The new y-coordinate must still range over all real numbers.",
      bridge:j?"(h,t)\\mapsto(2h+t,t)":"(h,t)\\mapsto(h,h+t)",
      ...testLine(M,[i,1],[0,1])};
  }
  if(model==="fp1LineCollapse"){
    const s=j?1:-1,M=[[1,s],[2,2*s]];
    return {title:"A line or a single point?",formula:j?"(X,Y)=(x+y,2x+2y)":"(X,Y)=(x-y,2x-2y)",
      guide:"The dashed line has slope m through O. All non-zero images lie on the line of slope two. At one special m the solid line disappears because every point goes to O.",
      hint:"A zero image satisfies the parallelism equation for every slope, but no longer gives a direction. Reject that root when looking for a line mapped onto itself.",
      bridge:"M\\binom1m=(1"+(j?"+":"-")+"m)\\binom12",
      ...testLine(M,[.5,i/2],[1,i])};
  }
  if(model==="fp1LineOffset"){
    const M=j?[[0,1],[1,0]]:[[0,1],[-1,2]];
    return {title:"Same slope, same intercept?",formula:j?"(X,Y)=(y,x)":"(X,Y)=(y,2y-x)",
      guide:"Start with the dashed line y = x + b. The square has x-coordinate zero. Move b away from zero. The solid image retains the slope for either map. Compare the new intercept.",
      hint:"Subtract X from Y. With a shear the difference stays b. Reflection instead gives minus b. The angle alone cannot establish invariance of an offset line.",
      bridge:j?"Y-X=x-y=-b":"Y-X=y-x=b",
      ...testLine(M,[0,i],[1,1])};
  }
  const m=j?-1:2;
  return {title:"Recover the missing entry",formula:"M=\\begin{pmatrix}2&0\\\\ k&1\\end{pmatrix}",
    guide:"The dashed candidate is y = "+(j?"−x":"2x")+" + 1. It contains the fixed point (0, 1). Change k until the solid image covers the same line. Test a second point using the ring.",
    hint:"With y = mx + 1 the image has X = 2x and Y = (k + m)x + 1. Compare the coefficient of X with m. The non-zero multiplier two ensures the whole line is covered.",
    bridge:"Y=\\frac{k"+(j?"-1":"+2")+"}{2}X+1",
    ...testLine([[2,0],[i,1]],[1,m+1],[1,m])};
}
function lab(key:FP1InvariantLinesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>invariantLineTrial(key,v).report};
}
export const fp1InvariantLinesLabs:Record<FP1InvariantLinesModel,Activity>={
  fp1LineSlope:lab("fp1LineSlope","Find a preserved direction",[["slope",-2,2,1],["Use a turn and enlargement",0,1,1],["View",0,2,1]],[
    "Change the slope.","Compare the two line directions.","Look for a matrix with no real invariant line."
  ]),
  fp1LineVertical:lab("fp1LineVertical","Keep the vertical case",[["offset",-2,2,1],["Change to a tilted image",0,1,1],["View",0,2,1]],[
    "Slide the vertical line.","Follow an image point.","Check the image of the vertical direction."
  ]),
  fp1LineCollapse:lab("fp1LineCollapse","Reject a collapsed direction",[["slope",-1,3,1],["Change the zero direction",0,1,1],["View",0,2,1]],[
    "Find when the image shrinks to O.","Check the surviving direction.","Separate a zero vector from a parallel vector."
  ]),
  fp1LineOffset:lab("fp1LineOffset","Test a parallel family",[["intercept",-2,2,1],["Reflect in the rising diagonal",0,1,1],["View",0,2,1]],[
    "Choose an offset.","Test the direction and then the intercept.","Follow the marked point."
  ]),
  fp1LineParameter:lab("fp1LineParameter","Fit a matrix to a given line",[["parameter",-2,2,1],["Use the falling line",0,1,1],["View",0,2,1]],[
    "Keep the line fixed.","Tune the lower left entry.","Check the required direction multiplier."
  ])
};
export const isFP1InvariantLinesModel=(key:string):key is FP1InvariantLinesModel=>Object.hasOwn(fp1InvariantLinesLabs,key);
