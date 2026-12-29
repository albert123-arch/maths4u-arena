import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1VerticalLiftModel="m1LiftScale"|"m1LiftSigns"|"m1ScaleRead"|"m1FloorContact"|"m1LiftStages";

export function liftTrial(model:M1VerticalLiftModel,values:number[]){
  const [probe,i,j,view]=values,scale=model==="m1LiftScale",signs=model==="m1LiftSigns",
    read=model==="m1ScaleRead",floor=model==="m1FloorContact",stages=model==="m1LiftStages";
  const m=stages?50:floor?(i?8:4):(i?60:40),weight=m*10,sign=j?-1:1;
  const rate=i?2:1,t=stages?probe:floor?(j?1:.5):0;
  const trip=sign*rate,first=Math.min(t,3),last=Math.max(0,t-9);
  const height=trip*(first*first/2+3*Math.max(0,t-3)-last*last/2);
  const level=stages?(j?1:0)+height/54:.5;
  const reading=(j?100:50)*probe;
  const floorA=stages?trip*(t<3?1:t<9?0:t<12?-1:0):floor?-probe:
    read?reading/m-10:signs?(probe-6)/2:probe-6;
  const a=Math.max(-10,floorA),R=read?reading:m*(10+a),gap=(a-floorA)*t*t/2;
  const v=stages?trip*(first-last):signs||scale?sign*8:null;
  const stage=stages?t===12?"At rest":t<3?"Starting":t<9?"Cruising":"Braking":
    floor?gap>0?"Contact lost":R===0?"Zero reaction":"Supported":
    read?"Scale reading":a===0?"Constant speed":v!*a>0?"Speed increasing":"Speed decreasing";
  const formula=read?"a=\\frac{R}{m}-g":floor?"R-mg=ma,\\quad R\\ge0":"R-mg=ma";
  const title="Lift forces · upward positive";
  const caption=stages?"t = "+t+" s · v = "+v+" m/s · a = "+a+" m/s²":
    floor?"Floor a = "+floorA+" m/s² · gap = "+gap+" m":
    read?"Reading = "+R+" N · a = "+f(a)+" m/s²":"v = "+v+" m/s · a = "+a+" m/s²";
  const report="Weight = "+weight+" N. Reaction = "+R+" N. Load acceleration = "+f(a)+" m/s². "+stage+"."+
    (signs?" Velocity after 1 s = "+(v!+a)+" m/s.":floor?" Gap = "+gap+" m.":stages?" Displacement = "+height+" m.":"");
  const guide=scale?"Change the lift acceleration. Reverse the velocity while keeping acceleration fixed. Compare the floor force R with the weight W.":
    signs?"The velocity shown is the initial reading. Use the same acceleration for one second. Separate speed change from direction of travel.":
    read?"Set the force reading in newtons. Use the mass to deduce acceleration. The reading alone does not determine the velocity.":
    floor?"The load begins on the floor with the same velocity. The picture shows the gap after "+t+" s, with extra space above the load.":
    "Move through a 12 s trip. Read the new acceleration at each stage boundary, including the stop. Height is shown on a fixed 54 m scale.";
  const hint=floor?"The floor can push upwards only. If it accelerates down faster than gravity, the load falls freely and a gap opens.":
    stages?"During braking, acceleration opposes the direction of motion. At steady speed or sustained rest the reaction equals the weight.":
    "The reaction exceeds the weight for upward acceleration and is smaller for downward acceleration. Weight stays fixed at a given mass.";
  return {probe,i,j,view,m,weight,scale,signs,read,floor,stages,t,height,level,floorA,a,R,gap,v,stage,formula,title,caption,report,
    guide:guide+" Use g = 10 m/s². Readings use up to three decimal places.",hint};
}
function lab(key:M1VerticalLiftModel,title:string,slider:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[slider,0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,result:v=>liftTrial(key,v).report};
}
export const m1VerticalLiftLabs:Record<M1VerticalLiftModel,Activity>={
  m1LiftScale:lab("m1LiftScale","Compare weight and support","Acceleration step","60 kg load","Moving down",[
    "Balance R and W.","Increase upward acceleration.","Reverse the motion while keeping the same acceleration."
  ]),
  m1LiftSigns:lab("m1LiftSigns","Compare speed and acceleration","Acceleration step","60 kg load","Start downwards",[
    "Set a positive acceleration.","Start the lift downwards.","Predict its velocity after one second."
  ]),
  m1ScaleRead:lab("m1ScaleRead","Infer acceleration from a scale","Reading step","60 kg load","Double scale step",[
    "Choose a reading in newtons.","Find the acceleration.","Change the mass and keep the reading fixed."
  ]),
  m1FloorContact:lab("m1FloorContact","Test a one-sided contact","Downward acceleration","Double mass","Wait 1 second",[
    "Increase the downward acceleration of the floor.","Find the first zero reading.","Compare the gap at two times after contact is lost."
  ]),
  m1LiftStages:lab("m1LiftStages","Follow a complete lift journey","Time (s)","Double acceleration","Descend",[
    "Move through the start and cruise.","Test the reaction during braking.","Reverse the trip and compare the stage readings."
  ])
};
export const isM1VerticalLiftModel=(key:string):key is M1VerticalLiftModel=>Object.hasOwn(m1VerticalLiftLabs,key);
