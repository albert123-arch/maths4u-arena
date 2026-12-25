import type {Activity} from "./public-activities";

export type SimplifyRatios8Model="s8EqualGroups"|"s8RatioUnits"|"s8OverlayRects";
export function reduceParts(values:number[]){
  const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
  const divisor=values.reduce(gcd);
  return {divisor,parts:values.map(n=>n/divisor)};
}
export function splitParts8([a,b,c,d]:number[]){
  const list=c?[a,b,c]:[a,b],valid=list.every(n=>n%d===0);
  return {list,valid,...reduceParts(list)};
}
export const unitSizes=[10,60,100,1000,24,7];
export function matchUnits8([a,b,unit,reverse]:number[]){
  const whole=Math.round(100*a)*unitSizes[unit],small=b*100;
  const list=reverse?[small,whole]:[whole,small];
  return {list:list.map(n=>n/100),...reduceParts(list)};
}
export const simplifyRatios8Labs:Record<SimplifyRatios8Model,Activity>={
  s8EqualGroups:{
    title:"Can every term be divided?",
    fields:[["First count",1,10000,1],["Second count",1,10000,1],["Third count (0 for two terms)",0,10000,1],["Trial group count",1,200,1]],
    guide:["Predict a common divisor for all the counts. Each bar shows one quantity. Its shaded end is the remainder after dividing into the chosen number of groups.",
      "Try different group counts. Compare the number in each group with the remainder. Look for the largest number of identical groups using everything.",
      "Explain why a number dividing only two terms in a three-part ratio is insufficient."],
    result:v=>{const {divisor,parts,valid}=splitParts8(v);return (valid?"Exact groups":"Remainder present")+" · HCF "+divisor+" · simplest "+parts.join(" : ")}
  },
  s8RatioUnits:{
    title:"Use one measuring unit",
    fields:[["Amount in larger units",.01,100,.01],["Amount in smaller units",1,10000,1],["Conversion choice (see buttons)",0,5,1],["Smaller unit quantity first",0,1,1]],
    guide:["Choose how many small units make one large unit. For example, choose 60 for hours and minutes. The bars use the smaller unit throughout.",
      "Reverse the order and compare the new ratio. Test quantities that become equal only after conversion.",
      "Why would simply crossing out the original units change the comparison?"],
    result:v=>{const {list,parts}=matchUnits8(v);return "Same unit "+list.join(" : ")+" · simplest "+parts.join(" : ")}
  },
  s8OverlayRects:{
    title:"Stack similar rectangles",
    fields:[["First width",1,12,1],["First height",1,12,1],["Number of rectangles",1,6,1],["Join the corners",0,1,1]],
    guide:["Draw a rectangle and enlarge both sides by the same whole factor. Stack the copies with their lower left corners together.",
      "Join the opposite corners. Change the two original dimensions and see which line passes through the corners now.",
      "Explain why the side ratio stays constant and why the corner line passes through the origin."],
    result:([a,b,n])=>"Largest "+a*n+" by "+b*n+" · width to height "+reduceParts([a,b]).parts.join(" : ")
  }
};
export const isSimplifyRatios8Model=(m:string):m is SimplifyRatios8Model=>Object.hasOwn(simplifyRatios8Labs,m);
