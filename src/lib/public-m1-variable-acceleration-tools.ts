import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1VariableAccelerationModel="m1CubicPath"|"m1VelocitySlope"|"m1RecoverVelocity"|"m1RecoverPosition"|"m1TurningAreas";

export function variableTrial(model:M1VariableAccelerationModel,values:number[]){
  const [probe,i,j,view]=values,t=probe/4,curve=model==="m1CubicPath",slope=model==="m1VelocitySlope",
    recover=model==="m1RecoverVelocity",both=model==="m1RecoverPosition",travel=model==="m1TurningAreas";
  const sign=(travel?i:j)?-1:1,k=i?0:3,b=(travel?j:i)?0:1,u=both?(i?-2:1):(i?3:0),s0=j?-4:3;
  const pos=(x:number)=>curve?sign*((x-2)**3-k*(x-2)):both?s0+u*x+x**3/3:
    recover?u*x+sign*(x**3/3-2*x*x):sign*(x**3/3-2*x*x+(4-b)*x);
  const vel=(x:number)=>curve?sign*(3*(x-2)**2-k):both?u+x*x:
    recover?u+sign*(x*x-4*x):sign*((x-2)**2-b);
  const acc=(x:number)=>curve?sign*6*(x-2):both?2*x:sign*2*(x-2);
  const trace=curve||both?pos:recover?acc:vel,position=pos(t),v=vel(t),a=acc(t);
  const breaks=travel&&b?[1,3]:[2],bounds=[0,...breaks.filter(x=>x<t),t];
  const areas=(travel||recover)&&t?bounds.slice(1).map((to,n)=>({from:bounds[n],to})):undefined;
  const distance=travel?areas?.reduce((d,{from,to})=>d+Math.abs(pos(to)-pos(from)),0)??0:null;
  const displacement=position-pos(0),gradient=curve||both?v:slope?a:undefined;
  const signed=(s:string)=>sign<0?"-\\left("+s+"\\right)":s;
  const formula=curve?"s="+signed("(t-2)^3"+(k?"-3(t-2)":"")):
    both?"a=2t,\\quad v(0)="+u+",\\quad s(0)="+s0:
    recover?"a="+signed("2t-4")+",\\quad v(0)="+u:"v="+signed("(t-2)^2"+(b?"-1":""));
  const title=(curve||both?"Position (m)":recover?"Acceleration (m/s²)":"Velocity (m/s)")+" against time (s)";
  const caption="t = "+t+" s · "+(curve||both?"s = "+f(position)+" m":"v = "+f(v)+" m/s");
  const report=caption+". "+(curve?"Velocity = "+f(v)+" m/s. Acceleration = "+a+" m/s².":
    slope?"Acceleration = "+a+" m/s². Speed = "+f(Math.abs(v))+" m/s.":
    recover?"Velocity change = "+f(v-u)+" m/s. Initial velocity = "+u+" m/s.":
    both?"Velocity = "+f(v)+" m/s. Displacement = "+f(displacement)+" m.":
    "Displacement = "+f(displacement)+" m. Distance = "+f(distance!)+" m.");
  const guide=curve?"The dashed tangent gives velocity. Compare a horizontal tangent at a turn with one where motion continues.":
    slope?"The dashed tangent gives acceleration. Watch the speed while the graph is below zero.":
    recover?"Shaded area gives change in velocity. Change the initial velocity and see what happens to the shading.":
    both?"Read position on the curve and velocity from its tangent. Change the two initial values separately.":
    "The shaded bands give signed displacement. Compare crossing the axis with just touching it.";
  const hint=curve?"A particle reverses only if the derivative changes sign. A zero derivative alone shows instantaneous rest.":
    slope?"The gradient can be zero at a non-zero velocity. Speed increases when velocity and acceleration have the same non-zero sign.":
    recover?"Add the signed area to the initial velocity. Negative acceleration can make a particle moving left speed up.":
    both?"Integrating twice introduces two constants. The initial velocity changes the slope and the initial position shifts the whole curve.":
    "Keep the signs for displacement. Add magnitudes between successive reversals for total distance.";
  return {probe,view,t,end:4,pos,vel,acc,trace,position,v,a,displacement,distance,gradient,areas,formula,title,caption,report,
    guide:guide+" Readings use SI units and up to three decimal places.",hint,
    low:both||curve?-8:-4,high:both?32:curve?8:4,left:both?-8:-16,right:both?32:recover?24:16};
}
function lab(model:M1VariableAccelerationModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Clock step",0,16,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>variableTrial(model,v).report};
}
export const m1VariableAccelerationLabs:Record<M1VariableAccelerationModel,Activity>={
  m1CubicPath:lab("m1CubicPath","Follow the tangent","Remove linear term","Reflect position",[
    "Stop at a horizontal tangent.","Remove the linear term.","Check the direction before and after each rest."
  ]),
  m1VelocitySlope:lab("m1VelocitySlope","Measure changing acceleration","Touch zero","Reflect velocity",[
    "Find a point where acceleration vanishes.","Compare speed with velocity.","Reflect the graph and predict the new gradient."
  ]),
  m1RecoverVelocity:lab("m1RecoverVelocity","Integrate acceleration","Start at 3 m/s","Reflect acceleration",[
    "Measure the change in velocity.","Change the starting velocity.","Predict when the two shaded areas will cancel."
  ]),
  m1RecoverPosition:lab("m1RecoverPosition","Choose two initial conditions","Start at −2 m/s","Start at −4 m",[
    "Choose an initial position.","Change the initial velocity.","Decide which setting changes displacement after four seconds."
  ]),
  m1TurningAreas:lab("m1TurningAreas","Separate forward and reverse travel","Reflect motion","Touch without turning",[
    "Move beyond both zeroes.","Compare displacement with distance.","Replace two crossings by a single contact with the axis."
  ])
};
export const isM1VariableAccelerationModel=(key:string):key is M1VariableAccelerationModel=>Object.hasOwn(m1VariableAccelerationLabs,key);
