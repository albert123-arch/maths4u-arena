import type {Activity} from "./public-activities";
import {col,from,point,plus,times,walk,type V,type Scene} from "./public-p3-space";

export type P3VectorLinesModel="p3TravelLine"|"p3JoinPoints"|"p3Membership"|"p3RenameLine"|"p3LimitSegment";

export function lineTrial(model:P3VectorLinesModel,values:number[]){
  const [turn,i,j,view]=values,travel=model==="p3TravelLine",join=model==="p3JoinPoints",
    check=model==="p3Membership",rename=model==="p3RenameLine",segment=model==="p3LimitSegment";
  const t=(j-2)/2;
  const a:V=travel?[1,-2,3]:join?[-1,1,2]:check?[2,1,-1]:rename?[1,0,2]:[2,-1,0];
  const d:V=travel?i?[2,1,-2]:[2,1,2]:join?[4,-2,2]:check?[2,0,-1]:rename?[1,2,-2]:[2,4,2];
  const b=walk(a,d,1);
  const base=i&&(join||rename)?b:a;
  const direction=i&&join?from(b,a):i&&rename?times(-2,d):i&&segment?times(.5,d):d;
  const p=walk(base,direction,t),q:V=check&&i?plus(p,[0,2,0]):p;
  const original=i&&join?1-t:i&&rename?1-2*t:i&&segment?t/2:t;
  const within=original>=0&&original<=1;
  const name=check?"Q":"P",combined=original===0?"A":original===1?"B":"";
  const scene:Scene={points:[],segments:[[walk(a,d,rename?-3.25:-1.25),walk(a,d,rename?3.25:2.25),"line"]]};
  if(segment)scene.segments.push([a,b,"second"]);
  else scene.segments.push([base,plus(base,direction),"second"]);
  if(!check){
    scene.points.push(["A",a],["B",b]);
  }
  if(!combined||check)scene.points.push([name,q]);
  if(check&&i){scene.points.push(["P",p]);scene.segments.push([p,q,"guide"])}
  const formula="\\mathbf r="+col(base)+"+"+(rename&&i?"u":"t")+col(direction);
  const title=travel?"Travel from a point":join?"Join two points in either order":check?"Test the fixed coordinate":
    rename?"Same line, new parameter":"Where does the segment end?";
  const hint=travel?"At zero the position vector gives A. The arrow from A to B is one step. A negative parameter takes you in the opposite direction.":
    join?"Start at either point. Subtract the start from the other point to obtain the direction. Reversing the order exchanges the roles of zero and one.":
    check?"The direction has zero y component, so every point on the line has y = 1. Check that the very same parameter works in all coordinates.":
    rename?"The second rule starts at B with a step of negative twice the original direction. A value of u therefore gives the original parameter t = 1 − 2u.":
    "The highlighted arrow runs from A to B. Halving the step doubles the parameter needed to reach B. The rest of the straight line continues beyond the endpoints.";
  const caption=(check?"Q":combined?"P at "+combined:"P")+" = "+point(q);
  const position=(rename&&i?"u":"t")+" = "+t;
  const extra=check?i?"Q is off the line. P = "+point(p)+".":"Q is on the line.":
    rename?"Original t = "+original+".":segment?(within?"On":"Outside")+" segment AB. B at t = "+(i?2:1)+".":
    "A = "+point(a)+". B = "+point(b)+".";
  const report=position+". "+name+" = "+point(q)+". "+extra;
  return {turn,i,j,view,t,a,b,d,base,direction,p,q,original,within,formula,title,hint,scene,caption,position,report};
}
function lab(model:P3VectorLinesModel,title:string,variant:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[variant,0,1,1],["Step index",0,6,1],["View",0,2,1]],guide,
    result:v=>lineTrial(model,v).report};
}
export const p3VectorLinesLabs:Record<P3VectorLinesModel,Activity>={
  p3TravelLine:lab("p3TravelLine","Follow a moving position","Reverse z step",[
    "Choose zero and locate the starting point.","Try a negative parameter.","Change just the vertical step."
  ]),
  p3JoinPoints:lab("p3JoinPoints","Choose a starting point","Start at B",[
    "Locate A and B at parameters zero and one.","Swap the two ends.","Try a half-step in both directions."
  ]),
  p3Membership:lab("p3Membership","Test a proposed point","Raise y by 2",[
    "Read the y component of the direction.","Check the coordinates of Q.","Move Q off the line and turn the view."
  ]),
  p3RenameLine:lab("p3RenameLine","Change the scale and start","Use u",[
    "Read the position at zero.","Change to the other parameter.","Recover the same point using a different input."
  ]),
  p3LimitSegment:lab("p3LimitSegment","Separate the segment from the line","Halve the step",[
    "Find the input at B.","Halve the step vector.","Compare the new endpoint input with the old one."
  ])
};
export const isP3VectorLinesModel=(key:string):key is P3VectorLinesModel=>Object.hasOwn(p3VectorLinesLabs,key);
