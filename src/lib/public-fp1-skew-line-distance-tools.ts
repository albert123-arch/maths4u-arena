import type {Activity} from "./public-activities";
import {cross,linePair} from "./public-fp1-space";
import {origin as O,walk,from,dot,times,length3,point,display as f,type V,type Scene} from "./public-p3-space";

export type FP1SkewDistanceModel="fp1SkewLift"|"fp1SkewNormal"|"fp1ObliqueGap"|"fp1MovingJoin"|"fp1ParallelGap";
export function skewTrial(model:FP1SkewDistanceModel,values:number[]){
  const [,k,h]=values,lift=model==="fp1SkewLift",normal=model==="fp1SkewNormal",
    moving=model==="fp1MovingJoin",parallel=model==="fp1ParallelGap",oblique=model==="fp1ObliqueGap";
  const a:V=lift?[0,0,1]:oblique?[1,0,1]:moving?[0,1,0]:O;
  const b:V=lift?[2,-1,1+k]:oblique?[2,-1,1+k]:moving?[1,0,1]:parallel?[1,k,2*h]:O;
  const u:V=lift||parallel?[1,0,0]:[1,1,0];
  const v:V=lift?[h,1,0]:normal?[0,1,k]:parallel?[-2,0,0]:[0,oblique&&h?-1:1,oblique&&h?-1:1];
  const pair=linePair(a,u,b,v),n=normal&&h?cross(v,u):pair.normal;
  const p=pair.p??walk(a,u,dot(from(a,b),u)/dot(u,u)),q=pair.q??b;
  const left=moving?walk(a,u,k):a,right=moving?walk(b,v,h):b;
  const delta=from(left,right),product=dot(delta,n);
  const height=parallel?length3(cross(delta,u))/length3(u):Math.abs(product)/length3(n);
  const scene:Scene={points:[],segments:[]};
  if(normal){
    const tip=times(1.8/length3(n),n);
    scene.points.push(["O",O],["U",u],["V",v],["N",tip]);
    scene.segments.push([O,u,"arrow"],[O,v,"arrow"],[O,tip,"second"]);
  }else{
    const line=(centre:V,direction:V,ref:V)=>{
      const span=Math.max(2.8/length3(direction),.35+length3(from(centre,ref))/length3(direction));
      scene.segments.push([walk(centre,direction,-span),walk(centre,direction,span),"line"]);
    };
    line(p,u,left);line(q,v,right);
    if(moving){
      scene.points.push(["P",left],["Q",right]);
      scene.segments.push([left,right,"guide"]);
    }else{
      scene.points.push([parallel?"H":"P",p]);
      if(height)scene.points.push([parallel?"B":"Q",q]);
      if(oblique){
        if(length3(from(a,p))>1e-8)scene.points.push(["A",a]);
        if(length3(from(b,q))>1e-8)scene.points.push(["B",b]);
        scene.segments.push([a,b,"guide"]);
      }
    }
    if(height)scene.segments.push([p,q,"second"]);
  }
  const title=lift?"An apparent crossing":normal?"Perpendicular to both":oblique?"Component along a normal":moving?"A changing join":"Parallel directions";
  const formula=normal?(h?"\\mathbf n=\\mathbf v\\times\\mathbf u":"\\mathbf n=\\mathbf u\\times\\mathbf v"):
    parallel?"d=\\frac{|\\overrightarrow{AB}\\times\\mathbf u|}{|\\mathbf u|}":
    "d=\\frac{|\\overrightarrow{"+(moving?"PQ":"AB")+"}\\cdot\\mathbf n|}{|\\mathbf n|}";
  const caption=moving?"s = "+k+" · t = "+h:normal?"v = "+point(v):"B = "+point(b);
  const tracks="The first line starts at A = "+point(a)+" along u = "+point(u)+". The second starts at B = "+point(b)+" along v = "+point(v)+". ";
  const guide=normal?"OU and OV represent u = "+point(u)+" and v = "+point(v)+". ON shows the direction of n.":
    tracks+(moving?"P and Q are s and t steps from A and B. Use n = u × v. "+(k||h?"Compare the dashed join with the shortest arrow.":"PQ follows the shortest arrow."):
      parallel?"H is the foot from B to the first line. "+(!height?"H is B.":""):
      "Use n = u × v. "+(height?"P and Q are the closest points.":"The two feet coincide at P.")+(oblique?k===1?" A is P and B is Q.":" The dashed segment joins A to B.":""));
  const hint=normal?"A common normal must have zero scalar product with each direction.":
    parallel?"Their vector product is zero. Treat the gap as a distance from B to the first line.":
    lift?"Both directions are horizontal. Test the height difference first.":
    moving?"With n = u × v, moving along either track adds nothing to the scalar product with n.":
    "Use the magnitude of the scalar product divided by the length of the common normal. Values use up to four decimal places.";
  const report=normal?"n = "+point(n)+". n · u = "+dot(n,u)+", n · v = "+dot(n,v)+".":
    moving?"PQ = "+f(length3(delta))+". PQ · n = "+product+". Distance = "+f(height)+".":
    parallel?"Vector product = "+point(n)+". Distance = "+f(height)+". Lines are "+pair.kind+".":
    "AB · n = "+product+". Distance = "+f(height)+". Lines are "+pair.kind+".";
  return {u,v,a,b,left,right,p,q,n,product,height,normal,moving,parallel,pair,scene,title,formula,caption,guide,hint,report};
}
function lab(key:FP1SkewDistanceModel,title:string,step:string,flag:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[step,-3,3,1],key==="fp1MovingJoin"?[flag,-2,2,1]:[flag,0,1,1],["View",0,2,1]],guide,
    result:v=>skewTrial(key,v).report};
}
export const fp1SkewDistanceLabs:Record<FP1SkewDistanceModel,Activity>={
  fp1SkewLift:lab("fp1SkewLift","Separate a crossing","lift","Tilt the second track",[
    "Locate P and Q on the two tracks.","Reduce the vertical lift to zero.","Turn the second track within its level and recheck."
  ]),
  fp1SkewNormal:lab("fp1SkewNormal","Build a common normal","last component","Swap the order",[
    "Find the product of the directions.","Test it against each arrow.","Swap the order and see which properties remain."
  ]),
  fp1ObliqueGap:lab("fp1ObliqueGap","Project a sloping join","offset","Reverse v",[
    "Compare the chosen join AB with the shortest join.","Reverse the second line direction.","Find the value where the gap vanishes."
  ]),
  fp1MovingJoin:lab("fp1MovingJoin","Move both endpoints","s","t",[
    "Move P and Q along their own lines.","Compare PQ with its projection on the common normal.","Find when the full join is shortest."
  ]),
  fp1ParallelGap:lab("fp1ParallelGap","Handle a zero product","offset","Lift second line by two",[
    "Check the two parallel directions.","Project B onto the first line.","Change the offset and locate coincident lines."
  ])
};
export const isFP1SkewDistanceModel=(key:string):key is FP1SkewDistanceModel=>Object.hasOwn(fp1SkewDistanceLabs,key);
