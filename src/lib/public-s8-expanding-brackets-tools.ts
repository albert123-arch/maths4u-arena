import type {Activity} from "./public-activities";

import {unitTerm,combine} from "./public-simplifying-tools";

const letter=(n:number)=>n===0?"":n===1?"x":"x"+"⁰¹²³⁴"[n];
export function expandPair([k,p,a,q,b]:number[]){
  const factors=[letter(p),letter(q),letter(p+q)];
  const outside=unitTerm(k,factors[0]),first=unitTerm(a,factors[1]);
  const left=unitTerm(k*a,factors[2]),right=unitTerm(k*b,factors[0]);
  return {outside,first,left,right,expanded:combine([k*a,k*b],[factors[2],factors[0]])};
}
export type ExpandTermsModel="s8Products";
export const expandTermsLabs:Record<ExpandTermsModel,Activity>={
  s8Products:{title:"Track the common factor",
    fields:[["Outside coefficient",-10,10,1],["Outside power of x",0,2,1],["First coefficient",-10,10,1],["First power of x",1,2,1],["Second term",-12,12,1],["Steps shown",0,2,1],["Read in reverse",0,1,1]],
    guide:["Follow each path from the common factor. Multiply coefficients and count all copies of x. A power of zero gives a number without x.",
      "Open one path at a time. Reverse the sign of the outside coefficient. Predict which signs must change.",
      "Read in reverse to rebuild the bracket. With a non-zero outside coefficient, divide each term by the shared factor. Try a larger common factor and explain when the factorisation is complete."],
    result:v=>"Expanded · "+expandPair(v).expanded}
};
export const isExpandTermsModel=(m:string):m is ExpandTermsModel=>Object.hasOwn(expandTermsLabs,m);
