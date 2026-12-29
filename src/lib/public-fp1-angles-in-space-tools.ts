import type {Activity} from "./public-activities";
import {planePatch} from "./public-fp1-space";
import {dot,from,origin as O,length3,times,plus,point,type V,type Scene} from "./public-p3-space";

export type FP1SpaceAnglesModel="fp1LineAngle"|"fp1LineIncline"|"fp1Dihedral"|"fp1AngleLimits"|"fp1AngleSolve";
function unit(a:V){return times(1/length3(a),a)}
function arc(scene:Scene,a:V,b:V){
  if(!length3(b)||length3(from(unit(a),unit(b)))<1e-9)return;
  const left=unit(a),right=unit(b);
  const at=(t:number)=>times(.6,unit(plus(times(1-t,left),times(t,right))));
  for(let i=0;i<12;i++)scene.segments.push([at(i/12),at((i+1)/12),"line"]);
}
export function angleTrial(model:FP1SpaceAnglesModel,values:number[]){
  const [,k,flag]=values,sign=flag?-1:1,lines=model==="fp1LineAngle",incline=model==="fp1LineIncline",
    planes=model==="fp1Dihedral",limit=model==="fp1AngleLimits",inverse=model==="fp1AngleSolve",mixed=!lines&&!planes;
  const a:V=lines||planes?[1,0,0]:incline||limit&&flag?[1,0,k]:limit?[k,0,1]:[k,flag?1:2,0];
  const b:V=lines||planes?times(sign,[k,1,0]):inverse?[1,0,0]:[0,0,incline?sign:1];
  const dotAB=dot(a,b),ratio=Math.min(1,Math.abs(dotAB)/(length3(a)*length3(b)));
  const directed=Math.acos(Math.sign(dotAB)*ratio)*180/Math.PI;
  const acute=Math.acos(ratio)*180/Math.PI,angle=mixed?90-acute:acute;
  const projection=from(times(dotAB/dot(b,b),b),a);
  const left=times(1.9,unit(a)),right=times(mixed?1.35:1.9,unit(b));
  const scene:Scene=lines?{points:[],segments:[]}:planePatch(O,b,2.2);
  if(planes){
    const other=planePatch(O,a,2.2);
    scene.faces!.push(...other.faces!);
    scene.segments.push(...other.segments);
  }
  scene.points.push(["O",O],[planes?"N":"A",left],[lines?"B":planes?"M":"N",right]);
  if(!planes)scene.segments.push([times(-1.2,left),times(1.2,left),"edge"]);
  if(lines)scene.segments.push([times(-1.2,right),times(1.2,right),"edge"]);
  scene.segments.push([O,left,"arrow"],[O,right,"second"]);
  if(mixed){
    const foot=times(1.9/length3(a),projection);
    if(dotAB&&length3(foot)){
      scene.points.push(["H",foot]);
      scene.segments.push([O,foot,"edge"],[foot,left,"guide"]);
    }
    arc(scene,left,length3(foot)?foot:inverse?[0,1,0]:[1,0,0]);
  }else{
    const near=dotAB<0?times(-1,right):right;
    if(planes&&dotAB<0)scene.segments.push([O,near,"guide"]);
    arc(scene,left,near);
  }
  const title=lines?"Angle between lines":planes?"Angle between planes":inverse?"Two possible directions":limit?"Zero or right angle?":"Line and plane";
  const caption="k = "+k+(planes?" · m = "+point(b):lines?" · v = "+point(b):" · u = "+point(a));
  const formula=lines?"\\cos\\theta=\\frac{|\\mathbf u\\cdot\\mathbf v|}{|\\mathbf u||\\mathbf v|}":
    planes?"\\cos\\theta=\\frac{|\\mathbf n\\cdot\\mathbf m|}{|\\mathbf n||\\mathbf m|}":
    inverse?"\\sin^2\\theta=\\frac{(\\mathbf u\\cdot\\mathbf n)^2}{|\\mathbf u|^2|\\mathbf n|^2}":
    "\\sin\\theta=\\frac{|\\mathbf u\\cdot\\mathbf n|}{|\\mathbf u||\\mathbf n|}";
  const guide=(lines?"OA and OB point along u = "+point(a)+" and v = "+point(b)+". The arc marks the smaller line angle.":
    planes?"ON and OM are normal to the two planes, along n = "+point(a)+" and m = "+point(b)+". The arc gives the smaller angle between normal lines.":
    "OA follows u = "+point(a)+". ON is normal to "+(inverse?"x = 0":"z = 0")+" along n = "+point(b)+". "+
      (!length3(projection)?"The foot of A is O.":dotAB?"H is the foot of A on the plane.":"A is in the plane."))+
    " Arrows show direction only.";
  const hint=lines?"A negative dot product gives an obtuse angle between arrows. Use the supplement for the smaller line angle.":
    planes?"The two planes intersect along the z-axis. Changing the sign of one normal preserves the plane.":
    inverse?"At 45 degrees the squared sine equals one half. Check the magnitude of the x-component against the sideways step.":
    "The inclination and the smaller angle to the normal add to 90 degrees. Rotate to distinguish the true angle from its appearance.";
  const deg=(d:number)=>d.toFixed(1)+"°";
  const report=lines?"Arrow angle = "+deg(directed)+". Line angle = "+deg(angle)+".":
    planes?"Dot product = "+dotAB+". Plane angle = "+deg(angle)+".":
    inverse?"Squared sine = "+dotAB**2+"/"+(dot(a,a)*dot(b,b))+". Inclination = "+deg(angle)+".":
    "Angle to normal line = "+deg(acute)+". Inclination = "+deg(angle)+".";
  return {lines,planes,mixed,a,b,projection,angle,directed,acute,ratio,dotAB,scene,title,formula,caption,guide,hint,report};
}
function lab(key:FP1SpaceAnglesModel,title:string,step:string,flag:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[step,-3,3,1],[flag,0,1,1],["View",0,2,1]],guide,
    result:v=>angleTrial(key,v).report};
}
export const fp1SpaceAnglesLabs:Record<FP1SpaceAnglesModel,Activity>={
  fp1LineAngle:lab("fp1LineAngle","Compare arrows and lines","parameter","Reverse second arrow",[
    "Compare the signed scalar product with zero.","Find the angle between the two arrows.","Reverse one arrow and compare the smaller line angle."
  ]),
  fp1LineIncline:lab("fp1LineIncline","Measure an inclination","rise","Reverse the normal",[
    "Find the projected direction.","Measure the smaller angle to the normal.","Subtract that angle from 90 degrees."
  ]),
  fp1Dihedral:lab("fp1Dihedral","Rotate one plane","tilt","Reverse second normal",[
    "Read the normals of the two sheets.","Change the tilt and follow the smaller angle.","Reverse a normal and identify the unchanged angle."
  ]),
  fp1AngleLimits:lab("fp1AngleLimits","Find the limiting cases","parameter","Exchange x and z",[
    "Set the parameter to zero.","Exchange the horizontal and vertical components.","Compare the two extreme inclinations."
  ]),
  fp1AngleSolve:lab("fp1AngleSolve","Find both 45 degree directions","parameter","Use one sideways step",[
    "Compare the squared ratio with one half.","Find one solution and reverse only the x-component.","Reduce the sideways step and solve again."
  ])
};
export const isFP1SpaceAnglesModel=(key:string):key is FP1SpaceAnglesModel=>Object.hasOwn(fp1SpaceAnglesLabs,key);
