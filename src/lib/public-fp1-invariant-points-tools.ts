import type {Activity} from "./public-activities";
import {combine,determinant,identity} from "./public-fp1-matrix";
import {planeMap,readPoint,type Point} from "./public-fp1-matrix-plane";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1InvariantPointsModel="fp1FixedTest"|"fp1FixedTurn"|"fp1FixedPair"|"fp1FixedParameter"|"fp1FixedLevel";
function compare(M:number[][],P:Point,Q:Point,lines:Point[][]){
  const panel=planeMap(M,[P,Q],lines);
  const data=panel.after.map(([u,v],k):Point=>[u-panel.before[k][0],v-panel.before[k][1]]);
  const d=determinant(combine(M,identity(2),-1));
  const fixed=data.map(v=>v.every(a=>a===0));
  return {panel,caption:"P "+readPoint(P)+" → "+readPoint(panel.after[0]),
    report:"P "+(fixed[0]?"fixed.":"moves.")+" Q "+(fixed[1]?"fixed.":"moves.")+" det(M − I) = "+d+".",
    table:valuesTable("Subtract original from image",["Point","Image","Change"],data.map((v,k)=>[k?"Q":"P",readPoint(panel.after[k]),readPoint(v)]))};
}
const rising:Point[]=[[-5,-5],[5,5]],falling:Point[]=[[-5,5],[5,-5]];
export function fixedPointTrial(model:FP1InvariantPointsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1FixedTest"){
    const M=j?[[1,0],[0,1.5]]:[[1,1],[0,1]];
    return {title:"Look for zero displacement",formula:j?"M=\\begin{pmatrix}1&0\\\\0&3/2\\end{pmatrix}":"M=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}",
      guide:"The square P has x-coordinate two. Its image is ringed. A second square Q stays at (−2, 0). Move P vertically and look for a ring centred on its square.",
      hint:"A fixed point has both coordinate changes zero. In the shear only the horizontal change can be non-zero. In the stretch only the vertical change can be non-zero.",
      bridge:j?"(X-x,Y-y)=(0,y/2)":"(X-x,Y-y)=(y,0)",
      ...compare(M,[2,i],[-2,0],[[[-5,0],[5,0]]])};
  }
  if(model==="fp1FixedTurn"){
    return {title:"Only O or the entire plane?",formula:j?"M=I":"M=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}",
      guide:"The square P runs along the x-axis. Its image is ringed. Q is (1, 2). Compare a quarter turn with a transformation that changes neither coordinate.",
      hint:"The origin always satisfies a linear fixed-point equation. If M minus I is invertible it is the only solution. If M equals I the whole plane is fixed.",
      bridge:j?"(M-I)\\mathbf p=\\mathbf 0\\text{ for all }\\mathbf p":"x=-y,\\quad y=x",
      ...compare(j?identity(2):[[0,-1],[1,0]],[i,0],[1,2],[])};
  }
  if(model==="fp1FixedPair"){
    return {title:"Does one equation suffice?",formula:"M=\\begin{pmatrix}2&-1 \\\\ "+(j?1:2)+"&-1\\end{pmatrix}",
      guide:"The first coordinate is unchanged on the rising diagonal. P has x-coordinate one. Q is (−1, −1). Test the second coordinate on that diagonal before accepting the whole line.",
      hint:"A multiple of the first equation adds no restriction. Changing one coefficient can make the second equation independent and reduce the fixed set to O.",
      bridge:j?"x-y=0,\\quad x-2y=0":"x-y=0,\\quad 2x-2y=0",
      ...compare([[2,-1],[j?1:2,-1]],[1,i],[-1,-1],[rising])};
  }
  if(model==="fp1FixedParameter"){
    const s=j?-1:1;
    return {title:"A line for each special k",formula:"M=\\begin{pmatrix}k&1\\\\1&k\\end{pmatrix}",
      guide:"Move k and track the ring for P at (1, "+s+"). Q lies on the other diagonal. A zero determinant of M minus I guarantees some non-zero fixed point. It need not be P.",
      hint:"Subtract one from each diagonal entry before taking the determinant. For each root substitute back into both equations to find the fixed line.",
      bridge:"\\det(M-I)=(k-1)^2-1=k(k-2)",
      ...compare([[i,1],[1,i]],[1,s],[1,-s],[j?falling:rising])};
  }
  return {title:"A line can stay while points move",formula:j?"(X,Y)=(2x,y)":"(X,Y)=(x+y,y)",
    guide:"The long dashed line has height h. The two squares have x-coordinates one and two. Both image circles remain on the same line. Test whether either point is fixed.",
    hint:"An invariant line maps onto itself. Here every horizontal line does. For pointwise invariance the displacement must vanish for every x on the line.",
    bridge:j?"y=h\\implies X-x=x":"y=h\\implies X-x=h",
    ...compare(j?[[2,0],[0,1]]:[[1,1],[0,1]],[1,i],[2,i],[[[-5,i],[5,i]]])};
}
function lab(key:FP1InvariantPointsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>fixedPointTrial(key,v).report};
}
export const fp1InvariantPointsLabs:Record<FP1InvariantPointsModel,Activity>={
  fp1FixedTest:lab("fp1FixedTest","Compare both coordinates",[["height",-3,3,1],["Use a vertical stretch",0,1,1],["View",0,2,1]],[
    "Read the original pair.","Check which coordinate changes.","Locate the row of fixed points."
  ]),
  fp1FixedTurn:lab("fp1FixedTurn","Find the fixed set",[["horizontal position",-3,3,1],["Use the identity instead",0,1,1],["View",0,2,1]],[
    "Move along a line through O.","Compare the displacement with zero.","Test the identity at a second point."
  ]),
  fp1FixedPair:lab("fp1FixedPair","Use both equations",[["height",-2,3,1],["Change the second row",0,1,1],["View",0,2,1]],[
    "Choose a point on the first candidate line.","Compare both coordinate changes.","Test whether the second equation is independent."
  ]),
  fp1FixedParameter:lab("fp1FixedParameter","Test the exceptional values",[["parameter",-2,3,1],["Probe the other diagonal",0,1,1],["View",0,2,1]],[
    "Try one direction.","Find where its image agrees.","Compare both zeros of the determinant test."
  ]),
  fp1FixedLevel:lab("fp1FixedLevel","Is every point fixed?",[["height",-3,3,1],["Stretch horizontally instead",0,1,1],["View",0,2,1]],[
    "Move the horizontal line.","Watch two of its points.","Distinguish staying on the line from staying still."
  ])
};
export const isFP1InvariantPointsModel=(key:string):key is FP1InvariantPointsModel=>Object.hasOwn(fp1InvariantPointsLabs,key);
