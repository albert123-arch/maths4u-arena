import type {Activity} from "./public-activities";

import {mixedLabel} from "./public-s8-subtracting-mixed-numbers-tools";
import {highestFactor} from "./public-equivalent-tools";
import type {Limit} from "./public-number-tools";

export type ScaleMixedModel="s8Partition"|"s8StripArea"|"s8WholeHit";
const parts:Limit[]=[["Copies",1,24,1],["Whole part",1,12,1],["Numerator",1,15,1],["Denominator",2,16,1]];

export function scaledParts([n,w,p,d]:number[]){
  const first=d/highestFactor(p,d);
  const total=n*(w*d+p);
  return {proper:p<d,whole:n*w,units:n*p,first,total,answer:mixedLabel(total,d),estimate:n*Math.round(w+p/d),
    multiple:first*(w*d+p)/d};
}
function label(v:number[]){
  const {proper,whole,units,answer}=scaledParts(v);
  return proper?whole+" + "+mixedLabel(units,v[3])+" = "+answer:"Keep the numerator below the denominator";
}

export const scaleMixedLabs:Record<ScaleMixedModel,Activity>={
  s8Partition:{
    title:"Partition a mixed product",fields:[...parts,["Collect the fractional pieces",0,1,1]],
    guide:["What is the approximate product if you round the mixed number to the nearest whole, with halves rounded up?",
      "Each row is one copy with a whole part and a fractional strip. Collect the pieces, then compare the two partial products with your estimate.",
      "When is cancelling with the multiplier quicker than making an improper fraction?"],
    result:label
  },
  s8StripArea:{
    title:"Measure a rectangle by strips",fields:[...parts,["Show split",0,1,1]],
    guide:["The height counts strips of unit height. Which part of the width is less than one unit?",
      "Split the rectangle at the whole-number width. Keep the height fixed while you change the fractional width.",
      "Explain how to find the total area by calculating two smaller areas. Check the units."],
    result:v=>label(v)+(v[2]<v[3]?" square units":"")
  },
  s8WholeHit:{
    title:"Find the first whole product",fields:[...parts,["Show whole products",0,1,1]],
    guide:["Which is the first positive multiplier that turns the mixed number into a whole number?",
      "Each marker stands for a multiplier from 1 to 24. Reveal all the whole products. Change the numerator while keeping the same denominator.",
      "Explain the spacing by reducing the fractional part. What happens if you change only the whole part?"],
    result:v=>{
      const {proper,first,multiple,answer}=scaledParts(v);
      return proper?"First multiplier "+first+" gives "+multiple+" · selected product "+answer:label(v);
    }
  }
};
export const isScaleMixedModel=(m:string):m is ScaleMixedModel=>Object.hasOwn(scaleMixedLabs,m);
