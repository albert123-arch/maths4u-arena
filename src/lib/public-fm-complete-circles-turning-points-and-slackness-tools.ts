import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";
import {verticalArc,degree} from "./public-fm-vertical-arc";

function eventTrial(k:number,kind:"string"|"track"|"wire"|"rod"){
  const r=2,m=1,u2=10*r*k,oneWay=kind==="string"||kind==="track";
  const slow=oneWay?k<=2:k<4;
  const free=oneWay&&k>2&&k<5;
  const approach=!oneWay&&k===4;
  const limiting=oneWay&&k===5;
  const cosine=slow?1-k/2:free?(2-k)/3:approach?Math.cos(178*Math.PI/180):-1;
  const to=Math.acos(cosine),arc=verticalArc(r,m,u2,0,to);
  const duration=approach?Math.sqrt(r/10)*Math.asinh(Math.tan(to/2)):arc.duration;
  const at=(step:number)=>{
    if(!approach){
      const p=arc.at(step);
      if(step===16&&slow)return {...p,v:0,v2:0,vx:0,vy:0,Q:k===2?0:m*10*cosine};
      return step===16&&(free||limiting)?{...p,Q:0}:p;
    }
    const time=duration*step/16;
    return {...arc.point(2*Math.atan(Math.sinh(time*Math.sqrt(10/r)))),time};
  };
  const end=at(16);
  const status=slow?(oneWay&&k===2?"Turns at the side":"Turns back"):free?(kind==="track"?"Leaves track":"String slackens"):
    approach?"Approaches the top":limiting?"Limiting circle":"Completes circle";
  const label={string:"light string",rod:"rigid rod",track:"smooth inside track",wire:"smooth wire through the bead"}[kind];
  const guide="A 1 kg particle starts at the bottom. Radius 2 m, g = 10 m/s², k = "+k+". Constraint: "+label+
    ". The tangent arrow follows velocity and the radial arrow shows the constraint direction. "+
    (approach?"The animation stops at 178°. The particle never reaches the crest in finite time.":"The animation stops at the first change of motion or the crest.");
  const tip="On the graph, V = v²/(gr) and C = Q/(mg). Follow the curves from left to right. Dashed portions extend the formula beyond the physical trial. "+
    (oneWay?"V and C must both stay non-negative. Test what happens on either side of a zero.":"Only V must stay non-negative. A negative C represents an outward force.");
  const formula="V=k-2+2\\cos\\theta,\\quad C=k-2+3\\cos\\theta";
  const report=status+". Shown to "+f(degree(to))+"°. Final shown v² = "+f(end.v2)+" m²/s². Q = "+f(end.Q)+" N.";
  const rows=[0,8,16].map(n=>{const p=at(n);return [f(degree(p.angle))+"°",f(p.v2),f(p.Q),f(p.time)]});
  return {...arc,at,duration,k,kind,oneWay,slow,free,approach,limiting,status,end,guide,tip,formula,report,rows,
    columns:["Angle","v² (m²/s²)","Q (N)","t (s)"],caption:"Points on the physical arc"};
}

export type FMSlackModel="fmSlackTurn"|"fmSlackRelease"|"fmSlackLimit"|"fmSlackRigid"|"fmSlackBorder";
export function loopTrial(model:FMSlackModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmSlackTurn")return eventTrial(i?2:1,j?"track":"string");
  if(model==="fmSlackRelease")return eventTrial(i?4.4:3.5,j?"track":"string");
  if(model==="fmSlackLimit")return eventTrial(i?6:5,j?"track":"string");
  if(model==="fmSlackRigid")return eventTrial(i?4.5:3,j?"wire":"rod");
  return eventTrial(i?5:4,j?"string":"rod");
}

const lab=storyLabs(loopTrial,"Time step");
export const fmSlackLabs={
  fmSlackTurn:lab("fmSlackTurn","Find a turning point","Set k to 2","Use an inside track"),
  fmSlackRelease:lab("fmSlackRelease","Find the slackening angle","Set k to 4.4","Use an inside track"),
  fmSlackLimit:lab("fmSlackLimit","Test the limiting circle","Add one to k","Use an inside track"),
  fmSlackRigid:lab("fmSlackRigid","Allow force reversal","Set k to 4.5","Thread the bead on a wire"),
  fmSlackBorder:lab("fmSlackBorder","Approach the crest","Set k to 5","Replace rod by string")
};
export const isFMSlackModel=(key:string):key is FMSlackModel=>Object.hasOwn(fmSlackLabs,key);
