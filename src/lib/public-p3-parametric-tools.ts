import type {Activity} from "./public-activities";
import type {CurvePoint} from "./public-p3-implicit-tools";
import {slopeRead as read} from "./public-p3-elementary-derivatives-tools";

export type P3ParametricModel="p3TimeCrossing"|"p3VelocityRatio"|"p3ParamExp"|"p3ParamEllipse"|"p3TwoVisits";
const clean=(v:number)=>Math.abs(v)<1e-10?0:v;

export function parametricTrial(model:P3ParametricModel,values:number[]){
  const time=model==="p3TimeCrossing",ratio=model==="p3VelocityRatio",exp=model==="p3ParamExp",
    ellipse=model==="p3ParamEllipse",repeat=model==="p3TwoVisits";
  const [probe,i,j,view]=values,t=time?probe/2:ellipse?probe*Math.PI/12:probe/4;
  const k=i?-1:1,m=i+1;
  const param=(v:number):CurvePoint=>time?[v-2,0]:ratio?[v*v-1,2*k*v]:
    exp?[Math.exp(v),Math.exp(k*2*v)]:ellipse?[3*Math.cos(v),m*Math.sin(v)]:[v*v-1,m*v*(v*v-1)];
  const velocity=(v:number):CurvePoint=>time?[1,0]:ratio?[2*v,2*k]:
    exp?[Math.exp(v),2*k*Math.exp(k*2*v)]:ellipse?[-3*Math.sin(v),m*Math.cos(v)]:[2*v,m*(3*v*v-1)];
  const [x,y]=param(t).map(clean),[a,b]=velocity(t),dx=clean(a),dy=clean(b);
  const slope=dx===0?null:dy/dx,normal=dy===0?null:-dx/dy;
  const arrival=2+i,other:CurvePoint=[0,(t-arrival)*(j+1)];
  const same=time&&t===2&&t===arrival;
  const expression=time?"P=(t-2,0),\\ Q=(0,"+(j?"2":"")+"(t-"+arrival+"))":
    ratio?"x=t^2-1,\\ y="+(i?"-":"")+"2t":exp?"x=e^t,\\ y=e^{"+2*k+"t}":
    ellipse?"x=3\\cos t,\\ y="+(i?"2":"")+"\\sin t":"x=t^2-1,\\ y="+(i?"2":"")+"t(t^2-1)";
  const formula=time?"t_P=2,\\quad t_Q="+arrival:ratio?"x'=2t,\\quad y'="+2*k:
    exp?"x'=e^t,\\quad y'="+2*k+"e^{"+2*k+"t}":ellipse?"x'=-3\\sin t,\\quad y'="+(i?"2":"")+"\\cos t":
    "x'=2t,\\quad y'="+(i?"2(3t^2-1)":"3t^2-1");
  const title=time?"Same place at the same time?":ratio?"Compare the two rates":exp?"Change the exponential rate":
    ellipse?"Identify the tangent direction":"Find both visits to the origin";
  const caption=time?"t = "+t+" · separation "+read(Math.hypot(x,other[1])):"t = "+read(t)+(ellipse?" rad":"")+" · ("+read(x)+", "+read(y)+")";
  const label=time?same?"Together at the crossing":"P at ("+x+", 0) · Q at (0, "+other[1]+")":
    slope===null?"Vertical tangent":dy===0?"Horizontal tangent":"Gradient = "+read(slope);
  const report=time?label+". "+(arrival===2?"Meeting time 2.":"Different arrival times."):
    label+". Rates ("+read(dx)+", "+read(dy)+"). "+(normal===null?"Vertical normal.":"Normal gradient "+read(normal)+".");
  const hint=time?"Compare when each moving point reaches the origin. Both coordinates must agree at one shared time.":
    repeat?"At t equal to minus one and plus one both coordinates vanish. Inspect the two velocity vectors to recover both tangents.":
    ellipse?"A zero horizontal rate and non-zero vertical rate give a vertical tangent. Reverse the roles for a horizontal tangent.":
    "Differentiate both coordinates at the same parameter. The vertical rate divided by the non-zero horizontal rate gives the slope.";
  return {time,ratio,exp,ellipse,repeat,probe,i,j,view,t,k,m,param,velocity,x,y,dx,dy,slope,normal,arrival,other,same,
    title,expression,formula,caption,label,report,hint};
}
function lab(model:P3ParametricModel,title:string,field:Activity["fields"][number],option:string,guide:Activity["guide"]):Activity{
  return {title,fields:[field,[option,0,1,1],[model==="p3TimeCrossing"?"Double Q speed":"Normal",0,1,1],["View",0,2,1]],guide,
    result:v=>parametricTrial(model,v).report};
}
export const p3ParametricLabs:Record<P3ParametricModel,Activity>={
  p3TimeCrossing:lab("p3TimeCrossing","Compare paths and timing",["Half steps",0,8,1],"Delay Q",[
    "Move both points to their crossing.","Delay one arrival.","Double the speed of Q and compare the timing."
  ]),
  p3VelocityRatio:lab("p3VelocityRatio","Read a signed rate ratio",["Quarter steps",-8,8,1],"Reverse y",[
    "Read the direction arrow.","Reverse the vertical coordinate.","Move through a zero horizontal rate."
  ]),
  p3ParamExp:lab("p3ParamExp","Use exponential coordinates",["Quarter steps",-3,3,1],"Reverse exponent",[
    "Find the common point at zero.","Reverse one exponent.","Compare the two slopes there."
  ]),
  p3ParamEllipse:lab("p3ParamEllipse","Find special directions",["Steps of π/12",0,24,1],"Double height",[
    "Locate horizontal tangents.","Compare with zero horizontal velocity.","Trace one complete turn."
  ]),
  p3TwoVisits:lab("p3TwoVisits","Separate branches at a crossing",["Quarter steps",-6,6,1],"Double y",[
    "Find the first visit to the origin.","Trace the loop until the second visit.","Compare the gradients and normals."
  ])
};
export const isP3ParametricModel=(key:string):key is P3ParametricModel=>Object.hasOwn(p3ParametricLabs,key);
