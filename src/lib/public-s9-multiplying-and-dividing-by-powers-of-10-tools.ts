import type {Activity} from "./public-activities";
export function decimal9(n:number,power:number){
  const a=String(n),index=a.length+power;
  if(index>=a.length)return a+"0".repeat(power);
  const text=index>0?a.slice(0,index)+"."+a.slice(index):"0."+"0".repeat(-index)+a;
  return text.replace(/0+$/,"").replace(/\.$/,"");
}
export function shift9([n,places,exponent,divide]:number[]){
  const move=divide?-exponent:exponent;
  return {move,input:decimal9(n,-places),output:decimal9(n,move-places)};
}
export function scaleShape9([d,a,k]:number[]){
  return {length:decimal9(a,k),original:a**d,power:k*d,factor:decimal9(1,k*d),result:decimal9(a**d,k*d)};
}
export type PowerScale9Model="s9PowerShift"|"s9TileScale";
export const powerScale9Labs:Record<PowerScale9Model,Activity>={
  s9PowerShift:{
    title:"Move the digits on a fixed place-value chart",
    fields:[["Digit block",1,9999,1],["Starting decimal places",0,5,1],["Exponent",-6,6,1],["Divide instead",0,1,1],["Reveal shift",0,1,1]],
    guide:["The digit block 307 with two starting decimal places represents 3.07. Each chart column is labelled with its power of ten. The highlighted column is the units column.",
      "Predict the direction and follow the first non-zero digit. Zero placeholders keep empty columns in a written answer.",
      "Switch multiplication to division and reverse the exponent. Explain why the two changes cancel."],
    result:v=>{const r=shift9(v);return r.input+(v[3]?" ÷ ":" × ")+"10^("+v[2]+") = "+r.output}
  },
  s9TileScale:{
    title:"One step of ten in every direction",
    fields:[["Line, square or cube",1,3,1],["Initial side",1,15,1],["Power for each side",-2,2,1],["Turn (degrees)",0,359,1],["Reveal comparison",0,1,1]],
    guide:["The drawing shows one factor-of-ten step. Count equal parts in a row, then on a face. Turn the cube and think about the layers inside.",
      "For a positive power the gridded whole represents the enlarged measure after one step. For a negative power the small part represents the reduced measure. Repeat the step for a power of two or minus two.",
      "Compare length, area and volume after applying the same power of ten to every side. What happens to the exponent?"],
    result:v=>{const r=scaleShape9(v);return "Measure "+r.original+" × "+r.factor+" = "+r.result}
  }
};
export const isPowerScale9Model=(m:string):m is PowerScale9Model=>Object.hasOwn(powerScale9Labs,m);
