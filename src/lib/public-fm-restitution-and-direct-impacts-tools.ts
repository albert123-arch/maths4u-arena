import {impactLabs} from "./public-m1-impact";
import {directImpact} from "./public-fm-impact";

export type FMDirectImpactsModel="fmDirectImpactsApproach"|"fmDirectImpactsOvertake"|"fmDirectImpactsHeadOn"|"fmDirectImpactsImpulse"|"fmDirectImpactsEnergy";
export function restitutionTrial(model:FMDirectImpactsModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmDirectImpactsApproach")return directImpact({m:2,M:2,u:5,U:i?1:-1,e:j?1:0.5},values,
    "Read both incoming velocities. Predict the speed of approach before switching B to the opposite direction.",
    "Subtract the signed velocity of B from that of A. Compare the separation speed with this difference.");
  if(model==="fmDirectImpactsOvertake")return directImpact({m:3,M:1,u:i?10:6,U:2,e:j?0:0.5},values,
    "A catches B from behind. Predict the outgoing gap in velocities. What happens to the two carts after contact if that gap vanishes?",
    "Separation speed is e times approach speed. With e = 0, divide the total momentum by the total mass to find the common velocity.");
  if(model==="fmDirectImpactsHeadOn")return directImpact({m:1,M:3,u:6,U:i?-4:-2,e:j?0.25:0.5},values,
    "Start with the balanced momenta. Predict the signs of both final velocities. Then increase the speed of B and test whether both carts can leave to the left.",
    "A negative velocity is leftward. B can move left after impact if A moves left faster. B must have the greater signed velocity.");
  if(model==="fmDirectImpactsImpulse")return directImpact({m:2,M:3,u:i?5:10,U:0,e:j?1:2/3},values,
    "Find the change in momentum of each cart. Compare the two impulses, then halve the incoming speed while keeping the masses fixed.",
    "Subtract initial momentum from final momentum for each cart. The impulses are opposite. At fixed e both halve when the incoming speed halves.");
  return directImpact({m:i?3:1,M:1,u:8,U:0,e:j?1:0},values,
    "Compare a common final velocity with a perfectly elastic impact. Which total stays fixed in both experiments?",
    "Momentum stays fixed. Equal masses exchange velocities for e = 1, while e = 0 gives a common velocity along the line of impact.");
}

const lab=impactLabs(restitutionTrial);
export const fmDirectImpactsLabs={
  fmDirectImpactsApproach:lab("fmDirectImpactsApproach","Choose the positive direction","Reverse B","Set e to 1",[
    "Choose right as positive.","Compare velocities at contact.","Check both system totals."
  ]),
  fmDirectImpactsOvertake:lab("fmDirectImpactsOvertake","Compare approach and separation","Increase A to 10 m/s","Set e to 0",[
    "Choose right as positive.","Compare velocities at contact.","Check both system totals."
  ]),
  fmDirectImpactsHeadOn:lab("fmDirectImpactsHeadOn","Predict a reversal","Increase B’s speed","Set e to 0.25",[
    "Choose right as positive.","Compare velocities at contact.","Check both system totals."
  ]),
  fmDirectImpactsImpulse:lab("fmDirectImpactsImpulse","Measure the impulse","Halve the incoming speed","Make the impact elastic",[
    "Choose right as positive.","Compare velocities at contact.","Check both system totals."
  ]),
  fmDirectImpactsEnergy:lab("fmDirectImpactsEnergy","Test the limiting cases","Make A three times as heavy","Set e to 1",[
    "Choose right as positive.","Compare velocities at contact.","Check both system totals."
  ])
};
export const isFMDirectImpactsModel=(key:string):key is FMDirectImpactsModel=>Object.hasOwn(fmDirectImpactsLabs,key);
