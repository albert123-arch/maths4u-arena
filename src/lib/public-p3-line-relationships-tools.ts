import type {Activity} from "./public-activities";
import {col,display,from,origin as O,plus,point,times,walk,type Scene,type V} from "./public-p3-space";

export type P3LineRelationshipsModel="p3SharedDirection"|"p3CommonPoint"|"p3FalseCross"|"p3CoordinatePair"|"p3CuboidLines";

// Each model uses small integer coordinates. Solve the first independent pair
// of equations and retain both candidate points for the remaining check.
function compare(a:V,d:V,b:V,e:V){
  const gap=from(a,b);
  for(const [u,v] of [[0,1],[0,2],[1,2]]){
    const det=d[v]*e[u]-d[u]*e[v];
    if(!det)continue;
    const s=(gap[v]*e[u]-gap[u]*e[v])/det,t=(gap[v]*d[u]-gap[u]*d[v])/det;
    const p=walk(a,d,s),q=walk(b,e,t);
    const match=p.every((x,k)=>Math.abs(x-q[k])<1e-9);
    return {kind:match?"Intersecting":"Skew",s,t,p,q,axes:"xyz"[u]+" and "+"xyz"[v]};
  }
  const axis=d.findIndex(x=>x!==0);
  const same=gap.every((x,k)=>x*d[axis]===gap[axis]*d[k]);
  return {kind:same?"Coincident":"Parallel and distinct"};
}

export function relationshipTrial(model:P3LineRelationshipsModel,values:number[]){
  const [turn,i,j,view]=values,parallel=model==="p3SharedDirection",meet=model==="p3CommonPoint",
    falseCross=model==="p3FalseCross",axes=model==="p3CoordinatePair",box=model==="p3CuboidLines";
  const a:V=parallel?[1,-1,0]:axes||box?O:[1,0,1];
  const d:V=parallel?[1,2,-1]:axes?[1,2,1]:box?[4,0,0]:[2,1,1];
  const b:V=parallel?[2,1,i?-1:2]:axes?[0,i,4+2*j]:box?i?[0,3,2*j]:[4,0,2*j]:[4,-1,3+(falseCross?i*(j?2:1):0)];
  const e:V=parallel?times(j?-2:2,d):axes?[1,2,-1]:box?i?d:[0,3,0]:times(meet?(i?-1:1)*(j?2:1):1,[1,-2,1]);
  const match=compare(a,d,b,e),{kind}=match;
  const scene:Scene={points:[],segments:[]};
  if(box){
    const x:V=[4,0,0],y:V=[0,3,0],z:V=[0,0,2],xy=plus(x,y),yz=plus(y,z),xz=plus(x,z),xyz=plus(xy,z);
    const base=[O,x,xy,y],top=[z,xz,xyz,yz];
    scene.faces=[base,top];
    base.forEach((p,n)=>scene.segments.push([p,base[(n+1)%4],"edge"],[top[n],top[(n+1)%4],"edge"],[p,top[n],"edge"]));
    scene.points=[["A",O],["B",x],["D",plus(b,e)]];
    if(i||j)scene.points.push(["C",b]);
    scene.segments.push([a,x,"arrow"],[b,plus(b,e),"second"]);
  }else{
    scene.points=[["A",a],["B",b]];
    const lo=axes?-.5:-1.4,hi=axes?3.6:1.8;
    const second=times(1/Math.max(1,Math.abs(e[0])),e);
    scene.segments.push([walk(a,d,lo),walk(a,d,hi),"line"],[walk(b,second,lo),walk(b,second,hi),"edge"],
      [a,walk(a,d,.7),"arrow"],[b,walk(b,second,.7),"second"]);
    if(match.p&&match.q){
      scene.points.push(["P",match.p]);
      if(kind==="Skew"){
        scene.points.push(["Q",match.q]);
        scene.segments.push([match.p,match.q,"guide"]);
      }
    }
  }
  const first="\\mathbf r="+col(a)+"+s"+col(d),second="\\mathbf r="+col(b)+"+t"+col(e);
  const title=parallel?"One line or two?":meet?"Match independent parameters":falseCross?"Check the third coordinate":
    axes?"Choose independent equations":"Extend two cuboid edges";
  const hint=parallel?"After comparing the directions, test the displacement from A to B against the first direction.":
    meet?"The same point can use different values of s and t. Reversing or scaling a step changes the parameter.":
    falseCross?"The x and y equations agree at P and the candidate on the other line. Check the heights before claiming an intersection.":
    axes?"Both directions have the same x and y entries. Solve with x and z, then test y.":
    "Follow AB and the other highlighted edge as whole lines. When both start or end at B, that vertex is their intersection.";
  const evidence=match.p&&match.q?"Use "+match.axes+". s = "+display(match.s)+", t = "+display(match.t)+". "+
    (kind==="Intersecting"?"Common point "+point(match.p)+".":"Candidates "+point(match.p)+" and "+point(match.q)+"."):
    "Displacement between starts = "+point(from(a,b))+".";
  const report=kind+". "+evidence;
  return {turn,i,j,view,a,b,d,e,match,kind,scene,first,second,title,hint,report};
}
function lab(model:P3LineRelationshipsModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,
    result:v=>relationshipTrial(model,v).report};
}
export const p3LineRelationshipsLabs:Record<P3LineRelationshipsModel,Activity>={
  p3SharedDirection:lab("p3SharedDirection","Check a parallel pair","Move B onto line","Reverse step",[
    "Compare the direction columns.","Check whether B is on the first line.","Reverse the second direction and repeat."
  ]),
  p3CommonPoint:lab("p3CommonPoint","Find a common point","Reverse step","Double step",[
    "Use different letters for the parameters.","Find the point P.","Change the second step and compare the new parameter."
  ]),
  p3FalseCross:lab("p3FalseCross","Check a projected crossing","Raise B","Larger lift",[
    "Solve using x and y.","Lift the second line.","Turn the view and compare both z values."
  ]),
  p3CoordinatePair:lab("p3CoordinatePair","Choose two useful equations","Shift y","Raise B",[
    "Inspect the direction columns.","Solve the x and z equations.","Shift the second line and check the remaining coordinate."
  ]),
  p3CuboidLines:lab("p3CuboidLines","Choose two edges","Along x","Top face",[
    "Start with the two highlighted edges.","Move the second edge to the upper face.","Change its direction and classify the new pair."
  ])
};
export const isP3LineRelationshipsModel=(key:string):key is P3LineRelationshipsModel=>Object.hasOwn(p3LineRelationshipsLabs,key);
