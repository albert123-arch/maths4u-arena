import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1StraightConnectionsModel="m1CombinedDrive"|"m1TrailerForce"|"m1RigidBrake"|"m1NoLoadBar"|"m1SlackTest";
export function connectionTrial(model:M1StraightConnectionsModel,values:number[]){
  const [probe,i,j,view]=values,drive=model==="m1CombinedDrive",tow=model==="m1TrailerForce",
    rod=model==="m1RigidBrake",independent=model==="m1NoLoadBar",slack=model==="m1SlackTest";
  const front=drive||independent?3:4,rear=drive&&i?4:2;
  const power=drive?2*probe:tow?12+probe:independent?3*probe:rod&&j?6:0;
  const forwardLoss=drive||independent?j*front:tow?(j?8:4):2*probe;
  const rearLoss=drive||independent?j*rear:tow?(i?5:2):rod?(i?6:2):(i?4:2);
  const F=power-forwardLoss,G=(independent?(i?12:6):0)-rearLoss;
  const rigid=rod||independent||slack&&!!j;
  const common=(F+G)/(front+rear),required=rear*common-G;
  const loose=!rigid&&required< -1e-9,T=loose||Math.abs(required)<1e-9?0:required;
  const a=loose?F/front:common,b=loose?G/rear:common;
  const state=loose?"Slack rope":T>0?"Tension":T<0?"Compression":"Zero force";
  const title=(rigid?"Rigid bar":"Light rope")+" · right positive";
  const formula=loose?"a_A=\\frac{F_A}{m_A},\\quad a_B=\\frac{F_B}{m_B}":
    "(m_A+m_B)a=F_A+F_B";
  const caption=rod||slack?"Front braking force = "+forwardLoss+" N":"Front drive = "+power+" N";
  const report=state+". Force on B = "+f(T)+" N. "+(loose?"A acceleration = "+f(a)+" m/s². B acceleration = "+f(b)+" m/s².":
    "Common acceleration = "+f(a)+" m/s².")+" External sum = "+f(F+G)+" N.";
  const guide="A leads B to the right. "+(drive?"Increase A’s drive. With resistance on, each cart has one newton of resistance per kilogram.":
    tow?"A faces "+forwardLoss+" N and B faces "+rearLoss+" N of resistance. Isolate B to calculate tension.":
    rod?"B has "+rearLoss+" N of resistance. A has "+power+" N of drive and a variable braking force. Test for compression.":
    independent?"B supplies "+(i?12:6)+" N of drive. The resistance setting removes 1 N per kilogram from each drive. Match the free accelerations to unload the bar.":
    "B faces "+rearLoss+" N of resistance. A brakes. Compare the rope and bar at the instant braking begins.")+
    " External forces exclude the connection. Values use up to three decimal places.";
  const hint=loose?"Maintaining the separation would require the rope to push. The rear catches up instead, so calculate two accelerations.":
    independent?"The bar carries no force when each body would have the same acceleration on its own.":
    "Use the external sum for the pair. For B, the signed connection force equals its mass times acceleration minus its own external force.";
  return {probe,i,j,view,drive,tow,rod,independent,slack,front,rear,F,G,rigid,common,required,loose,T,a,b,state,title,
    formula,caption,report,guide,hint};
}
function lab(key:M1StraightConnectionsModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Force step",0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>connectionTrial(key,v).report};
}
export const m1StraightConnectionsLabs:Record<M1StraightConnectionsModel,Activity>={
  m1CombinedDrive:lab("m1CombinedDrive","Accelerate the pair","Double B mass","With resistance",[
    "Set the drive on A.","Add the external forces.","Double B’s mass and compare the acceleration."
  ]),
  m1TrailerForce:lab("m1TrailerForce","Isolate the trailer","More resistance on B","More resistance on A",[
    "Calculate the common acceleration.","Recover the tension from B.","Verify it with A’s equation."
  ]),
  m1RigidBrake:lab("m1RigidBrake","Test the sign of a bar force","Stronger rear brake","Add drive on A",[
    "Brake the leading cart.","Locate the zero bar force.","Increase braking until the bar pushes."
  ]),
  m1NoLoadBar:lab("m1NoLoadBar","Unload the connection","Double rear drive","With resistance",[
    "Compare the external forces per kilogram.","Adjust A’s drive to unload the bar.","Add equal resistance per kilogram."
  ]),
  m1SlackTest:lab("m1SlackTest","Replace a rope by a bar","Stronger rear brake","Rigid bar",[
    "Brake the front cart.","Test whether the rope can stay taut.","Switch to a bar and compare accelerations."
  ])
};
export const isM1StraightConnectionsModel=(key:string):key is M1StraightConnectionsModel=>Object.hasOwn(m1StraightConnectionsLabs,key);
