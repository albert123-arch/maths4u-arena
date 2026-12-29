import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1PositionGraphsModel="m1Origin"|"m1Return"|"m1Stopped"|"m1JourneyMean"|"m1Tangent";

export function positionTrial(model:M1PositionGraphsModel,values:number[]){
  const [probe,i,j,view]=values,t=probe,origin=model==="m1Origin",turn=model==="m1Return",
    pause=model==="m1Stopped",average=model==="m1JourneyMean",curve=model==="m1Tangent";
  const offset=i?2:0,sign=j?-1:1,sense=i?-1:1,restart=j?6:4;
  const trace=(u:number)=>origin?sign*(u-3-offset):
    turn?(j?0:-2)+2*Math.min(u,4)-(i?3:2)*Math.max(0,u-4):
    pause?2+sense*(2*Math.min(u,2)-(j?2:1)*Math.max(0,u-5)):
    average?-4+2*Math.min(u,4)-(i?2:1)*Math.max(0,u-restart):
      j?sense*(u-4)**3/8:sense*(u-4)**2/2-2;
  const position=trace(t),displacement=position-trace(0);
  const distance=Array.from({length:t},(_,n)=>Math.abs(trace(n+1)-trace(n))).reduce((sum,d)=>sum+d,0);
  const velocity=origin?sign:turn?t===4?null:t<4?2:i?-3:-2:
    pause?t===2||t===5?null:t<2?2*sense:t<5?0:-sense*(j?2:1):
    average?t===4||t===restart?null:t<4?2:t<restart?0:i?-2:-1:j?sense*3*(t-4)**2/8:sense*(t-4);
  const mean=t?displacement/t:null,speed=t?distance/t:null;
  const formula=origin?"s="+(sign<0?"-":"")+"(t-"+(3+offset)+")":
    curve?"s="+(sense<0?"-":"")+(j?"\\frac18(t-4)^3":"\\frac12(t-4)^2-2"):
    "s(0)="+trace(0)+"\\,\\mathrm m,\\quad t="+t+"\\,\\mathrm s";
  const title="Position (m) against time (s)";
  const caption="t = "+t+" s · s = "+position+" m";
  const motion=velocity===null?"Corner: no single velocity.":"Velocity = "+velocity+" m/s.";
  const report=caption+". Displacement = "+displacement+" m. Distance = "+distance+" m. "+(average?
    t?"Mean velocity = "+f(mean!)+" m/s. Mean speed = "+f(speed!)+" m/s.":"No elapsed time.":motion);
  const guide=origin?"The tall mark is the origin. Move it or choose left as positive. The actual journey stays fixed.":
    turn?"Run the clock through the turn at 4 s. Compare the distance travelled with the change in position.":
    pause?"Compare the gradients before, during and after the rest from 2 s to 5 s.":
    average?"The dashed chord starts at time zero. Its gradient gives mean velocity. Means use up to three decimal places.":
    "The dashed tangent gives the local gradient. Move through the horizontal tangent and check whether the gradient changes sign.";
  const hint=origin?"A new origin changes both position readings by the same amount. Reversing the positive direction changes the displacement sign.":
    turn?"When the particle returns over earlier ground, distance keeps growing. Displacement uses only the starting and current positions.":
    pause?"A horizontal segment means constant position. At an abrupt change of gradient there is no single instantaneous velocity.":
    average?"The elapsed time includes any waiting. The chord joins the two positions and ignores the length of each leg.":
    "Check just before and after 4 s. A zero gradient is possible with or without a turn. A pause needs a horizontal segment lasting a positive time.";
  const left=origin?sign*(-4-offset):curve?-10:-8,right=origin?sign*(6-offset):8;
  return {probe,i,j,view,origin,turn,pause,average,curve,t,end:8,trace,position,displacement,distance,velocity,mean,speed,
    formula,title,caption,report,guide,hint,left,right,low:curve?-10:-8,high:curve?10:8,gradient:curve?velocity:null,chord:average};
}
function lab(model:M1PositionGraphsModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Time (s)",0,8,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,
    result:v=>positionTrial(model,v).report};
}
export const m1PositionGraphsLabs:Record<M1PositionGraphsModel,Activity>={
  m1Origin:lab("m1Origin","Choose an origin","Move origin","Positive left",[
    "Run the clock.","Change the origin at a fixed time.","Reverse the positive direction and check the sign."
  ]),
  m1Return:lab("m1Return","Trace an out-and-back route","Faster return","Start at zero",[
    "Find the turn.","Run until the particle reaches its starting point.","Compare distance with displacement."
  ]),
  m1Stopped:lab("m1Stopped","Read a pause","Reverse motion","Faster finish",[
    "Move through the flat section.","Compare the gradients on its two sides.","Examine both corners."
  ]),
  m1JourneyMean:lab("m1JourneyMean","Compare the averages","Faster return","Include wait",[
    "Find the chord gradient.","Add a pause before the return.","Compare the two averages over the full time."
  ]),
  m1Tangent:lab("m1Tangent","Track a changing gradient","Reflect curve","No reversal",[
    "Choose times either side of 4 s.","Compare the two tangent gradients.","Try the same test without a reversal."
  ])
};
export const isM1PositionGraphsModel=(key:string):key is M1PositionGraphsModel=>Object.hasOwn(m1PositionGraphsLabs,key);
