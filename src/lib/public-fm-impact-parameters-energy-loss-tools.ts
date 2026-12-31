import {impactLabs} from "./public-m1-impact";
import {directImpact} from "./public-fm-impact";

export type FMImpactParametersModel="fmImpactParametersMass"|"fmImpactParametersInverse"|"fmImpactParametersBoundary"|"fmImpactParametersLoss"|"fmImpactParametersRange";
export function parameterTrial(model:FMImpactParametersModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmImpactParametersMass")return directImpact({m:3,M:i?4:2,u:8,U:-2,e:j?0.5:0.75},values,
    "Read the two changes in velocity. Use them to predict the ratio of the masses. Test the prediction after changing the restitution.",
    "Opposite momentum changes give mA/mB = (vB − uB)/(uA − vA). Changing e alters the impulses but leaves this ratio unchanged.");
  if(model==="fmImpactParametersInverse")return directImpact({m:2,M:1,u:7,U:i?-1:3,e:j?0.75:0.5},values,
    "Move to After. Use the total momentum, the final relative speed and e to reconstruct both incoming velocities. Check them with Before.",
    "Divide the separation speed by e and combine the resulting relative velocity with the total momentum. This step requires positive e.");
  if(model==="fmImpactParametersBoundary")return directImpact({m:2,M:i?5:4,u:9,U:0,e:j?0.8:0.5},values,
    "Predict whether A reverses, stops or moves forward. Compare e with the mass ratio. Change one setting and explain the change in direction.",
    "For a stationary target the sign of the outgoing velocity of A is the sign of mA − e mB. Equality gives rest.");
  if(model==="fmImpactParametersLoss")return directImpact({m:2,M:2,u:i?12:6,U:i?-4:-2,e:j?0.75:0.5},values,
    "Read the two energy totals. Predict the effect on the loss of doubling both incoming velocities. Repeat at the larger restitution.",
    "The loss depends on the square of the approach speed and on 1 − e². Doubling both incoming velocities multiplies the loss by four.");
  return directImpact({m:1,M:3,u:i?12:9,U:i?4:1,e:j?0.5:0},values,
    "Compare the energy losses before and after adding the same velocity to both carts. Can a larger initial energy guarantee a larger loss?",
    "A shared velocity change keeps the relative speed fixed. At fixed masses and e, both energy totals change by the same amount.");
}

const lab=impactLabs(parameterTrial);
export const fmImpactParametersLabs={
  fmImpactParametersMass:lab("fmImpactParametersMass","Recover a mass ratio","Double the mass of B","Use half restitution",[
    "Choose right as positive.","Compare velocities at contact.","Check both system totals."
  ]),
  fmImpactParametersInverse:lab("fmImpactParametersInverse","Reconstruct an approach","Let B approach from the right","Increase e to 0.75",[
    "Choose right as positive.","Compare velocities at contact.","Check both system totals."
  ]),
  fmImpactParametersBoundary:lab("fmImpactParametersBoundary","Find the reversal threshold","Increase the target mass","Raise e to 0.8",[
    "Choose right as positive.","Compare velocities at contact.","Check both system totals."
  ]),
  fmImpactParametersLoss:lab("fmImpactParametersLoss","Test a square law","Double both speeds","Set e to 0.75",[
    "Choose right as positive.","Compare velocities at contact.","Check both system totals."
  ]),
  fmImpactParametersRange:lab("fmImpactParametersRange","Check an energy budget","Add 3 m/s to both carts","Set e to 0.5",[
    "Choose right as positive.","Compare velocities at contact.","Check both system totals."
  ])
};
export const isFMImpactParametersModel=(key:string):key is FMImpactParametersModel=>Object.hasOwn(fmImpactParametersLabs,key);
