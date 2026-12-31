import type {Activity} from "./public-activities";
import {argandTrial,polarPoint} from "./public-fp2-argand";
import type {ProofTrial} from "./public-fp1-proof";
import {partialSums} from "./public-fp2-geometric";
export type FP2LinkedComplexModel="fp2LinkedComplexBranch"|"fp2LinkedComplexTriple"|"fp2LinkedComplexNinth"|"fp2LinkedComplexSeries"|"fp2LinkedComplexBinomial";
export function linkedTrial(model:FP2LinkedComplexModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2LinkedComplexBranch"){
    const sign=j?-1:1,r=j?.5:2;
    const w=(k:number)=>polarPoint(r,sign/6+2*k/3);
    return argandTrial({title:"Three cube roots",formula:"z=\\sqrt3+i,\\quad w^3=z^{"+(sign*3)+"}",
      start:[Math.sqrt(3),1],result:w(i),trail:[w(0),w(1),w(2),w(0)],rings:[r],extent:2,
      bridge:"w=z^{"+sign+"}e^{2\\pi i k/3}",
      guide:"The open circle is z. Choose a branch. Compare the two triangles of possible values of w.",
      hint:"Cubing adds three copies of the rotation and multiplies three moduli. Each extra third of a turn disappears on cubing."});
  }
  if(model==="fp2LinkedComplexTriple"){
    const sign=j?-1:1;
    const f=(k:number)=>polarPoint(1,sign*[-7,1,5][k]/18);
    const z=f(i-1);
    return argandTrial({title:"From θ to three times θ",formula:"\\sin3\\theta="+(j?"-":"")+"1/2",
      start:z,result:polarPoint(1,sign*[-7,1,5][i-1]/6),rings:[1],trail:[f(0),f(1),f(2)],
      bridge:"3x-4x^3="+(j?"-":"")+"1/2,\\quad x=\\sin\\theta",
      guide:"The three small points use angles between −π/2 and π/2. Select one. Compare its height with that of the cubed point.",
      hint:"The height of the open circle is a root of the polynomial. The solid dot has the prescribed height after tripling."});
  }
  if(model==="fp2LinkedComplexNinth"){
    const k=[1,2,4][i-1],root=(h:number)=>polarPoint(1,2*h/9),w=root(k);
    return argandTrial({title:"Six primitive ninth roots",formula:"w=e^{"+(2*k)+"\\pi i/9}",
      start:w,result:j?[2*w[0],0]:root(9-k),trail:[1,2,4,5,7,8,1].map(root),rings:[1],extent:2,
      bridge:j?"u=w+w^{-1}":"w^6+w^3+1=0",
      guide:"The dotted polygon skips every root whose cube is 1. Select a pair, then replace the reflected point with the real sum.",
      hint:"The conjugate is the reciprocal. Adding the pair gives twice the real coordinate, the variable in the reduced cubic."});
  }
  if(model==="fp2LinkedComplexSeries"){
    const trail=partialSums([1,0],[.5,-.5],i),[a,b]=trail[i];
    return argandTrial({title:"From a sum to its tail",formula:"q=(1-i)/2,\\quad n="+i,
      start:[1,-1],result:j?[1-a,-1-b]:trail[i],label:j?"Tail":"Partial",trail,
      bridge:j?"R_n=(1-i)q^n":"S_n=(1-i)(1-q^n)",
      guide:"The open circle marks the limit. The dotted walk ends at the partial sum. Switch to the remaining vector drawn from zero.",
      hint:"The partial sum plus the tail must give the same limiting point for every term count."});
  }
  const z=polarPoint(1,1/3);
  const terms=Array.from({length:i},(_,k)=>j?polarPoint(k+1,1-(k-1)/3):polarPoint(1,-(k+1)/3));
  return argandTrial({title:"Two alternating sums",formula:"z=e^{i\\pi/3},\\quad n="+i,
    start:z,result:terms.at(-1)!,trail:terms,
    bridge:j?"-nz(1-z)^{n-1}":"(1-z)^n",
    guide:"The open circle is z. The dotted path links complete sums for powers 1 to n. Apply the index weight and compare the distance at each power.",
    hint:"Although individual steps can be long, the base 1 minus z has modulus one. Compare the lengths of the two final vectors."});
}
function lab(key:FP2LinkedComplexModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>linkedTrial(key,v).report};
}
export const fp2LinkedComplexLabs:Record<FP2LinkedComplexModel,Activity>={
  fp2LinkedComplexBranch:lab("fp2LinkedComplexBranch","Carry a reciprocal through a cube",[["branch",0,2,1],["Use negative powers",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2LinkedComplexTriple:lab("fp2LinkedComplexTriple","Three angles for a cubic",[["angle number",1,3,1],["Negate the sine target",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2LinkedComplexNinth:lab("fp2LinkedComplexNinth","Select a primitive pair",[["pair number",1,3,1],["Add the conjugate",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2LinkedComplexSeries:lab("fp2LinkedComplexSeries","A partial sum and its tail",[["term count",1,8,1],["Show the remainder",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2LinkedComplexBinomial:lab("fp2LinkedComplexBinomial","Use the same base twice",[["power",2,8,1],["Weight by the index",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ])
};
export const isFP2LinkedComplexModel=(key:string):key is FP2LinkedComplexModel=>Object.hasOwn(fp2LinkedComplexLabs,key);
