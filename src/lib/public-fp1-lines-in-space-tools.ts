import type {Activity} from "./public-activities";
import {linePair} from "./public-fp1-space";
import {plus,times,walk,from,length3,point,display,type V,type Scene} from "./public-p3-space";

export type FP1SpaceLinesModel="fp1LineWalk"|"fp1LineTest"|"fp1LineOverlap"|"fp1LineMeeting"|"fp1LineSkew";
export function spaceLineTrial(model:FP1SpaceLinesModel,values:number[]){
  const [,step,flag]=values,k=step-3,one=model==="fp1LineWalk",target=model==="fp1LineTest",
    aligned=model==="fp1LineOverlap",meeting=model==="fp1LineMeeting",skew=model==="fp1LineSkew";
  const a:V=one?[1,-1,2]:target?[-2,2,1]:aligned?[1,0,-1]:[1,-1,0];
  const u:V=one?times(flag?-1:1,[2,1,-1]):target?[1,0,2]:aligned?[1,2,1]:[1,1,1];
  const b:V=target?[0,2+flag,5]:aligned?[-1,-4,-3+k]:[3,3,skew?1+k:1];
  const v:V=aligned?times(flag?-2:2,u):[0,2,skew&&flag?1:-1];
  const s=skew?2:aligned?-2:k,t=meeting&&flag?1:-1;
  const p=walk(a,u,s),q=target||aligned?b:walk(b,v,t),equal=length3(from(p,q))===0;
  const pair=linePair(a,u,b,v);
  const title=one?"A point on a line":target?"Membership test":aligned?"Same line or different?":meeting?"Independent parameters":"A crossing in the xy-view";
  const formula=one||target?"\\mathbf r=\\mathbf a+s\\mathbf u":"\\mathbf a+s\\mathbf u=\\mathbf b+t\\mathbf v";
  const caption=aligned?"Vertical offset = "+k:skew?"Lift = "+k+" · s = 2, t = −1":meeting?"s = "+s+" · t = "+t:"s = "+s+" · P = "+point(p);
  const scene:Scene={points:[],segments:[[walk(a,u,-3.4),walk(a,u,3.4),"line"]]};
  if(one||target){
    if(s)scene.points.push(["A",a]);
    scene.points.push(["P",p]);
    scene.segments.push([a,plus(a,u),"arrow"]);
    if(target&&!equal){
      scene.points.push(["B",b]);
      scene.segments.push([p,b,"guide"]);
    }
  }else{
    scene.segments.push([walk(b,v,aligned?-1:-1.65),walk(b,v,aligned?1.8:1.65),"edge"]);
    if(aligned){
      scene.points.push(["A",a],["B",b]);
      scene.segments.push([a,plus(a,u),"arrow"],[b,plus(b,v),"second"]);
    }else{
      scene.points.push(["P",p]);
      if(!equal){
        scene.points.push(["Q",q]);
        scene.segments.push([p,q,"guide"]);
      }
    }
  }
  const input="A = "+point(a)+", u = "+point(u)+". ";
  const guide=input+(one||target?"P starts at A and moves s steps along u. "+(s?"":"P is at A. ")+
    (target?"The target is B = "+point(b)+". "+(equal?"P is at B.":""):"The arrow shows one step."):
    "B = "+point(b)+", v = "+point(v)+". "+(aligned?"Compare the lines from A along u and from B along v.":
    "P moves from A by s steps along u. Q moves from B by t steps along v. "+(equal?"P and Q coincide.":"")));
  const hint=one?"Changing the sign of both the direction and the parameter preserves the point.":
    target?"The y-coordinate stays at 2 on this line. Check x, y and z using the same parameter.":
    aligned?"The directions are multiples. Check whether the displacement from A to B is also a multiple of u.":
    meeting?"First match x. Now use the second line to match y and check the remaining coordinate.":
    "The two directions are not parallel. Only s = 2 and t = −1 can match x and y, so compare the heights.";
  const report=one?"P = "+point(p)+". Distance from A = "+display(length3(from(a,p)))+".":
    target?"P = "+point(p)+". "+(equal?"Target reached.":flag?"B lies off the line.":"Try another value of s."):
    aligned?"AB = "+point(from(a,b))+". Lines are "+pair.kind+".":
    meeting?"P = "+point(p)+", Q = "+point(q)+". "+(equal?"Same point.":"Different points for these parameters."):
    "Vertical gap = "+Math.abs(p[2]-q[2])+". Lines are "+pair.kind+".";
  return {a,u,b,v,s,t,p,q,equal,pair,scene,title,formula,caption,guide,hint,report};
}
function lab(key:FP1SpaceLinesModel,title:string,step:string,flag:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[step,0,6,1],[flag,0,1,1],["View",0,2,1]],guide,
    result:v=>spaceLineTrial(key,v).report};
}
export const fp1SpaceLinesLabs:Record<FP1SpaceLinesModel,Activity>={
  fp1LineWalk:lab("fp1LineWalk","Travel from a known point","parameter","Reverse direction",[
    "Locate A at parameter zero.","Change the parameter by one.","Reverse the direction and find the same point again."
  ]),
  fp1LineTest:lab("fp1LineTest","Check every coordinate","parameter","Raise target y",[
    "Use the x-coordinate to predict the parameter.","Check the other two coordinates.","Shift the target and explain why the answer changes."
  ]),
  fp1LineOverlap:lab("fp1LineOverlap","Compare parallel lines","offset","Reverse second direction",[
    "Compare the two direction vectors.","Move B onto the first line.","Reverse the second direction and check the classification."
  ]),
  fp1LineMeeting:lab("fp1LineMeeting","Meet at different parameters","first parameter","Use t = 1",[
    "Track P and Q on separate lines.","Use their x-coordinates to choose s.","Compare y and z with each setting of t."
  ]),
  fp1LineSkew:lab("fp1LineSkew","Test a crossing in projection","lift","Reverse z of v",[
    "Find the pair with matching x and y.","Use the lift to align z as well.","Change the slope and locate the new crossing."
  ])
};
export const isFP1SpaceLinesModel=(key:string):key is FP1SpaceLinesModel=>Object.hasOwn(fp1SpaceLinesLabs,key);
