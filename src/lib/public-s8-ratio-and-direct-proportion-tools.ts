import type {Activity} from "./public-activities";

import {shareText8} from "./public-s8-sharing-in-a-ratio-tools";
import {reduceParts} from "./public-s8-simplifying-ratios-tools";

export type RatioDirect8Model="s8WholeBars"|"s8BatchTest"|"s8RatioScale";
export function compareFirst8([a,b,c,d]:number[]){
  const left=a*(c+d),right=c*(a+b),den=(a+b)*(c+d);
  return {left,right,den,order:left===right?"equal":left>right?"A larger":"B larger"};
}
export function possible8([a,b,total]:number[]){
  const {parts:[p,q]}=reduceParts([a,b]);
  const size=p+q,below=Math.floor(total/size)*size,above=Math.ceil(total/size)*size;
  return {p,q,size,below,above,valid:below===total};
}
export function scaleRule8([a,b,n]:number[]){
  return {first:a*n,second:b*n,total:(a+b)*n,rate:shareText8(b,a),share:shareText8(a,a+b)};
}
const weight=(s:string):[string,number,number,number]=>[s,1,60,1];
export const ratioDirect8Labs:Record<RatioDirect8Model,Activity>={
  s8WholeBars:{
    title:"Place equal wholes together",
    fields:[weight("A first"),weight("A second"),weight("B first"),weight("B second"),["Use a common denominator",0,1,1]],
    guide:["The bars have the same total length. Predict which first ingredient occupies more of a whole.",
      "Read each part-to-whole fraction. Express the two fractions over the product of the totals to compare without rounding.",
      "Scale both ingredients of one mixture by the same factor. Explain the effect on its fraction and on the comparison."],
    result:v=>{const {left,right,den,order}=compareFirst8(v);return "A "+left+"/"+den+" · B "+right+"/"+den+" · "+order}
  },
  s8BatchTest:{
    title:"Can that be the total?",
    fields:[weight("A parts"),weight("B parts"),["Total objects",1,1000,1]],
    guide:["Simplify the ratio. Predict the smallest whole batch containing both categories.",
      "Compare the chosen total with the nearest multiples of the batch size. Move to a possible total.",
      "Explain why multiplying both ratio terms by a common number does not change the possible totals."],
    result:v=>{const {size,below,above,valid}=possible8(v);return "Batch "+size+" · "+(valid?"possible total":"neighbours "+below+" and "+above)}
  },
  s8RatioScale:{
    title:"Scale a pair together",
    fields:[weight("First quantity"),weight("Second quantity"),["Scale factor",.5,30,.5],["Show the original pair",0,1,1]],
    guide:["Predict both values when the scale factor changes. Trace the two quantities on separate number lines.",
      "Try factors below one and above one. Compare second divided by first with first divided by total.",
      "Which quotient stays fixed? Explain why adding the same number to both values usually changes the ratio."],
    result:v=>{const r=scaleRule8(v);return "Pair "+r.first+" and "+r.second+" · second per first "+r.rate+" · first share "+r.share}
  }
};
export const isRatioDirect8Model=(m:string):m is RatioDirect8Model=>Object.hasOwn(ratioDirect8Labs,m);
