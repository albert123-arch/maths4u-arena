import {impactLabs,impactState} from "./public-m1-impact";
import {motionValue as f} from "./public-m1-motion";

export type M1DirectCollisionsModel="m1HitRest"|"m1Oncoming"|"m1CatchUp"|"m1MassFromImpact"|"m1SpeedRatio";
export function directTrial(model:M1DirectCollisionsModel,values:number[]){
  const [,i,j]=values;
  if(model==="m1HitRest"){
    const m=2,M=i?3:2,u=6,U=0,v=j?1:0,V=m*(u-v)/M;
    return impactState({m,M,u,U,v,V},values,"B starts at rest. Predict its velocity from the starting total and A’s stated exit velocity of "+v+" m/s.",
      "Remove A’s final momentum, then divide the remainder by the mass of B.","B leaves at "+f(V)+" m/s.");
  }
  if(model==="m1Oncoming"){
    const m=2,M=3,u=i?9:6,U=j?-4:-2,v=-2,V=U+m*(u-v)/M;
    return impactState({m,M,u,U,v,V},values,"B approaches from the right. A rebounds left at 2 m/s. Predict B’s outgoing velocity.",
      "B begins with negative momentum. A finishes with negative momentum. Keep both minus signs.","B leaves at "+f(V)+" m/s.");
  }
  if(model==="m1CatchUp"){
    const m=1,M=2,u=i?10:8,U=2,v=j?3:1,V=U+m*(u-v)/M;
    return impactState({m,M,u,U,v,V},values,"Start after the collision. Recover the incoming velocity of A given that B initially moved right at 2 m/s.",
      "Work backwards from the final total, subtracting the initial contribution from B.","A entered at "+u+" m/s.");
  }
  if(model==="m1MassFromImpact"){
    const m=i?3:2,M=j?4:2,u=7,U=-1,v=1,V=U+m*(u-v)/M;
    return impactState({m,M,u,U,v,V},values,"Compare the momentum lost by A and the change of velocity of B. Cover the mass row and reconstruct B’s mass.",
      "Divide the loss of momentum of A by the increase in velocity of B.","Mass of B = "+M+" kg.");
  }
  const m=1,M=2,u=i?9:6,U=0,ratio=j?3:2,v=-u/(2*ratio-1),V=-ratio*v;
  return impactState({m,M,u,U,v,V},values,"A rebounds. B moves right at "+ratio+" times the rebound speed of A. Predict both velocities before pressing Contact.",
    "Write the positive rebound speed as x. A contributes minus x and B contributes twice its positive velocity.",
    "Final velocities: "+f(v)+" and "+f(V)+" m/s.");
}
const lab=impactLabs(directTrial);
export const m1DirectCollisionsLabs={
  m1HitRest:lab("m1HitRest","Strike a stationary cart","Heavier B","A keeps 1 m/s",[
    "Read the starting momentum.","Choose the final velocity of A.","Predict the final velocity of B and run the impact."
  ]),
  m1Oncoming:lab("m1Oncoming","Track a rebound","Faster A","Faster B",[
    "Record both initial signs.","Watch A rebound.","Compare the final contribution of B with the total."
  ]),
  m1CatchUp:lab("m1CatchUp","Reconstruct the approach","Raise entry speed","A keeps 3 m/s",[
    "Start after contact.","Recover the initial momentum of A.","Move before contact to verify it."
  ]),
  m1MassFromImpact:lab("m1MassFromImpact","Infer mass from transfer","Heavier A","Heavier B",[
    "Compare velocity changes.","Find the momentum given to B.","Check the inferred mass after switching loads."
  ]),
  m1SpeedRatio:lab("m1SpeedRatio","Use an exit speed ratio","Faster A","Triple speed ratio",[
    "Choose a ratio of speeds.","Predict the two velocity signs.","Replay with the other ratio and compare the totals."
  ])
};
export const isM1DirectCollisionsModel=(key:string):key is M1DirectCollisionsModel=>Object.hasOwn(m1DirectCollisionsLabs,key);
