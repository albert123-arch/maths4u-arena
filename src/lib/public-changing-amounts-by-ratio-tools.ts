import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type RatioChangeModel="rcChange"|"rcShape"|"rcChain";
const part=(label:string):Limit=>[label,1,20,1],amount:Limit=["Given amount",1,1200,1];
export const showChange=(n:number)=>Number(n.toFixed(5));
export function changeAmounts([amount,a,b,known]:number[]){
  const divisor=known===1?a:known===2?b:Math.abs(b-a);
  if(!divisor)return null;
  const one=amount/divisor;
  return {one,old:amount*a/divisor,next:amount*b/divisor,difference:amount*(b-a)/divisor,percent:100*(b-a)/a};
}
export function resize([width,height,a,b,lock]:number[]){
  return {width:width*b/a,height:lock?height*b/a:height,similar:!!lock||a===b};
}
export function successive([start,a,b,c,d]:number[]){
  return {mid:start*b/a,end:start*b*d/(a*c),factor:b*d/(a*c)};
}
const before=part("Original parts"),after=part("New parts");
export const ratioChangeLabs:Record<RatioChangeModel,Activity>={
  rcChange:{
    title:"Which length is given?",fields:[amount,before,after,["Known value",1,3,1],["Show amounts",0,1,1]],
    guide:["Read the ratio as original to new. The two strips use the same size of part. Set the known value to original, new or the magnitude of the difference.",
      "Compare the two lengths. Decide whether the amount should increase or decrease. Reveal the amounts and check the change relative to the original.",
      "If the two strips have equal numbers of parts, can a positive difference be given?"],
    result:v=>{const r=changeAmounts(v);return r?"Original "+showChange(r.old)+" · new "+showChange(r.next)+" · change "+showChange(r.percent)+"%":"Equal strips cannot have a positive difference";}
  },
  rcShape:{
    title:"Keep the shape",fields:[part("Width"),part("Height"),before,after,["Scale both lengths",0,1,1]],
    guide:["The two rectangles share their lower left corner. The outline is the original. The shaded rectangle is the new version.",
      "Change the width using the part ratio. Try leaving the height fixed, then scale both lengths. Compare the diagonals.",
      "Why do the diagonals line up when both lengths are multiplied by the same factor?"],
    result:v=>{const r=resize(v);return showChange(r.width)+" by "+showChange(r.height)+(r.similar?" · same shape":" · stretched");}
  },
  rcChain:{
    title:"Change it twice",fields:[amount,before,after,part("Second original parts"),part("Second new parts")],
    guide:["Each ratio is written original to new for that step. The second calculation starts from the result of the first.",
      "Compare the three strips. Change the second ratio until the first and last strips have the same length. Try undoing the first change with its reciprocal.",
      "Why do a 20% rise and a 20% fall leave the final value below the starting value?"],
    result:v=>{const r=successive(v);return "After one "+showChange(r.mid)+" · final "+showChange(r.end)+" · factor "+showChange(r.factor);}
  }
};
export const isRatioChangeModel=(m:string):m is RatioChangeModel=>Object.hasOwn(ratioChangeLabs,m);
