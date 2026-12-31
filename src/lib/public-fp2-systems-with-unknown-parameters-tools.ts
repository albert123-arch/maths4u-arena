import type {Activity} from "./public-activities";
import {planeSystem,type System} from "./public-fp2-planes";
export type FP2ParameterSystemsModel="fp2ParameterSystemsPivot"|"fp2ParameterSystemsTarget"|"fp2ParameterSystemsRoots"|"fp2ParameterSystemsDouble"|"fp2ParameterSystemsCancel";

export function parameterTrial(model:FP2ParameterSystemsModel,values:number[]){
  const [,k,h]=values;
  const trial=(system:System,title:string,formula:string,guide:string,hint:string)=>({
    ...planeSystem(system),system,title,formula,guide,hint
  });
  if(model==="fp2ParameterSystemsPivot"){
    return trial({rows:[[1,0,1],[0,1,-1],[1,1,k]],rhs:[2,1,3+h]},
      "A final pivot vanishes","x+z=2,\\ y-z=1,\\ x+y"+(k===0?"":k===1?"+z":k===-1?"-z":(k>0?"+":"")+k+"z")+"="+(3+h),
      "The first two planes fix a line. Change the coefficient k of z in the last equation, then change its right side by one.",
      "Subtract the first two rows from the third. The last equation reduces to k times z equal to "+h+". Check k = 0 before dividing.");
  }
  if(model==="fp2ParameterSystemsTarget"){
    return trial({rows:[[1,1,0],[0,1,1],[1,2+k,1]],rhs:[1,1,2+h]},
      "One coefficient and one total","x+y=1,\\ y+z=1,\\ x+(2+k)y+z=b",
      "Here k = "+k+" and b = "+(2+h)+". Move k through zero and compare the two possible values of b. The dark lines mark pairwise intersections.",
      "The final relation is ky = b − 2. For k equal to zero the value of b decides whether there is a whole line or no solution.");
  }
  if(model==="fp2ParameterSystemsRoots"){
    return trial({rows:[[1,k,0],[k,1,0],[0,0,1]],rhs:[1,h?-1:1,1]},
      "Two roots of the determinant","x+ky=1,\\ kx+y="+(h?"-1":"1")+",\\ z=1",
      "The current k is "+k+". Compare k = 1 with k = −1. Reverse the second total and inspect the two exceptional cases again.",
      "The determinant is 1 − k². At k = 1 the two left sides agree. At k = −1 they are opposites.");
  }
  if(model==="fp2ParameterSystemsDouble"){
    return trial({rows:[[1,1,1],[1,k,1],[1,1,k]],rhs:[1,1,1+h]},
      "Two pivots disappear","s=x+y+z=1,\\ s+(k-1)y=1,\\ s+(k-1)z="+(1+h),
      "Here k = "+k+". Start at k = 1. Compare the number of different plane patches before and after changing the final total.",
      "Subtract the first equation from both others. When k = 1 both variable rows vanish. Test the constants separately.");
  }
  return trial({rows:[[1,0,0],[0,1,0],[1,1,k+1]],rhs:[2,-1,k*k+h]},
    "Check a cancelled factor","x=2,\\ y=-1,\\ x+y+(k+1)z=k^2"+(h?"+1":""),
    "Here k = "+k+". Follow the intersection as k passes through −1. Compare the original and increased totals.",
    "For the original totals, (k + 1)z = (k + 1)(k − 1). Cancelling k + 1 discards a possible line of solutions.");
}
function lab(key:FP2ParameterSystemsModel,title:string,step:string,flag:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[step,-2,2,1],[flag,0,1,1],["View",0,2,1]],guide,
    result:v=>parameterTrial(key,v).report};
}
export const fp2ParameterSystemsLabs:Record<FP2ParameterSystemsModel,Activity>={
  fp2ParameterSystemsPivot:lab("fp2ParameterSystemsPivot","Check the final pivot","k","Change the total",[
    "Rotate to see the plane patches.","Change a single setting.","Compare the common points with the equations."
  ]),
  fp2ParameterSystemsTarget:lab("fp2ParameterSystemsTarget","Separate two parameters","k","Set b to three",[
    "Rotate to see the plane patches.","Change a single setting.","Compare the common points with the equations."
  ]),
  fp2ParameterSystemsRoots:lab("fp2ParameterSystemsRoots","Two singular values","k","Reverse the second total",[
    "Rotate to see the plane patches.","Change a single setting.","Compare the common points with the equations."
  ]),
  fp2ParameterSystemsDouble:lab("fp2ParameterSystemsDouble","Two lost pivots","k","Increase the last total",[
    "Rotate to see the plane patches.","Change a single setting.","Compare the common points with the equations."
  ]),
  fp2ParameterSystemsCancel:lab("fp2ParameterSystemsCancel","After cancellation","k","Add one to the target",[
    "Rotate to see the plane patches.","Change a single setting.","Compare the common points with the equations."
  ])
};
export const isFP2ParameterSystemsModel=(key:string):key is FP2ParameterSystemsModel=>Object.hasOwn(fp2ParameterSystemsLabs,key);
