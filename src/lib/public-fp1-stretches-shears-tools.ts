import type {Activity} from "./public-activities";
import {determinant,entry,type Matrix} from "./public-fp1-matrix";
import {area2,mapTable,planeMap,readPoint,type Point} from "./public-fp1-matrix-plane";
import type {ProofTrial} from "./public-fp1-proof";
export type FP1StretchesShearsModel="fp1ScaleTriangle"|"fp1StretchAxis"|"fp1ShearSigned"|"fp1ShearSlope"|"fp1ScaleAbsolute";
const shape:Point[]=[[1,0],[2,0],[1,2]];
const horizontal:Point[]=[[-5,0],[5,0]],vertical:Point[]=[[0,-5],[0,5]];
function picture(M:Matrix,v:Point[],guides:Point[][]=[],focus=2){
  const panel=planeMap(M,v,guides,focus),d=determinant(M),area=Math.abs(area2(panel.after))/2;
  return {panel,table:mapTable(M,v,["A","B","C"]),
    report:"Determinant = "+entry(d)+". Area = "+entry(area)+". "+(d===0?"Collapsed.":d>0?"Orientation kept.":"Orientation reversed.")};
}
export function scaleShearTrial(model:FP1StretchesShearsModel,values:number[]):ProofTrial{
  const [i,j]=values,k=i/2;
  if(model==="fp1ScaleTriangle"){
    const T:Point[]=j?[[-1,0],[0,-1],[1,1]]:shape;
    return {title:"Scale both coordinates",formula:"M=kI,\\quad (x,y)\\mapsto(kx,ky)",
      guide:"Squares mark the original vertices and circles show the images. Each step changes k by one half. Follow the ring at the image of C as the scale passes through zero.",
      caption:"k = "+entry(k)+" · original area "+entry(Math.abs(area2(T))/2),
      hint:"A negative factor puts the image on the opposite ray. It reverses both coordinate directions, keeping the order of the vertices. At zero everything maps to O.",
      bridge:"\\det M=k^2,\\quad A'=k^2 A",
      ...picture([[k,0],[0,k]],T,[[[-2*T[2][0],-2*T[2][1]],[2*T[2][0],2*T[2][1]]]])};
  }
  if(model==="fp1StretchAxis"){
    const M=j?[[1,0],[0,k]]:[[k,0],[0,1]];
    return {title:"One moving coordinate",formula:j?"(x,y)\\mapsto(x,ky)":"(x,y)\\mapsto(kx,y)",
      guide:"The dashed triangle has area one. Each step changes the factor by one half. The dashed axis stays fixed pointwise. Test the special settings zero and one.",
      caption:"k = "+entry(k)+" · "+(j?"vertical":"horizontal")+" stretch",
      hint:"One direction keeps its scale while the other changes by the absolute value of k. A negative k adds a reflection in the fixed axis.",
      bridge:"\\det M=k,\\quad A'=|k|A",
      ...picture(M,shape,[j?horizontal:vertical])};
  }
  if(model==="fp1ShearSigned"){
    const V:Point[]=[[1,-1],[2,1],[0,1]],M=j?[[1,0],[i,1]]:[[1,i],[0,1]];
    const data=picture(M,V,[j?vertical:horizontal],1);
    return {title:"Displacement from a fixed axis",formula:j?"(x,y)\\mapsto(x,y+kx)":"(x,y)\\mapsto(x+ky,y)",
      guide:"The solid triangle is the image. The ring follows B. Read how far B has moved along the shear direction. Each step adds one to the signed shear factor.",
      caption:"k = "+i+" · B maps to "+readPoint(data.panel.after[1]),
      hint:"Multiply k by the signed coordinate measured perpendicular to the fixed axis. Points at equal distances on opposite sides move in opposite directions. The determinant stays one.",
      bridge:j?"Y-y=kx,\\quad X=x":"X-x=ky,\\quad Y=y",...data};
  }
  if(model==="fp1ShearSlope"){
    const s=j?-1:1,M=[[1-s*k,k],[-k,1+s*k]],P:Point=[1,2],Q:Point=[1,s],panel=planeMap(M,[P,Q],[[[-5,-5*s],[5,5*s]]]);
    const d=k*(2-s);
    return {title:"A shear along a diagonal",formula:"M=\\begin{pmatrix}1-sk&k\\\\-k&1+sk\\end{pmatrix}",
      guide:"The dashed line is y = sx. Squares mark P and Q. Q is on the line. The ring follows the image of P. Each step changes the parameter k by one half.",
      caption:"s = "+s+" · k = "+entry(k),
      hint:"Put d equal to k times (y − sx). The changes are d and sd, so the displacement is parallel to the dashed line. A point on that line stays put. At k = 0 the map is the identity.",
      bridge:"(X-x,Y-y)=k(y-sx)(1,s)",
      report:"Change "+readPoint([d,s*d])+". Determinant = "+entry(determinant(M))+".",
      panel,table:mapTable(M,[P,Q],["P","Q"])};
  }
  const M=j?[[1,2],[k,1]]:[[k,1],[1,2]];
  return {title:"Sign, scale and collapse",formula:"M=\\begin{pmatrix}k&1\\\\1&2\\end{pmatrix}",
    guide:"The original triangle has area two. Move k in steps of one half. The switch interchanges the output coordinates after M acts. Check what happens when the images are collinear.",
    caption:"k = "+entry(k)+" · "+(j?"outputs swapped":"original order"),
    hint:"The matrix shown has determinant 2k − 1. Swapping its rows reverses that sign but preserves its absolute value. A zero determinant gives a line image here.",
    bridge:"A'=2|2k-1|",...picture(M,[[0,0],[2,0],[0,2]],[],1)};
}
function lab(key:FP1StretchesShearsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>scaleShearTrial(key,v).report};
}
export const fp1StretchesShearsLabs:Record<FP1StretchesShearsModel,Activity>={
  fp1ScaleTriangle:lab("fp1ScaleTriangle","Explore a signed enlargement",[["half steps",-4,4,1],["Use a second triangle",0,1,1],["View",0,2,1]],[
    "Compare opposite signs.","Look at orientation.","Check the area ratio at a fractional scale."
  ]),
  fp1StretchAxis:lab("fp1StretchAxis","Stretch in one direction",[["half steps",-4,4,1],["Stretch vertically",0,1,1],["View",0,2,1]],[
    "Choose the moving direction.","Find the points that do not move.","Compare the area with a uniform enlargement."
  ]),
  fp1ShearSigned:lab("fp1ShearSigned","Slide parallel to an axis",[["shear",-2,2,1],["Shear parallel to the y-axis",0,1,1],["View",0,2,1]],[
    "Track points on opposite sides of the axis.","Change the sign.","Check the base and height."
  ]),
  fp1ShearSlope:lab("fp1ShearSlope","Find an oblique shear",[["half steps",-2,2,1],["Fix the other diagonal",0,1,1],["View",0,2,1]],[
    "Locate the point on the fixed line.","Read the two coordinate changes.","Check the direction of the displacement."
  ]),
  fp1ScaleAbsolute:lab("fp1ScaleAbsolute","Compare signed area changes",[["half steps",-4,4,1],["Interchange the output coordinates",0,1,1],["View",0,2,1]],[
    "Locate the collapse.","Find two settings with equal areas.","Test whether the orientation agrees."
  ])
};
export const isFP1StretchesShearsModel=(key:string):key is FP1StretchesShearsModel=>Object.hasOwn(fp1StretchesShearsLabs,key);
