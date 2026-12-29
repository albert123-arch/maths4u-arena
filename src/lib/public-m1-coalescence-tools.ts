import {impactLabs,impactState} from "./public-m1-impact";
import {motionValue as f} from "./public-m1-motion";

export type M1CoalescenceModel="m1JoinLoad"|"m1JoinAgainst"|"m1JoinStop"|"m1JoinEntry"|"m1JoinRatio";

export function coalescenceTrial(model:M1CoalescenceModel,values:number[]){
  const [,i,j]=values,load=model==="m1JoinLoad",against=model==="m1JoinAgainst",stop=model==="m1JoinStop",
    entry=model==="m1JoinEntry";
  const m=load?(i?4:2):against?3:stop?2:entry?3:(i?6:2);
  const M=load?(j?4:2):against?(i?5:2):stop?(i?6:3):entry?2:(j?6:2);
  const u=load?9:against?4:stop?6:entry?(i?11:6):10;
  const U=load?0:against?(j?-6:-3):stop?(j?-2:-4):entry?(j?-4:1):2;
  const v=(m*u+M*U)/(m+M);
  const guide=load?"B is at rest. Increase the incoming mass and the load separately. Compare the common velocity.":
    against?"A and B approach from opposite directions. Predict the final direction by comparing their initial momenta.":
    stop?"Find two combinations that bring both carts to rest. A heavier B needs less speed for the same momentum.":
    entry?"Start with the joined carts. Given B’s entry velocity of "+U+" m/s, reconstruct A’s entry velocity.":
    "Change the mass ratio while both incoming velocities stay fixed. Predict which incoming velocity lies closer to the common one.";
  const hint=load?"The same incoming momentum is shared by the combined mass. A stationary load contributes mass even though it contributes no momentum.":
    against?"The sign of the incoming total gives the direction. The combined mass is always positive.":
    stop?"Stopping requires the two initial momenta to cancel. They need not come from equal speeds.":
    entry?"Multiply the common velocity by the combined mass. Subtract B’s initial momentum, then divide by the mass of A.":
    "The distance from B’s velocity to the common velocity is the fraction of the total mass belonging to A times the original velocity gap.";
  const answer="Common velocity = "+f(v)+" m/s. "+(v===0?"At rest.":v<0?"Moving left.":"Moving right.")+
    (entry?" A entered at "+u+" m/s.":"");
  return {...impactState({m,M,u,U,v,V:v},values,guide,hint,answer),title:"Carts lock together · right positive",
    formula:"m_Au_A+m_Bu_B=(m_A+m_B)v",fraction:m/(m+M)};
}
const lab=impactLabs(coalescenceTrial);
export const m1CoalescenceLabs={
  m1JoinLoad:lab("m1JoinLoad","Pick up a stationary load","Heavier A","Heavier B",[
    "Run the impact.","Double the load alone.","Double both masses and compare the common velocity."
  ]),
  m1JoinAgainst:lab("m1JoinAgainst","Predict the direction","Heavier B","Faster B",[
    "Compare the two incoming momenta.","Change B’s mass.","Change its speed and predict the common direction."
  ]),
  m1JoinStop:lab("m1JoinStop","Lock together at rest","Double B mass","Halve B speed",[
    "Check the balance at contact.","Double B’s mass.","Adjust B’s speed to restore the balance."
  ]),
  m1JoinEntry:lab("m1JoinEntry","Rewind a coupled pair","Faster A","Send B left at 4 m/s",[
    "Read the combined momentum after contact.","Infer A’s starting velocity.","Rewind and check your prediction."
  ]),
  m1JoinRatio:lab("m1JoinRatio","Move the weighted mean","Triple A mass","Triple B mass",[
    "Locate the midpoint of the velocity interval.","Give A the larger mass.","Triple both masses and check the position of the marker."
  ])
};
export const isM1CoalescenceModel=(key:string):key is M1CoalescenceModel=>Object.hasOwn(m1CoalescenceLabs,key);
