import type {Activity} from "./public-activities";
import {planeSystem,type System} from "./public-fp2-planes";
export type FP2SystemGeometryModel="fp2SystemGeometryPoint"|"fp2SystemGeometryLine"|"fp2SystemGeometrySheet"|"fp2SystemGeometryParallel"|"fp2SystemGeometryTriangle";

export function consistencyTrial(model:FP2SystemGeometryModel,values:number[]){
  const [,k,h]=values;
  const trial=(system:System,title:string,formula:string,guide:string,hint:string)=>({
    ...planeSystem(system),system,title,formula,guide,hint
  });
  if(model==="fp2SystemGeometryPoint"){
    return trial({rows:[[1,0,0],[0,1,0],h?[1,-1,1]:[0,0,1]],rhs:[1,-1,k]},
      "A single solution","x=1,\\quad y=-1,\\quad "+(h?"x-y+z":"z")+"="+k,
      "The bold lines are pairwise intersections. Move the third plane or tilt it. Track P where all three meet.",
      "The first two equations fix x and y. The third always has a non-zero coefficient of z, so one height works.");
  }
  if(model==="fp2SystemGeometryLine"){
    return trial({rows:[[1,1,0],[0,1,1],[1,2,1]],rhs:[1,1,2+h],sample:[1-k,k,1-k]},
      "A line or no solution","x+y=1,\\ y+z=1,\\ x+2y+z="+(2+h),
      "Set y using the parameter. Follow P along the line, then shift the third plane. Rotate to separate the bold lines.",
      "Adding the first two equations forces the third total to be 2. A different total breaks consistency.");
  }
  if(model==="fp2SystemGeometrySheet"){
    return trial({rows:[[1,1,1],[2,2,2],[-1,-1,-1]],rhs:[1,2,-1],sample:[k,h,1-k-h]},
      "Three copies of one plane","s=x+y+z,\\quad s=1,\\ 2s=2,\\ -s=-1",
      "The equations give the same plane. Vary x and switch y between zero and one. Compare the two paths of P.",
      "The two controls sample free choices. Any real x and y are permitted, since z is then 1 minus x minus y.");
  }
  if(model==="fp2SystemGeometryParallel"){
    return trial({rows:[[1,0,0],h?[0,1,0]:[1,0,0],[0,0,1]],rhs:[0,k,1]},
      "Coincidence and separation","x=0,\\quad "+(h?"y":"x")+"="+k+",\\quad z=1",
      "Vary the offset through zero. Turn the second plane to replace a repeated normal with an independent one.",
      "With two x equations, equal constants leave y free and different constants contradict each other. Turning the second plane fixes y.");
  }
  return trial({rows:[[1,0,0],[0,1,0],[1,h?-1:1,0]],rhs:[0,0,k]},
    "No parallel pair","x=0,\\quad y=0,\\quad x"+(h?"-":"+")+"y="+k,
    "Look down the vertical edges as you turn the model. Change the gap. Count distinct bold intersection lines.",
    "Each pair intersects. Only a zero gap lets all three planes contain the same vertical line.");
}
function lab(key:FP2SystemGeometryModel,title:string,step:string,flag:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[step,-2,2,1],[flag,0,1,1],["View",0,2,1]],guide,
    result:v=>consistencyTrial(key,v).report};
}
export const fp2SystemGeometryLabs:Record<FP2SystemGeometryModel,Activity>={
  fp2SystemGeometryPoint:lab("fp2SystemGeometryPoint","Three independent rows","level","Tilt plane three",[
    "Rotate to see the plane patches.","Change a single setting.","Compare the common points with the equations."
  ]),
  fp2SystemGeometryLine:lab("fp2SystemGeometryLine","Two independent rows","parameter","Shift plane three",[
    "Rotate to see the plane patches.","Change a single setting.","Compare the common points with the equations."
  ]),
  fp2SystemGeometrySheet:lab("fp2SystemGeometrySheet","One independent row","x","Raise y by one",[
    "Rotate to see the plane patches.","Change a single setting.","Compare the common points with the equations."
  ]),
  fp2SystemGeometryParallel:lab("fp2SystemGeometryParallel","Parallel or coincident?","offset","Turn plane two",[
    "Rotate to see the plane patches.","Change a single setting.","Compare the common points with the equations."
  ]),
  fp2SystemGeometryTriangle:lab("fp2SystemGeometryTriangle","Pairwise intersections","gap","Reverse the y sign",[
    "Rotate to see the plane patches.","Change a single setting.","Compare the common points with the equations."
  ])
};
export const isFP2SystemGeometryModel=(key:string):key is FP2SystemGeometryModel=>Object.hasOwn(fp2SystemGeometryLabs,key);
