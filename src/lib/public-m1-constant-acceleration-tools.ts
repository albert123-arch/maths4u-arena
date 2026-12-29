import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1ConstantAccelerationModel="m1UniformV"|"m1UniformS"|"m1Braking"|"m1Vertical"|"m1HeightTimes";

export function accelerationTrial(model:M1ConstantAccelerationModel,values:number[]){
  const [probe,i,j,view]=values,velocity=model==="m1UniformV",displace=model==="m1UniformS",
    brake=model==="m1Braking",flight=model==="m1Vertical",times=model==="m1HeightTimes";
  const vertical=flight||times,up=flight&&j?-1:1,h0=times&&i?35:0;
  const u=vertical?up*(flight&&!i?20:30):brake?(i?18:12):i?(velocity?-4:0):4;
  const a=vertical?-10*up:brake?(j?-6:-3):j?-2:2;
  const peak=vertical?-u/a:0,top=h0+5*peak**2;
  const end=vertical?peak+Math.sqrt(top/5):brake?-u/a:6;
  const t=probe*end/12,vel=(q:number)=>u+a*q,pos=(q:number)=>u*q+a*q*q/2;
  const height=(q:number)=>h0+up*pos(q),s=pos(t),v=vel(t);
  const goal=times&&!j?25:0,delta=times?Math.sqrt((top-goal)/5):0;
  const candidates=times?[peak-delta,peak+delta]:[],valid=candidates.filter(k=>k>=0&&k<=end);
  const trace=displace?pos:vel;
  const formula="u="+u+"\\,\\mathrm{m\\,s^{-1}},\\quad a="+a+"\\,\\mathrm{m\\,s^{-2}}";
  const title=vertical?"Height (m) against time (s)":displace?"Displacement (m) against time (s)":"Velocity (m/s) against time (s)";
  const caption="t = "+f(t)+" s · "+(vertical?"h = "+f(height(t))+" m":"s = "+f(s)+" m")+" · v = "+f(v)+" m/s";
  const report=caption+". "+(times?"Target "+goal+" m. Valid times: "+valid.map(q=>f(q)+" s").join(" and ")+
    (candidates[0]<0?". Reject "+f(candidates[0])+" s before release.":"."):
    flight?"Peak at "+f(peak)+" s. Displacement = "+f(s)+" m.":brake?"Stop at "+end+" s. Distance = "+f(pos(end))+" m.":
    "Change in velocity = "+f(v-u)+" m/s.");
  const guide=velocity?"Compare the initial velocity with the gradient. The upper track starts at the origin.":
    displace?"The dashed line gives displacement at the initial velocity without acceleration.":
    brake?"The graph ends at rest. Change the initial speed and the braking rate separately.":
    flight?"The arrow follows the actual motion. The chosen positive direction is "+(j?"down.":"up.")+" Height is measured above ground.":
    "The rings mark times at the target height of "+goal+" m. Time starts at release and ends at first landing.";
  const hint=velocity?"The gradient is constant even when velocity passes through zero. Increasing speed depends on both signs.":
    displace?"Subtract the dashed reading from the curve. The difference is half the acceleration multiplied by time squared.":
    brake?"With final speed zero the stopping distance equals initial speed squared divided by twice the braking rate.":
    flight?"Velocity vanishes at the top. Acceleration remains ten metres per second squared downwards throughout the flight.":
    "A height equation can have two roots. Keep every one within the modelled flight, including an endpoint if it is requested.";
  return {probe,i,j,view,velocity,displace,brake,flight,times,vertical,up,h0,u,a,peak,top,end,t,vel,pos,height,s,v,
    goal,candidates,valid,trace,formula,title,caption,report,guide:guide+" Values use up to three decimal places.",hint,
    position:s,left:brake?0:-60,right:60,low:displace?-40:brake?0:-16,high:displace?60:brake?20:16,
    second:displace?(q:number)=>q*u:undefined};
}
function lab(model:M1ConstantAccelerationModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Clock step",0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>accelerationTrial(model,v).report};
}
export const m1ConstantAccelerationLabs:Record<M1ConstantAccelerationModel,Activity>={
  m1UniformV:lab("m1UniformV","Read the change in velocity","Start left","Negative acceleration",[
    "Choose a starting direction.","Reverse the acceleration.","Check the velocity when the graph crosses the time axis."
  ]),
  m1UniformS:lab("m1UniformS","Isolate the acceleration term","Start at rest","Negative acceleration",[
    "Compare with a constant velocity.","Reverse the acceleration.","Check the effect of doubling the elapsed time."
  ]),
  m1Braking:lab("m1Braking","Compare braking distances","Faster start","Harder braking",[
    "Find the stopping time.","Increase the initial speed.","Double the braking rate and compare stopping distances."
  ]),
  m1Vertical:lab("m1Vertical","Trace a vertical launch","Faster launch","Positive down",[
    "Stop at the highest point.","Reverse the positive direction.","Check the signs on the two halves of the flight."
  ]),
  m1HeightTimes:lab("m1HeightTimes","Check height roots","From platform","Ground target",[
    "Compare the rising and falling times.","Launch from a platform.","Test whether both algebraic roots belong to the flight."
  ])
};
export const isM1ConstantAccelerationModel=(key:string):key is M1ConstantAccelerationModel=>Object.hasOwn(m1ConstantAccelerationLabs,key);
