import type {Activity} from "./public-activities";
import {argandTrial,polarPoint} from "./public-fp2-argand";
import type {ProofTrial} from "./public-fp1-proof";
import type {Complex} from "./public-p3-complex";
import {partialSums} from "./public-fp2-geometric";
import {display} from "./public-fp1-rational";
export type FP2InfiniteComplexSumsModel="fp2InfiniteComplexSumsTest"|"fp2InfiniteComplexSumsLimit"|"fp2InfiniteComplexSumsShift"|"fp2InfiniteComplexSumsParameter"|"fp2InfiniteComplexSumsTail";
export function infiniteTrial(model:FP2InfiniteComplexSumsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2InfiniteComplexSumsTest"){
    const q=polarPoint(j?1:.75,.5),trail=partialSums([1,0],q,i);
    return argandTrial({title:"A cycle or a limit?",formula:j?"q=i":"q=3i/4",
      start:q,trail,result:trail[i],label:"Partial",
      bridge:"S_{"+i+"}=\\sum_{k=0}^{"+(i-1)+"}q^k",
      guide:"The open circle is q. The dotted path shows successive sums starting at zero. Compare the final step lengths.",
      hint:j?"Every step has length one. Returning to zero every fourth step does not give a limit.":
        "The last step has length about "+display(.75**(i-1))+". Its length tends to zero, and the geometric ratio has modulus below one."});
  }
  if(model==="fp2InfiniteComplexSumsLimit"){
    const sign=j?-1:1,trail=partialSums([1,0],[0,sign/2],i);
    return argandTrial({title:"Reflect the limiting point",formula:"q="+(j?"-":"")+"i/2",
      start:[.8,.4*sign],trail,result:trail[i],label:"Partial",
      bridge:"S_\\infty=\\frac{1}{1-q}=\\frac{4"+(j?"-":"+")+"2i}{5}",
      guide:"The open circle is the limit. Increase the term count. Reverse the rotation and compare both coordinates.",
      hint:"Conjugating every term leaves the real sum unchanged and reverses the sign of the imaginary sum."});
  }
  if(model==="fp2InfiniteComplexSumsShift"){
    const q:Complex=[.5,.5];
    const trail=partialSums(j?[0,.5]:q,q,i);
    return argandTrial({title:"Move the first power",formula:"q=(1+i)/2",
      start:j?[-.5,.5]:[0,1],trail,result:trail[i],label:"Partial",
      bridge:"S_\\infty=q^{"+(1+j)+"}/(1-q)",
      guide:"The open circle gives the limit. The first arrow from zero is q or its square. Switch between them.",
      hint:"Removing the first term q from the sum starting at q moves the limit from i to the point with coordinates −0.5 and 0.5."});
  }
  if(model==="fp2InfiniteComplexSumsParameter"){
    const point=(a:number):Complex=>[1/(1+a*a),a/(1+a*a)];
    const a=i*(j?-1:1)/10;
    return argandTrial({title:"Find the unknown ratio",formula:"q=ai,\\quad a="+a,
      start:[25/34,15/34],result:point(a),label:"Limit",
      trail:Array.from({length:19},(_,k)=>point((k-9)/10)),
      bridge:"S_\\infty=(1+ai)/(1+a^2)",
      guide:"The open circle is the target (25 + 15i) / 34. Each dot is a possible infinite sum. Vary a until the two points coincide.",
      hint:"The real coordinate fixes the magnitude of a. The imaginary coordinate distinguishes a from its negative."});
  }
  const r=j?.75:.5,q:Complex=[0,r],trail=partialSums([1,-r],q,i);
  const gap=display(r**i);
  const trial=argandTrial({title:"Distance still to go",formula:"q="+(j?"3i/4":"i/2")+",\\quad a=1-q",
    start:[1,0],result:trail[i],trail,label:"Partial",
    bridge:"\\lvert S_\\infty-S_{"+i+"}\\rvert=\\lvert q\\rvert^{"+i+"}",
    guide:"With first term a the limit is 1, marked by the open circle. Compare the gap after the same number of steps at two different rates.",
    hint:"The remaining vector is the next power of q. The distance is its modulus."});
  return {...trial,caption:"Gap ≈ "+gap,report:trial.report+" Gap ≈ "+gap+"."};
}
function lab(key:FP2InfiniteComplexSumsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>infiniteTrial(key,v).report};
}
export const fp2InfiniteComplexSumsLabs:Record<FP2InfiniteComplexSumsModel,Activity>={
  fp2InfiniteComplexSumsTest:lab("fp2InfiniteComplexSumsTest","Can these sums settle?",[["term count",1,12,1],["Keep unit length",0,1,1],["View",0,2,1]],[
    "Count the steps.","Compare the lengths.","Test whether the terms tend to zero."
  ]),
  fp2InfiniteComplexSumsLimit:lab("fp2InfiniteComplexSumsLimit","Approach the limit",[["term count",1,10,1],["Turn clockwise",0,1,1],["View",0,2,1]],[
    "Find the limiting point.","Increase the number of terms.","Reflect the walk in the real axis."
  ]),
  fp2InfiniteComplexSumsShift:lab("fp2InfiniteComplexSumsShift","Start later",[["term count",1,10,1],["Omit another term",0,1,1],["View",0,2,1]],[
    "Identify the first power.","Watch the partial sums.","Track the limiting point as the starting index changes."
  ]),
  fp2InfiniteComplexSumsParameter:lab("fp2InfiniteComplexSumsParameter","Reconstruct a ratio",[["tenths",1,9,1],["Take negative values",0,1,1],["View",0,2,1]],[
    "Set the magnitude in tenths.","Compare the two real parts.","Use the imaginary sign to choose the ratio."
  ]),
  fp2InfiniteComplexSumsTail:lab("fp2InfiniteComplexSumsTail","Measure the remaining gap",[["term count",1,10,1],["Shrink more slowly",0,1,1],["View",0,2,1]],[
    "Add one term.","Read the distance left.","Change the decay rate."
  ])
};
export const isFP2InfiniteComplexSumsModel=(key:string):key is FP2InfiniteComplexSumsModel=>Object.hasOwn(fp2InfiniteComplexSumsLabs,key);
