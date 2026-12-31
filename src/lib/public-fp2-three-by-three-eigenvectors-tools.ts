import type {Activity} from "./public-activities";
import {imageTrial,type Square3} from "./public-fp2-eigen-space";
import type {V} from "./public-p3-space";
export type FP2SpatialEigenvectorsModel="fp2SpatialEigenvectorsTriangular"|"fp2SpatialEigenvectorsBlock"|"fp2SpatialEigenvectorsCubic"|"fp2SpatialEigenvectorsSymmetric"|"fp2SpatialEigenvectorsKernel";

export function spatialTrial(model:FP2SpatialEigenvectorsModel,values:number[]){
  const [,i,j]=values;
  const k=i-1;
  const study=(A:Square3,basis:Square3,roots:V,title:string,prompt:string,hint:string,adjust:(v:V)=>V)=>{
    const v=basis[k];
    return imageTrial(A,j?adjust(v):v,roots[k],title,prompt,hint);
  };
  if(model==="fp2SpatialEigenvectorsTriangular"){
    return study([[1,1,0],[0,2,1],[0,0,3]],[[1,0,0],[1,1,0],[1,2,2]],[1,2,3],
      "A triangular matrix","Choose a diagonal value. Change just the last component of V and test the same scale.",
      "Solve from row three upwards. For the first two values the final component must be zero.",([x,y,z])=>[x,y,z+1]);
  }
  if(model==="fp2SpatialEigenvectorsBlock"){
    return study([[2,1,0],[1,2,0],[0,0,-2]],[[0,0,1],[1,-1,0],[1,1,0]],[-2,1,3],
      "A separate vertical axis","Add a horizontal component to the vertical vector or a vertical component to a horizontal one.",
      "The last row scales the vertical component by −2. The upper block has scales 1 and 3.",([x,y,z])=>z?[1,y,z]:[x,y,1]);
  }
  if(model==="fp2SpatialEigenvectorsCubic"){
    const l=[-1,2,3][k];
    return imageTrial([[0,1,0],[0,0,1],[-6,-1,4]],[1,l,(j?-1:1)*l*l],l,
      "The last row tests the root","Use the first two equations to predict the final component of V. Try reversing its sign.",
      "The first component is 1. Row one requires y = λ and row two requires z = λ². The last row gives the characteristic cubic.");
  }
  if(model==="fp2SpatialEigenvectorsSymmetric"){
    return study([[2,1,2],[1,2,2],[2,2,1]],[[1,1,-2],[1,-1,0],[1,1,1]],[-1,1,5],
      "Perpendicular directions","Compare the three lines through O. Scale the chosen input, then compare the ratio of lengths and the sign.",
      "Doubling V doubles W. For this symmetric matrix the three supplied eigenvectors have pairwise scalar product zero.",
      ([x,y,z])=>[2*x,2*y,2*z]);
  }
  const basis:Square3=[[1,-1,0],[1,1,0],[0,0,1]];
  return study([[1,1,0],[1,1,0],[0,0,3]],basis,[0,2,3],
    "Which vector collapses?","Watch W when the trial value is zero. Switch the vector while keeping the same trial value.",
    "All three candidates are non-zero. The first lies in the kernel because its first two components sum to zero and its last component vanishes.",()=>basis[i%3]);
}
function lab(key:FP2SpatialEigenvectorsModel,title:string,step:string,flag:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[step,1,3,1],[flag,0,1,1],["View",0,2,1]],guide,
    result:v=>spatialTrial(key,v).report};
}
export const fp2SpatialEigenvectorsLabs:Record<FP2SpatialEigenvectorsModel,Activity>={
  fp2SpatialEigenvectorsTriangular:lab("fp2SpatialEigenvectorsTriangular","Start with the diagonal","pair number","Add one to z",[
    "Rotate to compare the vectors.","Change a component or a scale.","Check all three entries of the product."
  ]),
  fp2SpatialEigenvectorsBlock:lab("fp2SpatialEigenvectorsBlock","Separate the last row","pair number","Mix in a new direction",[
    "Rotate to compare the vectors.","Change a component or a scale.","Check all three entries of the product."
  ]),
  fp2SpatialEigenvectorsCubic:lab("fp2SpatialEigenvectorsCubic","Build a vector from the root","pair number","Change the final sign",[
    "Rotate to compare the vectors.","Change a component or a scale.","Check all three entries of the product."
  ]),
  fp2SpatialEigenvectorsSymmetric:lab("fp2SpatialEigenvectorsSymmetric","Compare three directions","pair number","Double the vector",[
    "Rotate to compare the vectors.","Change a component or a scale.","Check all three entries of the product."
  ]),
  fp2SpatialEigenvectorsKernel:lab("fp2SpatialEigenvectorsKernel","Test a zero eigenvalue","pair number","Use the next vector",[
    "Rotate to compare the vectors.","Change a component or a scale.","Check all three entries of the product."
  ])
};
export const isFP2SpatialEigenvectorsModel=(key:string):key is FP2SpatialEigenvectorsModel=>Object.hasOwn(fp2SpatialEigenvectorsLabs,key);
