import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1ResultantAccelerationModel="m1LoadMass"|"m1DriveResistance"|"m1RequiredDrag"|"m1CruiseBalance"|"m1DriveClock";

export function resultantTrial(model:M1ResultantAccelerationModel,values:number[]){
  const [probe,i,j,view]=values,load=model==="m1LoadMass",drive=model==="m1DriveResistance",
    drag=model==="m1RequiredDrag",cruise=model==="m1CruiseBalance",clock=model==="m1DriveClock";
  const m=load?probe+1+2*i:clock?(j?4:2):drag&&i?6:4,sign=drive&&j?-1:1;
  const P=load||drag?(j?12:6):clock?(i?12:4):2*probe;
  const target=(probe-6)/2,R=load?0:drag?P-m*target:drive?(i?16:8):cruise&&!i?12:8;
  const possible=R>=0,net=sign*(P-R),a=net/m,u=cruise&&j?6:12;
  const t=clock?probe/2:1,vel=(x:number)=>u+a*x,pos=(x:number)=>u*x+a*x*x/2;
  const v=vel(t),position=pos(t);
  const title=clock?"Velocity (m/s) against time (s)":load?"Mass, weight and horizontal pull":sign<0?"Left positive · moving right":"Right positive · moving right";
  const caption=clock?"t = "+t+" s · v = "+v+" m/s · s = "+position+" m":
    load?"Mass = "+m+" kg · weight = "+10*m+" N":drag?"Requested a = "+target+" m/s²":
    cruise?"Initial speed = "+u+" m/s":"Drive = "+P+" N";
  const formula=load?"W=mg,\\quad a=\\frac{P}{m}":drag?"R=P-ma":sign<0?"R-P=ma":"P-R=ma";
  const report=possible?"Resultant = "+net+" N. Acceleration = "+f(a)+" m/s². "+
    (load?"Weight = "+10*m+" N.":clock?caption:cruise?"Speed after 1 s = "+v+" m/s.":"Resistance = "+R+" N."):
    "Impossible with resistance alone. This requires "+(-R)+" N of extra forward force.";
  const guide=load?"A smooth level track supports the load. Compare weight with horizontal acceleration, using g of 10 m/s².":
    drag?"The cart moves right. A passive resistance must act left or vanish. Test whether the requested acceleration is achievable.":
    cruise?"The level track has constant resistance. Tune the drive until speed stays unchanged after one second.":
    clock?"The cart starts at 12 m/s to the right. Drive is "+P+" N and resistance is 8 N. Mass is "+m+" kg. The model ends at 6 s.":
    "Only horizontal forces are shown. Change the positive direction without reversing the motion or the forces.";
  const hint=load?"A larger mass has greater weight but a smaller acceleration for the same horizontal force.":
    drag?"If the required resistance is negative, the given drive alone is insufficient. Another forward force would be needed.":
    cruise?"A constant non-zero velocity requires a zero resultant. The forward and backward forces can both be non-zero.":
    clock?"Use the horizontal force difference to find acceleration. The velocity graph has that gradient and its area gives displacement.":
    "A leftward resultant slows a rightward cart. Acceleration points with the resultant even if velocity points the other way.";
  const areas=t>0?[{from:0,to:t}]:[];
  return {probe,i,j,view,m,sign,P,R,a,net,u,t,v,position,possible,load,drive,drag,cruise,clock,formula,title,caption,report,
    guide:guide+" Readings use up to three decimal places.",hint,trace:vel,areas,end:6,left:0,right:112,low:0,high:24};
}
function lab(key:M1ResultantAccelerationModel,title:string,slider:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[slider,0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,result:v=>resultantTrial(key,v).report};
}
export const m1ResultantAccelerationLabs:Record<M1ResultantAccelerationModel,Activity>={
  m1LoadMass:lab("m1LoadMass","Load a cart","Mass step","Add 2 kg","Double pull",[
    "Choose a load.","Change mass while holding the pull fixed.","Compare weight and acceleration after doubling the pull."
  ]),
  m1DriveResistance:lab("m1DriveResistance","Resolve opposing forces","Drive step","Double resistance","Left positive",[
    "Tune the driving force.","Find a zero resultant.","Reverse the positive axis and check the physical direction."
  ]),
  m1RequiredDrag:lab("m1RequiredDrag","Recover the resistance","Acceleration step","Increase mass","Double drive",[
    "Select a requested acceleration.","Find the largest value with passive resistance.","Change drive and test the boundary again."
  ]),
  m1CruiseBalance:lab("m1CruiseBalance","Hold a speed","Drive step","Reduce resistance","Halve initial speed",[
    "Make the speed stay constant.","Change the initial speed.","Find the new balance after reducing resistance."
  ]),
  m1DriveClock:lab("m1DriveClock","Move from force to motion","Clock step","Triple drive","Double mass",[
    "Watch the cart slow down.","Increase the drive and read the gradient.","Change the mass and compare distances after six seconds."
  ])
};
export const isM1ResultantAccelerationModel=(key:string):key is M1ResultantAccelerationModel=>Object.hasOwn(m1ResultantAccelerationLabs,key);
