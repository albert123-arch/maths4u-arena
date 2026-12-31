import {contactLabs,contactTrial} from "./public-fm-contact";

export type FMFixedSurfaceModel="fmFixedSurfaceDirect"|"fmFixedSurfaceSplit"|"fmFixedSurfaceAngle"|"fmFixedSurfaceImpulse"|"fmFixedSurfaceLoss";
export function surfaceTrial(model:FMFixedSurfaceModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmFixedSurfaceDirect")return contactTrial({a:{mass:1.5,tangent:0,normal:i?-8:-4},e:j?0:0.5},
    "Find the return speed. Set e to zero and predict the position after contact. Why is the sphere’s momentum changing?",
    "The fixed wall supplies the impulse. The particle stops at the wall when its initial tangential component and e are both zero.");
  if(model==="fmFixedSurfaceSplit")return contactTrial({a:{mass:2,tangent:i?-3:3,normal:-4},e:j?1:0.5},
    "Track which coordinate changes sign at contact. Predict the exit speed. Try a negative tangential component.",
    "The tangent survives with its sign. Reversing the tangent reflects the paths without changing the speed. Only the signed normal component reverses on rebound.");
  if(model==="fmFixedSurfaceAngle")return contactTrial({a:{mass:1,tangent:i?4:8,normal:i?-8:-4},e:j?0.75:0.5},
    "Compare the entry and exit angles with the wall. How are their tangents related? Repeat for the steeper approach.",
    "Each angle is measured to the tangent line. Its tangent is the normal speed divided by the tangential speed. The ratio of the two tangents is e.");
  if(model==="fmFixedSurfaceImpulse")return contactTrial({a:{mass:i?4:2,tangent:j?8:4,normal:-6},e:0.5},
    "Double the tangential speed alone. Predict the change in normal impulse, then double the mass. Which setting alters the impulse?",
    "The normal velocity changes by 9 m/s. Tangential speed does not enter the impulse. Doubling the mass doubles the required impulse.");
  return contactTrial({a:{mass:2,tangent:i?6:0,normal:-8},e:j?0:0.75},
    "Compare the energy lost in direct and oblique impact. Can all the kinetic energy be lost when the surface is smooth?",
    "Only the normal kinetic energy changes. With e = 0 any tangential motion persists. In a direct impact at e = 0 no kinetic energy remains.");
}

const lab=contactLabs(surfaceTrial);
export const fmFixedSurfaceLabs={
  fmFixedSurfaceDirect:lab("fmFixedSurfaceDirect","Identify a direct rebound","Double the incoming speed","Set e to zero"),
  fmFixedSurfaceSplit:lab("fmFixedSurfaceSplit","Resolve the incident velocity","Reverse the tangent","Make the wall elastic"),
  fmFixedSurfaceAngle:lab("fmFixedSurfaceAngle","Compare directions","Use a steeper approach","Raise e to 0.75"),
  fmFixedSurfaceImpulse:lab("fmFixedSurfaceImpulse","Measure the wall impulse","Double the mass","Double the tangent speed"),
  fmFixedSurfaceLoss:lab("fmFixedSurfaceLoss","Find the energy available to lose","Add a tangential velocity","Set e to zero")
};
export const isFMFixedSurfaceModel=(key:string):key is FMFixedSurfaceModel=>Object.hasOwn(fmFixedSurfaceLabs,key);
