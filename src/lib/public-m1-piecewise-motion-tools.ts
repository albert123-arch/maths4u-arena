import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1PiecewiseMotionModel="m1CarryState"|"m1CruiseStop"|"m1CloseGap"|"m1LateStart"|"m1RepeatedMeet";

export function piecewiseTrial(model:M1PiecewiseMotionModel,values:number[]){
  const [probe,i,j,view]=values,carry=model==="m1CarryState",cruise=model==="m1CruiseStop",
    gap=model==="m1CloseGap",late=model==="m1LateStart",compare=model==="m1RepeatedMeet";
  const end=late?6:8,t=probe/2,join=carry?(i?4:2):2,delay=i?1:2,cut=j?6:4;
  const rate=i?6:4,other=j?2:-4,maximum=i?10:6,offset=j?7:1-rate;
  const elapsed=(x:number)=>Math.max(0,x-join),moving=(x:number)=>Math.max(0,x-delay);
  const braking=(x:number)=>Math.max(0,x-cut);
  const pos=(x:number)=>carry?Math.min(x,join)**2+2*join*elapsed(x)-(j?elapsed(x)**2/2:0):
    cruise?maximum*(Math.min(2,x)**2/4+elapsed(x)-braking(x)**2/(2*(8-cut))):
    gap?rate*x:late?3*x:x*x;
  const vel=(x:number)=>carry?2*Math.min(x,join)-(j?elapsed(x):0):
    cruise?maximum*(Math.min(x,2)/2-braking(x)/(8-cut)):gap?rate:late?3:2*x;
  const posB=(x:number)=>gap?16+other*x:late?(j?3*moving(x)**2:6*moving(x)):offset+rate*x;
  const velB=(x:number)=>gap?other:late?x<delay?0:j?6*moving(x):6:rate;
  const position=pos(t),v=vel(t),pair=gap||late||compare,otherPosition=pair?posB(t):undefined;
  const delta=posB(t)-position,same=delta===0,stage=carry?t<join?"Accelerating":j?"Acceleration now −1 m/s²":"Cruising":
    t<2?"Accelerating":t<cut?"Cruising":t<8?"Braking":"Stopped";
  const title=cruise?"Velocity (m/s) against time (s)":"Position (m) against time (s)";
  const caption="t = "+t+" s · "+(pair?"A = "+f(position)+" m · B = "+f(posB(t))+" m":"s = "+f(position)+" m · v = "+f(v)+" m/s");
  const formula=carry?"a_1=2,\\quad t_1="+join+",\\quad a_2="+(j?"-1":"0"):
    cruise?"v_{\\max}="+maximum+",\\quad t_{\\mathrm{brake}}="+cut:
    gap?"s_A="+rate+"t,\\quad s_B=16"+(other>0?"+":"")+other+"t":
    late?"s_A=3t,\\quad s_B="+(j?3:6)+"(t-"+delay+")"+(j?"^2":"")+",\\ t\\ge "+delay:
    "s_A=t^2,\\quad s_B="+rate+"t"+(offset>0?"+":"")+offset;
  const report=caption+". "+(pair?"Separation = "+f(Math.abs(delta))+" m. "+(same?"Same position. ":"")+
    (late?"B moving time = "+moving(t)+" s. ":"")+"Velocities: "+f(v)+" and "+f(velB(t))+" m/s.":
    carry?stage+". Join at "+join+" s: "+join**2+" m and "+2*join+" m/s.":
    stage+". Stopping position = "+pos(8)+" m.");
  const guide=carry?"The dashed line continues the first stage. At the join the real path keeps its position and velocity.":
    cruise?"The graph rises for two seconds, levels out, then falls to zero at eight seconds. Compare the three areas.":
    "A is the solid curve and dot. B is the dashed curve and ring. "+(late?"B waits at the origin until "+delay+" s. B’s formula applies from departure. At that instant the reading shows its outgoing velocity.":
    gap?"They travel along parallel tracks. Change B from approaching to moving away from the origin.":
    "Compare the times when the curves intersect with the time when the gradients agree.");
  const hint=carry?"Measure the second stage from the join. A negative acceleration can eventually reverse the motion.":
    cruise?"At a fixed maximum speed, braking later increases the cruise time but requires a larger braking rate.":
    gap?"Subtract the signed velocities to find the rate at which the gap closes.":
    late?"Use the elapsed time since B started. Check any solution against the delay.":
    "A shared position means the two curves cross or touch. Equal velocity means their tangents are parallel.";
  const bounds=[0,...[2,cut].filter(x=>x<t),t];
  return {probe,view,t,end,join,delay,cut,pos,vel,posB,velB,position,v,otherPosition,delta,same,trace:cruise?vel:pos,
    second:pair?posB:carry?(x:number)=>x*x:undefined,areas:cruise&&t?bounds.slice(1).map((to,k)=>({from:bounds[k],to})):undefined,
    left:gap?-16:compare?-8:0,right:late?80:compare?72:64,low:cruise?0:gap?-16:compare?-8:0,high:cruise?12:late?80:compare?72:64,
    formula,title,caption,report,guide:guide+" Values use SI units.",hint};
}
function lab(model:M1PiecewiseMotionModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Half-second steps",0,model==="m1LateStart"?12:16,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>piecewiseTrial(model,v).report};
}
export const m1PiecewiseMotionLabs:Record<M1PiecewiseMotionModel,Activity>={
  m1CarryState:lab("m1CarryState","Continue from the join","Later join","Negative acceleration",[
    "Stop at the join.","Change the second acceleration.","Compare the actual path with the extended first curve."
  ]),
  m1CruiseStop:lab("m1CruiseStop","Rebalance the stages","Raise maximum speed","Brake later",[
    "Read the area at each join.","Delay braking but keep the stopping time.","Predict the change in stopping position."
  ]),
  m1CloseGap:lab("m1CloseGap","Measure a changing gap","Faster A","Send B forwards",[
    "Run the clock until the particles pass.","Reverse B and change its speed.","Track the gap before and after passing."
  ]),
  m1LateStart:lab("m1LateStart","Set a delayed start","Shorter delay","Accelerate B",[
    "Read both positions while B waits.","Compare the two elapsed times.","Find a later meeting with B accelerating."
  ]),
  m1RepeatedMeet:lab("m1RepeatedMeet","Compare encounters and velocities","Faster B","Give B a lead",[
    "Find both intersections.","Compare velocities halfway between them.","Move B ahead at the start and count valid intersections."
  ])
};
export const isM1PiecewiseMotionModel=(key:string):key is M1PiecewiseMotionModel=>Object.hasOwn(m1PiecewiseMotionLabs,key);
