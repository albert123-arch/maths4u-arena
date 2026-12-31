import {contactLabs,contactTrial} from "./public-fm-contact";

export type FMAdvancedObliqueModel="fmAdvancedObliqueTurn"|"fmAdvancedObliqueRatio"|"fmAdvancedObliqueOrthogonal"|"fmAdvancedObliquePartition"|"fmAdvancedObliqueBoundary";
export function advancedTrial(model:FMAdvancedObliqueModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmAdvancedObliqueTurn")return contactTrial({a:{mass:1,tangent:i?6:3,normal:-6},e:j?1:0.25},
    "Predict which settings give a right-angle turn. Check the scalar product of the entry and exit velocities in plan view.",
    "With a positive tangent component the two angles to the wall add to give the turn. Their sum is 90° exactly when the squared tangent component equals e times the squared incoming normal component.");
  if(model==="fmAdvancedObliqueRatio")return contactTrial({a:{mass:2,tangent:i?8:4,normal:-6},e:j?0:0.5},
    "Predict the fraction of kinetic energy retained. How much energy is inaccessible to the impulse?",
    "The tangent contributes the same energy on each side. Even zero restitution leaves all of this energy in the motion.");
  if(model==="fmAdvancedObliqueOrthogonal")return contactTrial({a:{mass:1,tangent:2,normal:-6},b:{mass:1,tangent:i?-2:2,normal:6},e:j?2/3:1/3},
    "Calculate the outgoing scalar product. With opposite normal components can changing one tangent prevent a right angle?",
    "Each normal component has magnitude 6e after contact. The product of the tangents must be positive and equal to 36 times the square of e for perpendicular exits.");
  if(model==="fmAdvancedObliquePartition")return contactTrial({a:{mass:2,tangent:i?-4:4,normal:-6},b:{mass:2,tangent:2,normal:0},e:j?2/3:1/3},
    "Compare both exit energies. Which setting equalises them? Does the direction of A along the tangent matter?",
    "The difference in the squared tangents is 12. The difference in the squared normal components is −36e. Only their sum determines the difference in the energies for these masses.");
  return contactTrial({a:{mass:1,tangent:3,normal:-8},b:{mass:i?4:2,tangent:0,normal:0},e:j?0.75:0.5},
    "Predict whether A leaves parallel to the tangent, reverses its normal motion or carries on in the same normal direction. Check its signed exit component.",
    "The sign of the outgoing normal component of A is the sign of the mass of B times e minus the mass of A. Equality gives a tangential exit.");
}

const lab=contactLabs(advancedTrial);
export const fmAdvancedObliqueLabs={
  fmAdvancedObliqueTurn:lab("fmAdvancedObliqueTurn","Test a right-angle turn","Double the tangent","Set e to 1"),
  fmAdvancedObliqueRatio:lab("fmAdvancedObliqueRatio","Track energy retained","Increase the tangent to 8","Set e to zero"),
  fmAdvancedObliqueOrthogonal:lab("fmAdvancedObliqueOrthogonal","Compare outgoing directions","Reverse the tangent of B","Double e"),
  fmAdvancedObliquePartition:lab("fmAdvancedObliquePartition","Balance outgoing energies","Reverse the tangent of A","Raise e to two thirds"),
  fmAdvancedObliqueBoundary:lab("fmAdvancedObliqueBoundary","Find the threshold for reversal","Double the mass of B","Raise e to 0.75")
};
export const isFMAdvancedObliqueModel=(key:string):key is FMAdvancedObliqueModel=>Object.hasOwn(fmAdvancedObliqueLabs,key);
