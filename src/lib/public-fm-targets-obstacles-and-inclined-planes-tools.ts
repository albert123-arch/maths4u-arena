import {storyLabs} from "./public-fm-story";
import {flight} from "./public-fm-projectile";
import {motionValue as f} from "./public-m1-motion";

function course(kind:"wall"|"roof"|"speed"|"slope"|"angle",i:number,j:number){
  const incline=kind==="slope",roof=kind==="roof",k=i?2:1,S=i?400:320;
  const ux=kind==="speed"?Math.sqrt(S/2):kind==="angle"?20/Math.hypot(1,k):10;
  const uy=kind==="speed"?ux:kind==="angle"?k*ux:incline&&j?20:15;
  const h=incline||kind==="angle"?0:2;
  const d=flight(ux,uy,h);
  const m=i?.5:.25;
  const left=incline?0:roof?8:kind==="angle"?20:kind==="speed"?24:i?16:10;
  const right=roof?(i?20:24):incline?d.end.x:left;
  const W=roof?(j?9:10):kind==="wall"?(j?12:11):kind==="angle"?(j?12:10):j?9:8;
  const surface=(x:number)=>incline?m*x:W;
  const gap=(x:number)=>d.atX(x).y-surface(x);
  const minGap=Math.min(gap(left),gap(right));
  const hit=incline||minGap<=1e-8;
  const finish=incline?(uy-m*ux)/5:!hit?d.duration:gap(left)<=1e-8?left/ux:d.timesAt(W).at(-1)!;
  const at=(n:number)=>d.atTime(finish*n/16);
  const end=at(16);
  const label=incline?"Lands on slope":!hit?"Clears obstacle":roof?"Touches roof":Math.abs(minGap)<1e-8?"Touches top":"Hits face";
  const title={wall:"A narrow wall",roof:"Across a flat roof",speed:"A fixed launch angle",slope:"Land on an incline",angle:"A fixed launch speed"}[kind];
  const data=incline?"Plane y = "+m+"x. Launch ("+ux+", "+uy+") m/s.":
    (roof?"Roof from x = 8 to "+right+" m.":"Wall at x = "+left+" m.")+" Height "+W+" m. "+
    (kind==="speed"?"Launch at 45° with speed squared "+S+" m²/s².":kind==="angle"?"Speed 20 m/s, launch slope "+k+".":"Launch (10, 15) m/s.");
  const guide=data+" Start at height "+h+" m, g = 10 m/s². The moving point stops at first contact. The dotted curve ignores the obstacle.";
  const tip=incline?"Subtract plane height from projectile height. Ignore the release root and confirm a positive gap before the second root.":
    "Test the predicted height minus the obstacle height. A zero gap means contact. For a flat roof the minimum of this downward-opening parabola is at one of the ends.";
  const report=label+". First contact at x = "+f(end.x)+" m, t = "+f(finish)+" s."+
    (incline?" Distance along plane = "+f(Math.hypot(end.x,end.y))+" m.":" Predicted minimum gap = "+f(minGap)+" m.");
  const rows=(incline?[end.x/2,end.x]:roof?[left,right]:[left]).map(x=>[f(x),f(d.atX(x).y),f(surface(x)),f(gap(x))]);
  return {d,m,left,right,W,roof,incline,hit,at,end,finish,gap,surface,minGap,label,title,guide,tip,report,rows,
    formula:incline?"y-mx=(u_y-mu_x)t-5t^2":"G(x)=h+\\frac{u_yx}{u_x}-5\\left(\\frac{x}{u_x}\\right)^2-W",
    columns:["x","Path","Surface","Gap"],caption:"Predictions ignoring contact, in metres"};
}

export type FMFlightTargetsModel="fmFlightTargetsWall"|"fmFlightTargetsRoof"|"fmFlightTargetsSpeed"|"fmFlightTargetsPlane"|"fmFlightTargetsAngles";
export function targetTrial(model:FMFlightTargetsModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmFlightTargetsWall")return course("wall",i,j);
  if(model==="fmFlightTargetsRoof")return course("roof",i,j);
  if(model==="fmFlightTargetsSpeed")return course("speed",i,j);
  if(model==="fmFlightTargetsPlane")return course("slope",i,j);
  return course("angle",i,j);
}

const lab=storyLabs(targetTrial,"Flight progress");
export const fmFlightTargetsLabs={
  fmFlightTargetsWall:lab("fmFlightTargetsWall","Test a wall height","Move wall to 16 m","Raise wall to 12 m"),
  fmFlightTargetsRoof:lab("fmFlightTargetsRoof","Check both ends of a roof","End roof at 20 m","Lower roof to 9 m"),
  fmFlightTargetsSpeed:lab("fmFlightTargetsSpeed","Test the threshold speed","Set speed to 20 m/s","Raise wall to 9 m"),
  fmFlightTargetsPlane:lab("fmFlightTargetsPlane","Measure a landing along a slope","Set plane slope to 0.5","Use 20 m/s upwards"),
  fmFlightTargetsAngles:lab("fmFlightTargetsAngles","Choose an admissible direction","Set launch slope to 2","Raise wall to 12 m")
};
export const isFMFlightTargetsModel=(key:string):key is FMFlightTargetsModel=>Object.hasOwn(fmFlightTargetsLabs,key);
