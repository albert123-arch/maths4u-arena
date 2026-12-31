import type {Activity} from "./public-activities";
import {argandTrial,polarPoint} from "./public-fp2-argand";
import type {ProofTrial} from "./public-fp1-proof";
import type {Complex} from "./public-p3-complex";
import {display} from "./public-fp1-rational";
export type FP2BinomialSumsModel="fp2BinomialSumsComplete"|"fp2BinomialSumsPhase"|"fp2BinomialSumsSign"|"fp2BinomialSumsParity"|"fp2BinomialSumsWeight";
export function binomialTrial(model:FP2BinomialSumsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const phase=model==="fp2BinomialSumsPhase",sign=model==="fp2BinomialSumsSign";
  const filtered=model==="fp2BinomialSumsParity";
  const weighted=model==="fp2BinomialSumsWeight"&&j===1;
  const omit=model==="fp2BinomialSumsComplete"&&j===1;
  const n=phase?3+j:i,t=phase?i/6:sign?1/3:.5;
  const trail:Complex[]=[[0,0]];
  let coefficient=1;
  for(let k=0;k<=n;k++){
    if(k>0)coefficient=coefficient*(n-k+1)/k;
    if((omit||weighted)&&k===0||filtered&&k%2!==j)continue;
    const m=coefficient*(weighted?k:1)*(sign&&j&&k%2?-1:1);
    const [u,v]=polarPoint(1,t*k),[x,y]=trail.at(-1)!;
    trail.push([x+m*u,y+m*v]);
  }
  const points={start:polarPoint(1,t),result:trail.at(-1)!,trail,label:"Sum"};
  const lead="The input is z. Follow the dotted steps from zero. ";
  if(phase){
    return argandTrial({...points,title:"The signed half-angle",formula:"z=e^{i\\theta},\\quad \\theta="+i+"\\pi/6",
      bridge:"(1+z)^{"+n+"}=(2\\cos(\\theta/2))^{"+n+"}e^{"+n+"i\\theta/2}",
      guide:lead+"Move the angle past π. Look for the zero sum and compare the effect of a negative scale on odd and even powers.",
      hint:"The signed scale before raising to the power is about "+display(2*Math.cos(t*Math.PI/2))+". Use its absolute value for a modulus."});
  }
  if(sign){
    return argandTrial({...points,title:"Alternating coefficients",formula:"z=e^{i\\pi/3},\\quad n="+n,
      bridge:j?"\\sum_{k=0}^n(-1)^k\\binom{n}{k}z^k=(1-z)^n":"\\sum_{k=0}^n\\binom{n}{k}z^k=(1+z)^n",
      guide:lead+"Reverse just the odd vectors. Compare the modulus of the result before and after the switch.",
      hint:"With this z, the base 1 minus z has modulus one. The base 1 plus z has modulus √3."});
  }
  if(filtered){
    return argandTrial({...points,title:"One parity at a time",formula:"z=i,\\quad n="+n,
      bridge:"\\frac{(1+i)^n"+(j?"-":"+")+"(1-i)^n}{2}",
      guide:lead+"Keep even indices or odd ones. Watch which axis contains the whole walk.",
      hint:"Even powers of i are real. Odd powers are purely imaginary. The difference of the two expansions keeps twice the odd contribution."});
  }
  if(model==="fp2BinomialSumsWeight"){
    return argandTrial({...points,title:"An extra factor of k",formula:"z=i,\\quad n="+n,
      bridge:weighted?"\\sum_{k=1}^n k\\binom{n}{k}i^k=ni(1+i)^{n-1}":"\\sum_{k=0}^n\\binom{n}{k}i^k=(1+i)^n",
      guide:lead+"Weight each term by k. The constant disappears, the first power stays fixed and later steps stretch.",
      hint:"The new coefficient is n times a coefficient from the preceding binomial row. The extra power of i turns the sum through a quarter turn."});
  }
  return argandTrial({...points,title:"A binomial walk",formula:"z=i,\\quad n="+n,
    bridge:"\\sum_{k="+(omit?"1":"0")+"}^n\\binom{n}{k}i^k=(1+i)^n"+(omit?"-1":""),
    guide:lead+"Remove the constant and track the horizontal displacement of the endpoint.",
    hint:"The term with index zero is 1. Removing it changes the real part by minus one while leaving the imaginary part unchanged."});
}
function lab(key:FP2BinomialSumsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>binomialTrial(key,v).report};
}
export const fp2BinomialSumsLabs:Record<FP2BinomialSumsModel,Activity>={
  fp2BinomialSumsComplete:lab("fp2BinomialSumsComplete","Begin at the correct index",[["power",2,6,1],["Drop the constant",0,1,1],["View",0,2,1]],[
    "Choose a setting.","Follow the binomial vectors from zero.","Read both parts of the sum."
  ]),
  fp2BinomialSumsPhase:lab("fp2BinomialSumsPhase","Vary the half-angle",[["angle index",0,12,1],["Use fourth power",0,1,1],["View",0,2,1]],[
    "Choose a setting.","Follow the binomial vectors from zero.","Read both parts of the sum."
  ]),
  fp2BinomialSumsSign:lab("fp2BinomialSumsSign","Switch the binomial sign",[["power",2,6,1],["Alternate signs",0,1,1],["View",0,2,1]],[
    "Choose a setting.","Follow the binomial vectors from zero.","Read both parts of the sum."
  ]),
  fp2BinomialSumsParity:lab("fp2BinomialSumsParity","Filter by parity",[["power",2,7,1],["Keep odd terms",0,1,1],["View",0,2,1]],[
    "Choose a setting.","Follow the binomial vectors from zero.","Read both parts of the sum."
  ]),
  fp2BinomialSumsWeight:lab("fp2BinomialSumsWeight","Weight each vector by its index",[["power",2,6,1],["Apply index weights",0,1,1],["View",0,2,1]],[
    "Choose a setting.","Follow the binomial vectors from zero.","Read both parts of the sum."
  ])
};
export const isFP2BinomialSumsModel=(key:string):key is FP2BinomialSumsModel=>Object.hasOwn(fp2BinomialSumsLabs,key);
