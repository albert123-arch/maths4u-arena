import type {Activity} from "./public-activities";
import {determinant,entry} from "./public-fp1-matrix";
import {applyMap,area2,mapTable,mirror,planeMap,readPoint,reflect,triangle,turn,unitPair,type Point} from "./public-fp1-matrix-plane";
import type {ProofTrial} from "./public-fp1-proof";
export type FP1PlaneMapsModel="fp1MapColumns"|"fp1MapSpin"|"fp1MapMirror"|"fp1MapRational"|"fp1MapTriangle";
const basis=["First unit","Second unit"];
export function planeMapTrial(model:FP1PlaneMapsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1MapColumns"){
    const M=j?reflect(45*i):turn(90*i),panel=planeMap(M,unitPair,j?[mirror(45*i)]:[]);
    return {title:"The columns are images",formula:"M=[\\,M\\mathbf e_1\\quad M\\mathbf e_2\\,]",
      guide:"Squares mark the original unit endpoints. Circles mark the images. The ring tracks the first image. A step is a quarter turn. Reversing only the second image changes the rotation to a reflection.",
      caption:"First image "+readPoint(panel.after[0]),
      hint:"Read the first image down column one and the second down column two. The original endpoints are (1, 0) and (0, 1). A reversed column changes the determinant sign.",
      bridge:"M=\\begin{pmatrix}"+M[0].join("&")+" \\\\ "+M[1].join("&")+"\\end{pmatrix}",
      report:"Second image "+readPoint(panel.after[1])+". Determinant = "+entry(determinant(M))+".",
      panel,table:mapTable(M,unitPair,basis)};
  }
  if(model==="fp1MapSpin"){
    const d=(j?-1:1)*30*i,M=turn(d),P:Point=[3,1],panel=planeMap(M,[P]);
    return {title:"Rotation about O",formula:"R=\\begin{pmatrix}\\cos t&-\\sin t\\\\\\sin t&\\cos t\\end{pmatrix}",
      guide:"The square is P at (3, 1). The ring is its image. Each step rotates the position vector by 30 degrees about O. Positive angles are anticlockwise.",
      caption:"Turn "+d+"° · centre O",
      hint:"Use the first column for the image of the horizontal unit vector. Multiplying the first column by three and adding the second gives the image of P.",
      bridge:"(X,Y)=(3\\cos t-\\sin t,3\\sin t+\\cos t)",
      report:"Image "+readPoint(panel.after[0])+". Squared distance = 10.",
      panel,table:mapTable(M,[...unitPair,P],[...basis,"P"])};
  }
  if(model==="fp1MapMirror"){
    const a=22.5*i,M=reflect(a),P:Point=j?[1,-2]:[3,1],Q=applyMap(M,P);
    const H:Point=[(P[0]+Q[0])/2,(P[1]+Q[1])/2];
    return {title:"A mirror through O",formula:"S=\\begin{pmatrix}\\cos 2t&\\sin 2t\\\\\\sin 2t&-\\cos 2t\\end{pmatrix}",
      guide:"The long dashed line is the mirror. A step turns it through 22.5 degrees. The square and circle are an original point and its image. Their midpoint lies on the mirror.",
      caption:"Axis "+a+"° · double angle "+2*a+"°",
      hint:"A reflection sends a ray at angle u to a ray at twice the mirror angle minus u. Use this on the two unit rays to construct the columns.",
      bridge:"S^2=I,\\quad\\det S=-1",report:"Image "+readPoint(Q)+". Midpoint "+readPoint(H)+".",
      panel:planeMap(M,[P],[mirror(a)]),table:mapTable(M,[...unitPair,P],[...basis,"P"])};
  }
  if(model==="fp1MapRational"){
    const a=j?-3:3,M=[[a/5,4/5],[4/5,-a/5]],P:Point=[2,i],Q=applyMap(M,P),fixed=i===(j?4:1);
    return {title:"Find the mirror from its matrix",formula:"S=\\frac15\\begin{pmatrix}"+a+"&4 \\\\ 4&"+(-a)+"\\end{pmatrix}",
      guide:"The square moves on the line x = 2. The circle is its reflection. Locate the point where the square and circle coincide. Join this point to O to find the axis.",
      caption:"P "+readPoint(P)+" · "+(j?"steeper":"shallower")+" axis",
      hint:"For a point on the mirror both coordinates must be unchanged. Solve the first equation, check the second and use a point away from the origin to confirm the line.",
      bridge:j?"S\\binom{2}{4}=\\binom{2}{4}":"S\\binom{2}{1}=\\binom{2}{1}",
      report:(fixed?"On the mirror.":"Off the mirror.")+" Image "+readPoint(Q)+".",
      panel:planeMap(M,[P],[j?[[-2.5,-5],[2.5,5]]:[[-5,-2.5],[5,2.5]]]),
      table:mapTable(M,[...unitPair,P],[...basis,"P"])};
  }
  const M=j?reflect(22.5*i):turn(45*i),panel=planeMap(M,triangle,j?[mirror(22.5*i)]:[],1);
  return {title:"Follow triangle ABC",formula:"[\\,A'\\ B'\\ C'\\,]=M[\\,A\\ B\\ C\\,]",
    guide:"The dashed triangle with square vertices is the original. The solid triangle is its image. Follow the ring at the image of B. The switch keeps the first matrix column and reverses the second.",
    caption:j?"Mirror at "+22.5*i+"°":"Rotate "+45*i+"° about O",
    hint:"Use position vectors as columns. The absolute determinant gives the area factor. The sign indicates whether the order around the triangle reverses.",
    bridge:"\\det M="+entry(determinant(M))+",\\quad |\\det M|=1",
    report:(area2(panel.after)<0?"Clockwise.":"Anticlockwise.")+" Area = "+entry(Math.abs(area2(panel.after))/2)+".",
    panel,table:mapTable(M,triangle,["A","B","C"])};
}
function lab(key:FP1PlaneMapsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>planeMapTrial(key,v).report};
}
export const fp1PlaneMapsLabs:Record<FP1PlaneMapsModel,Activity>={
  fp1MapColumns:lab("fp1MapColumns","Build a matrix from unit images",[["quarter turns",0,3,1],["Reflect the second column",0,1,1],["View",0,2,1]],[
    "Follow the two unit vectors.","Read the images in column order.","Compare the effect of reversing the second image."
  ]),
  fp1MapSpin:lab("fp1MapSpin","Rotate a position vector",[["turn steps",0,6,1],["Turn clockwise",0,1,1],["View",0,2,1]],[
    "Move by thirty degrees.","Identify the quadrant.","Check the distance from the origin."
  ]),
  fp1MapMirror:lab("fp1MapMirror","Turn a mirror line",[["axis steps",0,7,1],["Use the other starting point",0,1,1],["View",0,2,1]],[
    "Move the axis through the origin.","Check the midpoint of the joining segment.","Compare the turning angle with the mirror angle."
  ]),
  fp1MapRational:lab("fp1MapRational","Reflect in a sloping line",[["height",-3,4,1],["Use the steeper line",0,1,1],["View",0,2,1]],[
    "Move the point vertically.","Find when it meets its image.","Read the matrix from the two unit images."
  ]),
  fp1MapTriangle:lab("fp1MapTriangle","Track orientation and area",[["angle steps",0,7,1],["Reflect the triangle",0,1,1],["View",0,2,1]],[
    "Choose an angle.","Compare the order of the three vertices.","Check the area and the determinant."
  ])
};
export const isFP1PlaneMapsModel=(key:string):key is FP1PlaneMapsModel=>Object.hasOwn(fp1PlaneMapsLabs,key);
