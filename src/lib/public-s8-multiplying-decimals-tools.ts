import type {Activity} from "./public-activities";

import {byFigures,decimalString} from "./public-rounding-tools";
import {placeMove} from "./public-s8-multiplying-and-dividing-by-tenths-and-hundredths-tools";

export function pairedProduct([a,p,b,q]:number[]){
  const x=decimalString(a,p),y=decimalString(b,q),left=byFigures(a,p,1),right=byFigures(b,q,1);
  const estimate=Number((Number(left)*Number(right)).toFixed(6));
  return {x,y,places:p+q,whole:a*b,exact:decimalString(a*b,p+q),estimate,left,right};
}
export function areaParts([a,b]:number[]){
  const w=[a-a%10,a%10],h=[b-b%10,b%10];
  const parts=h.flatMap(y=>w.map(x=>x*y));
  return {w,h,parts,total:parts.reduce((s,x)=>s+x,0)};
}
export function factorPairs([a,b,n]:number[]){
  return Array.from({length:5},(_,i)=>[placeMove(a,i-1),placeMove(b,n-i+1)]);
}
export type ScaledProductsModel="s8MultiplyPlaces"|"s8DecArea"|"s8FactorWeb";
export const scaledProductsLabs:Record<ScaledProductsModel,Activity>={
  s8MultiplyPlaces:{title:"Estimate, then locate the point",
    fields:[["First signed digits",-999,999,1],["First places",0,3,1],["Second signed digits",-999,999,1],["Second places",0,3,1],["Reveal stage",0,2,1]],
    guide:["First predict the sign. Estimate by rounding each factor to one significant figure. Compare your estimate with the first reveal.",
      "Multiply the signed integers. The total number of decimal places controls the scale. Check the original product against your estimate.",
      "Increase just one places setting. Then decrease the other by one if possible. Does the product return to its starting value?"],
    result:v=>{const r=pairedProduct(v);return "Estimate "+r.estimate+" · exact "+r.exact;}},
  s8DecArea:{title:"Partition the rectangle",
    fields:[["Width in tenths",1,99,1],["Height in tenths",1,99,1],["Cells revealed",0,4,1]],
    guide:["Split both side lengths into whole units and tenths. The four regions represent the four products. Zero-width or zero-height regions contribute zero.",
      "Expose the regions one at a time. Name the corresponding product before exposing each one. Add them in hundredths.",
      "Try dimensions smaller than one. Which regions disappear and why does multiplying two tenths produce a hundredth?"],
    result:v=>{const a=areaParts(v);return a.parts.join(" + ")+" hundredths = "+decimalString(a.total,2);}},
  s8FactorWeb:{title:"Keep the centre product fixed",
    fields:[["First digits",1,99,1],["Second digits",1,99,1],["Total places",1,3,1],["Selected pair",1,5,1],["Reveal partner",0,1,1]],
    guide:["The centre is a target product. Choose a branch and predict the missing second factor.",
      "Reveal one partner and move to an adjacent branch. Explain why one factor grows as the other shrinks.",
      "Keep the centre fixed and write a new pair beyond the five shown. Check your pair by multiplication."],
    result:v=>factorPairs(v)[v[3]-1].join(" × ")+" = "+placeMove(v[0]*v[1],v[2])}
};
export const isScaledProductsModel=(m:string):m is ScaledProductsModel=>Object.hasOwn(scaledProductsLabs,m);
