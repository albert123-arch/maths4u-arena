import type {Activity} from "./public-activities";
import {argandTrial,polarPoint} from "./public-fp2-argand";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2ComplexRootsModel="fp2ComplexRootsCube"|"fp2ComplexRootsSpacing"|"fp2ComplexRootsFifths"|"fp2ComplexRootsInverse"|"fp2ComplexRootsPrincipal";
export function branchTrial(model:FP2ComplexRootsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2ComplexRootsCube"){
    const a=j?1:.5;
    const root=(k:number)=>polarPoint(1,(a+2*k)/3);
    return argandTrial({title:"Three equally spaced roots",formula:j?"z^3=-1":"z^3=i",
      start:polarPoint(1,a),result:root(i),trail:Array.from({length:4},(_,k)=>root(k)),rings:[1],
      bridge:j?"\\theta_k=(1+2k)\\pi/3":"\\theta_k=(1+4k)\\pi/6",
      guide:"Advance k beyond two. Compare each new point with the first three, then change the input.",
      hint:"The argument before division can change by a whole turn. After dividing by three this gives a third of a turn."});
  }
  if(model==="fp2ComplexRootsSpacing"){
    const root=(k:number)=>polarPoint(1,(1+2*k)/i);
    return argandTrial({title:"A changing polygon",formula:"z^{"+i+"}=-1",
      start:[-1,0],result:root(j),rings:[1],trail:Array.from({length:i+1},(_,k)=>root(k)),
      bridge:"\\Delta\\theta=2\\pi/"+i,
      guide:"Choose the order of the root and compare the first two points. Look for a real root at odd orders.",
      hint:"All roots have modulus one. A negative real root occurs at odd orders because an odd power preserves the minus sign."});
  }
  if(model==="fp2ComplexRootsFifths"){
    const f=(k:number)=>polarPoint(1,(.5+2*k)/5);
    const g=(k:number)=>polarPoint(1,(j?2:1)*(.5+2*k)/5);
    return argandTrial({title:"Walk around five roots",formula:j?"z=w_k^2,\\quad w_k^5=i":"z=w_k,\\quad w_k^5=i",
      start:f(i),result:g(i),rings:[1],trail:Array.from({length:6},(_,k)=>g(k)),
      bridge:j?"z^5=i^2=-1":"w_k=e^{i(1+4k)\\pi/10}",
      guide:"Take a fifth root as input. Square all five and follow the order of the dots as the index changes.",
      hint:"Squaring doubles the angle step. Two and five are coprime, so the star visits every vertex before returning."});
  }
  if(model==="fp2ComplexRootsInverse"){
    const f=(k:number)=>polarPoint(2,(1+2*k)/3);
    const g=(k:number)=>polarPoint(j ? 0.5 : 2,(j?-1:1)*(1+2*k)/3);
    return argandTrial({title:"Across the unit circle",formula:j?"z=1/w_k,\\quad w_k^3=-8":"z=w_k,\\quad w_k^3=-8",
      start:f(i),result:g(i),extent:2,rings:[1,2,.5],trail:Array.from({length:4},(_,k)=>g(k)),
      bridge:j?"z^3=-1/8":"w_k=2e^{i(1+2k)\\pi/3}",
      guide:"Compare a cube root with its reciprocal. The middle circle has radius one.",
      hint:"Inversion changes the radius from two to one half and reverses the argument. The order round the triangle reverses."});
  }
  const v=3*i,wrapped=v>4?v-8:v<=-4?v+8:v;
  return argandTrial({title:"Which angle is halved?",start:polarPoint(1,i/4),result:polarPoint(1,(j?wrapped:v)/8),
    rings:[1],trail:[polarPoint(1,v/8),polarPoint(1,v/8+1)],
    formula:j?"W=e^{ik\\pi/4},\\quad z=\\sqrt{W^3}":"W=e^{ik\\pi/4},\\quad z=W^{3/2}",
    bridge:j?"\\arg z=\\tfrac12\\arg(W^3)":"z=\\exp(3i\\arg(W)/2)",
    guide:"Use the principal argument in each operation. Compare the marked result with both solutions of the squared equation.",
    hint:"If cubing requires a whole turn to return to the principal interval, halving the reduced angle selects the opposite root."});
}
function lab(key:FP2ComplexRootsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>branchTrial(key,v).report};
}
export const fp2ComplexRootsLabs:Record<FP2ComplexRootsModel,Activity>={
  fp2ComplexRootsCube:lab("fp2ComplexRootsCube","Three cube roots",[["root index",0,5,1],["Start at minus one",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2ComplexRootsSpacing:lab("fp2ComplexRootsSpacing","Change the order",[["order",2,9,1],["Select the next root",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2ComplexRootsFifths:lab("fp2ComplexRootsFifths","Coprime powers",[["root index",0,4,1],["Square each root",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2ComplexRootsInverse:lab("fp2ComplexRootsInverse","Invert the roots",[["root index",0,2,1],["Take reciprocals",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2ComplexRootsPrincipal:lab("fp2ComplexRootsPrincipal","Compare principal choices",[["angle index",-3,4,1],["Cube before taking the root",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ])
};
export const isFP2ComplexRootsModel=(key:string):key is FP2ComplexRootsModel=>Object.hasOwn(fp2ComplexRootsLabs,key);
