import type {Activity} from "./public-activities";
import {cross,linePair,planePatch} from "./public-fp1-space";
import {walk,dot,from,point,length3,display as f,type V,type Scene} from "./public-p3-space";

export type FP1MixedVectorsModel="fp1SurveyPanel"|"fp1ThreeSheets"|"fp1InspectionBeam"|"fp1BridgeStrut"|"fp1RailFamily";
export function mixedTrial(model:FP1MixedVectorsModel,values:number[]){
  const [,k,h]=values;
  if(model==="fp1SurveyPanel"){
    const a:V=[1,0,0],b:V=[1,2,0],c:V=[3+2*h,0,2+2*h],p:V=[k,1,1],n:V=[1,0,-1];
    const area=length3(cross(from(a,b),from(a,c)))/2;
    const foot=walk(p,n,(1-dot(p,n))/2);
    const scene:Scene={points:[["A",a],["B",b],["C",c],["P",p]],faces:[[a,b,c]],
      segments:[[a,b,"arrow"],[a,c,"arrow"],[b,c,"edge"]]};
    if(k!==2){
      scene.points.push(["H",foot]);scene.segments.push([p,foot,"second"]);
    }
    return {scene,title:"Panel and sensor",caption:"P = "+point(p)+" · x = "+k,
      formula:"2A_{\\triangle}=|\\overrightarrow{AB}\\times\\overrightarrow{AC}|",
      guide:"A = "+point(a)+", B = "+point(b)+" and C = "+point(c)+". H is the foot of P on the infinite plane of the triangle. "+(k===2?"H is P.":""),
      hint:"The foot may be outside the panel. Doubling AC leaves the plane fixed. Area is shown to four decimal places.",
      report:"Area = "+f(area)+". H = "+point(foot)+". Squared distance = "+f(dot(from(p,foot),from(p,foot)))+"."};
  }
  if(model==="fp1ThreeSheets"){
    const a:V=[0,2,1],u:V=[1,-1,1],n:V=[1,0,h?-1:1];
    const s=h?0:(k-1)/2,p=walk(a,u,s),centre=walk(p,n,(k-dot(p,n))/2);
    const scene=planePatch(centre,n,2.7);
    scene.segments.push([walk(a,u,-2.6),walk(a,u,2.6),"line"]);
    if(!h)scene.points.push(["P",p]);
    return {scene,title:"Two planes give a line",caption:"Third plane x "+(h?"−":"+")+" z = "+k,
      formula:"x+y=2,\\quad y+z=3",
      guide:"The line common to these two planes passes through (0, 2, 1) along (1, −1, 1). The shading shows the third plane.",
      hint:"Let x = s. Then y = 2 − s and z = 1 + s. Test whether the third condition fixes s.",
      report:h?k===-1?"All three share the entire line.":"No common point.":"Unique point P = "+point(p)+"."};
  }
  if(model==="fp1InspectionBeam"){
    const a:V=[0,0,3+h],n:V=[1,2,2],u:V=[2,-1,k],s=k?-h/k:0,p=walk(a,u,s);
    const scene=planePatch(k?p:[0,0,3],n,2.8);
    scene.points.push([k&&!s?"P":"A",a]);
    scene.segments.push([walk(a,u,-1.55),walk(a,u,1.55),"line"],[a,walk(a,u,.6),"second"]);
    if(k&&s)scene.points.push(["P",p]);
    return {scene,title:"Parameter in a direction",caption:"p = "+k+" · A = "+point(a),
      formula:"x+2y+2z=6",
      guide:"The line starts at A and moves s steps along u = "+point(u)+". P marks a unique crossing. "+(k&&!s?"P is A.":""),
      hint:"Check the scalar product of u with the normal. If it vanishes test A directly. Decimals use up to four places.",
      report:"u · n = "+dot(u,n)+". "+(k?"s = "+f(s)+", P = "+point(p)+".":h?"Parallel and disjoint.":"Line contained.")};
  }
  const brace=model==="fp1BridgeStrut";
  const a:V=brace?[0,1,0]:[0,0,0],b:V=brace?[0,2,4]:[1,1+h,2];
  const u:V=brace?[1,0,1]:[1,1,0],v:V=brace?[0,1,1]:[1,1,k];
  const pair=linePair(a,u,b,v);
  const p=brace?walk(a,u,k):pair.p??walk(a,u,dot(from(a,b),u)/dot(u,u));
  const q=brace?walk(b,v,h):pair.q??b;
  const d=from(p,q),square=dot(d,d),scene:Scene={points:[["P",p]],segments:[]};
  if(square>1e-12){
    scene.points.push(["Q",q]);scene.segments.push([p,q,"second"]);
  }
  for(const [z,w] of [[p,u],[q,v]]){
    const span=3.2/length3(w);scene.segments.push([walk(z,w,-span),walk(z,w,span),"line"]);
  }
  return {scene,title:brace?"Brace between rails":"Moving between cases",
    caption:brace?"s = "+k+" · t = "+h:"p = "+k+" · v = "+point(v),
    formula:brace?"\\overrightarrow{PQ}\\cdot\\mathbf u=\\overrightarrow{PQ}\\cdot\\mathbf v=0":"\\mathbf n=\\mathbf u\\times\\mathbf v",
    guide:"The lines pass through A = "+point(a)+" along u = "+point(u)+" and B = "+point(b)+" along v = "+point(v)+". "+
      (brace?"P and Q take s and t steps from A and B.":square>1e-12?"PQ shows one shortest join.":"P and Q coincide."),
    hint:brace?"Only a pair with both dot products zero gives the shortest brace.":"For parallel directions measure from B to the other line. Otherwise project the join onto the common normal.",
    report:(brace?"PQ · u = "+dot(d,u)+", PQ · v = "+dot(d,v)+".":"Lines are "+pair.kind+".")+" Squared length = "+f(square)+"."};
}
function lab(key:FP1MixedVectorsModel,title:string,step:string,flag:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[step,-3,3,1],key==="fp1BridgeStrut"?[flag,-2,2,1]:[flag,0,1,1],["View",0,2,1]],guide,
    result:v=>mixedTrial(key,v).report};
}
export const fp1MixedVectorsLabs:Record<FP1MixedVectorsModel,Activity>={
  fp1SurveyPanel:lab("fp1SurveyPanel","Survey a triangular panel","x","Double AC",[
    "Build a normal from AB and AC.","Extend the edge AC and compare the plane.","Test when a moving sensor reaches the plane."
  ]),
  fp1ThreeSheets:lab("fp1ThreeSheets","Cut a shared line","constant","Use x − z",[
    "Read the two planes that define the line.","Change the third plane constant.","Change its normal and test every intersection type."
  ]),
  fp1InspectionBeam:lab("fp1InspectionBeam","Adjust a beam","slope","Raise A",[
    "Set the slope to zero.","Move the start between two heights.","Use a non-zero slope and verify a unique crossing."
  ]),
  fp1BridgeStrut:lab("fp1BridgeStrut","Fit the shortest brace","s","t",[
    "Place the two joints independently.","Check both right angles.","Read the exact distance from the squared length."
  ]),
  fp1RailFamily:lab("fp1RailFamily","Switch the distance method","coefficient","Shift B along y",[
    "Track the shared direction as the coefficient approaches zero.","Move the second line sideways.","Check the product before dividing by its length."
  ])
};
export const isFP1MixedVectorsModel=(key:string):key is FP1MixedVectorsModel=>Object.hasOwn(fp1MixedVectorsLabs,key);
