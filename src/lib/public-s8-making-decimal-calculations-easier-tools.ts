import type {Activity} from "./public-activities";

import {placeMove} from "./public-s8-multiplying-and-dividing-by-tenths-and-hundredths-tools";

export function stripProduct([x,n,r,add]:number[]){
  const width=n*100+(add?r:-r),big=x*n,change=x*r;
  return {width,first:placeMove(big,2),correction:placeMove(change,4),exact:placeMove(width*x,4)};
}
export function compareOrder([a,b,c,sub]:number[]){
  const signed=sub?-b:b,inside=a+signed;
  return {sum:placeMove(inside,1),part:placeMove(b*c,2),withGroup:placeMove(inside*c,2),without:placeMove(10*a+signed*c,2)};
}
export function shareTotal([a,b,n]:number[]){
  return {first:placeMove(a*n,2),second:placeMove(b*n,2),share:placeMove(a+b,2),rest:placeMove(100-a-b,2),balance:placeMove((100-a-b)*n,2)};
}
export type EfficientDecimalsModel="s8StripProduct"|"s8OperationTree"|"s8ShareSum";
export const efficientDecimalsLabs:Record<EfficientDecimalsModel,Activity>={
  s8StripProduct:{title:"Adjust a nearby whole product",
    fields:[["First factor in hundredths",1,999,1],["Nearby whole factor",1,100,1],["Adjustment in hundredths",0,99,1],["Add instead of subtract",0,1,1],["Show calculation",0,1,1]],
    guide:["Find the area using the whole width. Decide whether a strip must be taken away or added.",
      "The strip has the full height. Multiply it by the change in width to find the correction.",
      "Reverse the adjustment and compare the two answers. Why is the whole product halfway between them?"],
    result:v=>{const a=stripProduct(v);return a.first+(v[3]?" + ":" − ")+a.correction+" = "+a.exact;}},
  s8OperationTree:{title:"Compare the first operation",
    fields:[["First number in tenths",0,99,1],["Second number in tenths",0,99,1],["Multiplier in tenths",0,99,1],["Subtract",0,1,1],["Show values",0,1,1]],
    guide:["Read the left route with brackets and the right route without them. Identify what is multiplied in each.",
      "Predict the two intermediate values and both answers. Switch from addition to subtraction.",
      "Change the multiplier to make the answers agree for every first number. Explain why this works."],
    result:v=>{const t=compareOrder(v);return "Grouped "+t.withGroup+" · ungrouped "+t.without;}},
  s8ShareSum:{title:"Test the parts of a whole",
    fields:[["First hundredths",0,100,1],["Second hundredths",0,100,1],["Total amount",1,120,1],["Show balance",0,1,1]],
    guide:["The full outline is one whole. Read each fraction in hundredths and decide whether the parts fit.",
      "Reveal the balance. A negative value means the requested total exceeds the amount available.",
      "Keep the shares fixed and change the amount. Which fraction stays the same? Find two shares that give exactly one whole."],
    result:v=>{const t=shareTotal(v);return "Shares "+t.first+" and "+t.second+" · balance "+t.balance;}}
};
export const isEfficientDecimalsModel=(m:string):m is EfficientDecimalsModel=>Object.hasOwn(efficientDecimalsLabs,m);
