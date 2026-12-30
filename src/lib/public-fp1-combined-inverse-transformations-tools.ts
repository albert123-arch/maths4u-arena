import type {Activity} from "./public-activities";
import {determinant,entry,inverse,multiply} from "./public-fp1-matrix";
import {applyMap,area2,mapTable,mirror,planeMap,readPoint,reflect,turn,type Point} from "./public-fp1-matrix-plane";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1CompositionsModel="fp1ComposeSides"|"fp1ComposeMirrors"|"fp1ComposeRecover"|"fp1ComposeUndo"|"fp1ComposeArea";
const vertices:Point[]=[[1,0],[0,1],[1,1]];
export function compositionTrial(model:FP1CompositionsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1ComposeSides"){
    const R=turn(90),D=[[i,0],[0,1]],M=j?multiply(R,D):multiply(D,R),panel=planeMap(M,vertices,[],2);
    return {title:"Which map acts first?",formula:"R=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix},\\quad D=\\begin{pmatrix}k&0\\\\0&1\\end{pmatrix}",
      guide:"The square at (1, 1) is C. Track its image inside the ring. Start with a quarter turn anticlockwise about O followed by a horizontal stretch. The switch reverses these steps.",
      caption:"k = "+i+" · "+(j?"stretch then rotate":"rotate then stretch"),
      hint:"Apply the rightmost matrix first. A stretch parallel to x before a quarter turn makes its effect visible in the final y-coordinate.",
      bridge:j?"RD=\\begin{pmatrix}0&-1\\\\ k&0\\end{pmatrix}":"DR=\\begin{pmatrix}0&-k\\\\1&0\\end{pmatrix}",
      report:(j?"RD":"DR")+" sends C to "+readPoint(panel.after[2])+". Area factor = "+i+".",
      panel,table:mapTable(M,vertices,["A","B","C"])};
  }
  if(model==="fp1ComposeMirrors"){
    const a=i*22.5,U=reflect(0),V=reflect(a),M=j?multiply(U,V):multiply(V,U);
    const P:Point=[3,1],mid=applyMap(j?V:U,P),angle=(360+(j?-2:2)*a)%360;
    return {title:"Two mirrors give a turn",formula:"S_t=\\begin{pmatrix}\\cos 2t&\\sin 2t\\\\\\sin 2t&-\\cos 2t\\end{pmatrix}",
      guide:"Reflect the square first in the horizontal axis, then in the oblique mirror. Move the second mirror by 22.5 degrees per step. Reverse the order to compare the final circles.",
      caption:"Mirror angle "+a+"°",
      hint:"A ray of direction u first goes to −u in the x-axis. The other reflection takes it to twice the mirror angle plus u. Reversing the mirrors reverses the rotation.",
      bridge:j?"S_0S_t=R_{-2t}":"S_tS_0=R_{2t}",
      report:"Anticlockwise angle = "+angle+"°. Centre O.",
      panel:planeMap(M,[P],[mirror(0),mirror(a)]),
      table:valuesTable("Steps for P",["Position","x","y"],[P,mid,applyMap(M,P)].map(([x,y],n)=>[["Start","First","Final"][n],entry(x),entry(y)]))};
  }
  if(model==="fp1ComposeRecover"){
    const P:Point=[1,1],Q:Point=j?[2,2]:[1,-1],source=[[P[0],Q[0]],[P[1],Q[1]]],inv=inverse(source);
    const M=inv?multiply([[2,i],[1,1]],inv):[[i,2-i],[1,0]],test:Point=[1,0];
    return {title:"Are two images enough?",formula:"T[\\,P\\ Q\\,]=[\\,P'\\ Q'\\,]",
      guide:j?"P and Q lie on one line through O. Move k to test different first columns. Both prescribed images stay fixed. Use the test point in the table to distinguish maps.":
        "The two input vectors point in independent directions. P goes to (2, 1). Q goes to (k, 1). Change k and recover the image of (1, 0) by adding the two equations and halving.",
      caption:"k = "+i+" · source det = "+determinant(source),
      hint:"The square endpoints specify P and Q. Circles are their images. A singular input matrix prevents a unique reconstruction. Here the dependent images obey the same relation as the inputs.",
      bridge:inv?"T=[\\,P'\\ Q'\\,][\\,P\\ Q\\,]^{-1}":"Q=2P,\\quad Q'=2P'",
      report:(inv?"Unique matrix.":"Many matrices.")+" First column "+readPoint(applyMap(M,test))+".",
      panel:planeMap(M,[P,Q],[],1),table:mapTable(M,[P,Q,test],["P","Q","Test"])};
  }
  if(model==="fp1ComposeUndo"){
    const F=[[2,i],[0,1]],M=j?inverse(F)!:F,v=j?vertices.map(p=>applyMap(F,p)):vertices,panel=planeMap(M,v,[],2);
    return {title:"Forward and inverse journeys",formula:"F=\\begin{pmatrix}2&k\\\\0&1\\end{pmatrix}",
      guide:"Going forward, stretch horizontally by two, then shear horizontally by k. In the reverse journey the squares start at the previous images. The ring follows vertex C.",
      caption:"k = "+i+" · "+(j?"inverse":"forward"),
      hint:"To undo the shear subtract k times the unchanged height. Only then divide the horizontal coordinate by two. Confirm this with the point at height one.",
      bridge:"F^{-1}=\\begin{pmatrix}1/2&-k/2\\\\0&1\\end{pmatrix}",
      report:"C goes from "+readPoint(v[2])+" to "+readPoint(panel.after[2])+".",
      panel,table:mapTable(M,v,["A","B","C"])};
  }
  const F=[[i,1],[0,j?-1:1]],M=inverse(F)!,v:Point[]=[[0,0],[4,0],[2,2]],panel=planeMap(M,v,[],1);
  return {title:"Work backwards from a triangle",formula:"F=\\begin{pmatrix}k&1 \\\\ 0&"+(j?"-1":"1")+"\\end{pmatrix}",
    guide:"The dashed triangle is the given image of area four. Apply the inverse of F to recover the solid triangle. Compare the order of vertices as you switch the vertical sign.",
    caption:"k = "+i+" · forward det = "+determinant(F),
    hint:"The image area is the original area multiplied by the absolute determinant. Divide by this positive factor to go backwards. Reversing the vertical sign reverses the orientation.",
    bridge:"A_{\\rm original}=4/|\\det F|",
    report:"Recovered area = "+entry(Math.abs(area2(panel.after))/2)+". Inverse determinant = "+entry(determinant(M))+".",
    panel,table:valuesTable("Apply the inverse",["Point","Given","Recovered"],v.map((p,n)=>["ABC"[n],readPoint(p),readPoint(panel.after[n])]))};
}
function lab(key:FP1CompositionsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>compositionTrial(key,v).report};
}
export const fp1CompositionsLabs:Record<FP1CompositionsModel,Activity>={
  fp1ComposeSides:lab("fp1ComposeSides","Swap a rotation and a stretch",[["factor",1,4,1],["Stretch before rotating",0,1,1],["View",0,2,1]],[
    "Turn the triangle.","Change the horizontal scale.","Compare the images in the opposite order."
  ]),
  fp1ComposeMirrors:lab("fp1ComposeMirrors","Use two mirrors",[["angle steps",0,7,1],["Use the horizontal mirror last",0,1,1],["View",0,2,1]],[
    "Reflect in the x-axis.","Move the second mirror.","Reverse the order and compare the directed angles."
  ]),
  fp1ComposeRecover:lab("fp1ComposeRecover","Reconstruct from two points",[["parameter",-2,3,1],["Use dependent inputs",0,1,1],["View",0,2,1]],[
    "Read the two input columns.","Change the prescribed image.","Test how many matrices fit dependent data."
  ]),
  fp1ComposeUndo:lab("fp1ComposeUndo","Undo a shear and a stretch",[["shear",-2,2,1],["Show the inverse journey",0,1,1],["View",0,2,1]],[
    "Follow the marked vertex.","Reverse the two operations.","Check all recovered vertices."
  ]),
  fp1ComposeArea:lab("fp1ComposeArea","Recover a triangle from its image",[["factor",1,4,1],["Reverse the vertical sign",0,1,1],["View",0,2,1]],[
    "Hold the image fixed.","Compare the reconstructed triangles.","Check the reciprocal area factor."
  ])
};
export const isFP1CompositionsModel=(key:string):key is FP1CompositionsModel=>Object.hasOwn(fp1CompositionsLabs,key);
