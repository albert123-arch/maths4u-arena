import {contactLabs,contactTrial} from "./public-fm-contact";

export type FMSphereImpactsModel="fmSphereImpactsAxes"|"fmSphereImpactsPair"|"fmSphereImpactsExchange"|"fmSphereImpactsDirection"|"fmSphereImpactsSeparation";
export function spheresTrial(model:FMSphereImpactsModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmSphereImpactsAxes")return contactTrial({a:{mass:1,tangent:i?-4:4,normal:-3},b:{mass:1,tangent:-2,normal:j?3:1},e:0.5},
    "Predict the approach speed from the normal components. Change a tangent and then a normal component. Which change affects the impulse?",
    "The normal points from B to A. The initial normal gap closes at the normal component of B minus that of A. Tangential velocities do not enter this difference.");
  if(model==="fmSphereImpactsPair")return contactTrial({a:{mass:i?4:2,tangent:3,normal:-5},b:{mass:1,tangent:-2,normal:1},e:j?1:0.5},
    "Use the incoming normal momentum and e to predict both exit components. Check your prediction in the table.",
    "The normal impulse on A is positive and the impulse on B is its negative. Both tangential components survive unchanged.");
  if(model==="fmSphereImpactsExchange")return contactTrial({a:{mass:2,tangent:4,normal:-6},b:{mass:2,tangent:i?3:0,normal:0},e:j?0.5:1},
    "For equal masses compare normal exchange with complete velocity exchange. Does the second sphere inherit A’s tangential motion?",
    "At e = 1 the two normal velocities exchange. Each sphere keeps its own tangent. Adding a tangential velocity to B changes only its own tangential motion.");
  if(model==="fmSphereImpactsDirection")return contactTrial({a:{mass:1,tangent:3,normal:-6},b:{mass:3,tangent:i?-4:4,normal:2},e:j?1:0.5},
    "Determine each direction from the signs of both components. Compare the speeds before and after reversing the tangent of B.",
    "The normal momentum is zero. At e = 0.5 the outgoing normal components are 3 and −1 m/s. Reversing one tangent preserves the speeds and the normal impulse.");
  return contactTrial({a:{mass:2,tangent:4,normal:-4},b:{mass:2,tangent:i?4:-2,normal:4},e:j?0.75:0},
    "With e = 0 compare the paths after contact. Must the two spheres continue together? Check the full velocities before deciding.",
    "Zero restitution equates only the normal components. Different tangent components can separate the two centres even with zero initial normal separation speed.");
}

const lab=contactLabs(spheresTrial);
export const fmSphereImpactsLabs={
  fmSphereImpactsAxes:lab("fmSphereImpactsAxes","Choose the line of centres","Reverse A along the tangent","Raise B’s normal speed"),
  fmSphereImpactsPair:lab("fmSphereImpactsPair","Solve the coupled normal equations","Double A’s mass","Set e to 1"),
  fmSphereImpactsExchange:lab("fmSphereImpactsExchange","Track equal masses","Give B a sideways velocity","Set e to 0.5"),
  fmSphereImpactsDirection:lab("fmSphereImpactsDirection","Rebuild the outgoing speed","Reverse B’s tangent","Raise e to 1"),
  fmSphereImpactsSeparation:lab("fmSphereImpactsSeparation","Test zero restitution","Match both tangential speeds","Raise e to 0.75")
};
export const isFMSphereImpactsModel=(key:string):key is FMSphereImpactsModel=>Object.hasOwn(fmSphereImpactsLabs,key);
