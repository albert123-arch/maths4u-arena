import type {Activity} from "./public-activities";
import {argandTrial,polarPoint} from "./public-fp2-argand";
import type {ProofTrial} from "./public-fp1-proof";
import type {Complex} from "./public-p3-complex";
import {display} from "./public-fp1-rational";
export type FP2UnityRootsModel="fp2UnityRootsPolygon"|"fp2UnityRootsOrbit"|"fp2UnityRootsSum"|"fp2UnityRootsPair"|"fp2UnityRootsTrace";
export function unityTrial(model:FP2UnityRootsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const root=(n:number,k:number)=>polarPoint(1,2*k/n);
  if(model==="fp2UnityRootsPolygon"){
    const n=j?8:7;
    return argandTrial({title:"Return to the first root",formula:"z^{"+n+"}=1",
      start:[1,0],result:root(n,i),trail:Array.from({length:n+1},(_,k)=>root(n,k)),rings:[1],
      bridge:"z_{"+i+"}=e^{2\\pi i\\cdot "+(i%n)+"/"+n+"}",
      guide:"Start at 1 and count anticlockwise. Compare the chosen index with its remainder after division by the number of vertices.",
      hint:"One extra full turn returns to the same point. The principal argument jumps just after the negative real axis."});
  }
  if(model==="fp2UnityRootsOrbit"){
    const h=j?3:2;
    return argandTrial({title:"A walk in larger jumps",formula:"\\omega=e^{2\\pi i/12}",
      start:[1,0],result:root(12,h*i),trail:Array.from({length:i+1},(_,k)=>root(12,h*k)),rings:[1],
      bridge:"(\\omega^{"+h+"})^{"+i+"}=\\omega^{"+(h*i%12)+"}",
      guide:"Each jump skips vertices. Find the first step back to the open circle. Change the jump and repeat.",
      hint:"The first return is the smallest positive step count whose product with the jump is divisible by twelve."});
  }
  if(model==="fp2UnityRootsSum"){
    const n=j?6:5;
    const trail:Complex[]=[[0,0]];
    for(let k=0;k<n;k++){
      const [x,y]=trail[k],[a,b]=root(n,i*k);
      trail.push([x+a,y+b]);
    }
    return argandTrial({title:"Successive vector sums",formula:"q=e^{2\\pi i\\cdot "+i+"/"+n+"}",
      start:root(n,i),result:trail[n],trail,rings:[1],label:"Sum",
      bridge:"S=\\sum_{k=0}^{"+(n-1)+"}q^k",
      guide:"The open circle gives the ratio. Starting at zero, the first step adds 1. Find the exponents that prevent a return to zero.",
      hint:"A repeated shorter cycle still closes. Only a ratio equal to one makes every step point to the right."});
  }
  if(model==="fp2UnityRootsPair"){
    const n=j?8:7,a=root(n,i),b=root(n,n-i);
    return argandTrial({title:"Conjugates and factors",formula:"\\alpha=e^{2\\pi i\\cdot "+i+"/"+n+"}",
      start:a,result:b,trail:[a,b],rings:[1],
      bridge:"x^2-2\\cos("+2*i+"\\pi/"+n+")x+1",
      guide:"The two endpoints are a conjugate pair. Check the angles and use the vertical chord to read their common real part.",
      hint:"Multiply the two linear factors. The constant is one and the coefficient of x is approximately "+display(-2*a[0])+"."});
  }
  const n=j?10:5,w=root(n,i);
  return argandTrial({title:"Two roots give a real sum",formula:"w=e^{2\\pi i\\cdot "+i+"/"+n+"}",
    start:w,result:[2*w[0],0],trail:[[0,0],w,[2*w[0],0]],rings:[1],extent:2,label:"Sum",
    bridge:"w+w^{-1}=2\\cos("+2*i+"\\pi/"+n+")",
    guide:"Add the conjugate as a second step. Compare the resulting real numbers for two indices on opposite sides of the imaginary axis.",
    hint:"The two imaginary parts cancel. Use the sign of the sum to select the correct solution of the quadratic."});
}
function lab(key:FP2UnityRootsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>unityTrial(key,v).report};
}
export const fp2UnityRootsLabs:Record<FP2UnityRootsModel,Activity>={
  fp2UnityRootsPolygon:lab("fp2UnityRootsPolygon","One turn in equal steps",[["root index",0,8,1],["Use eight roots",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2UnityRootsOrbit:lab("fp2UnityRootsOrbit","When does the walk repeat?",[["step number",1,12,1],["Jump three vertices",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2UnityRootsSum:lab("fp2UnityRootsSum","Do the vectors cancel?",[["exponent",0,10,1],["Use six vectors",0,1,1],["View",0,2,1]],[
    "Choose an exponent.","Watch the successive sums.","Identify when the path is a straight line."
  ]),
  fp2UnityRootsPair:lab("fp2UnityRootsPair","Build a real quadratic",[["pair index",1,3,1],["Use an octagon",0,1,1],["View",0,2,1]],[
    "Select a root.","Reflect it across the real axis.","Use the shared real part to find the middle coefficient."
  ]),
  fp2UnityRootsTrace:lab("fp2UnityRootsTrace","Read twice the real part",[["root index",1,4,1],["Use tenth roots",0,1,1],["View",0,2,1]],[
    "Select a vertex.","Add its reflection.","Compare the sign with the side of the imaginary axis."
  ])
};
export const isFP2UnityRootsModel=(key:string):key is FP2UnityRootsModel=>Object.hasOwn(fp2UnityRootsLabs,key);
