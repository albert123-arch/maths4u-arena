import type {Activity} from "./public-activities";

export type PercentChanges8Model="s8ChooseBase"|"s8ChangeStrip"|"s8ZoomPercent"|"s8ChangeChain"|"s8CompareCharges";
export const tidyPercent=(n:number)=>Number(n.toFixed(5));
export const changeBy=(a:number,p:number)=>a*(100+p)/100;
export function compareBase([a,b,swap]:number[]){
  const first=swap?b:a,last=swap?a:b,diff=last-first;
  return {first,last,diff,size:Math.abs(diff),percent:first===0?null:100*diff/first};
}
export function stagesOfChange([a,p,q,swap]:number[]){
  const middle=changeBy(a,swap?q:p),end=changeBy(middle,swap?p:q);
  return {middle,end,net:100*(end-a)/a,added:changeBy(a,p+q)};
}
export function compareCharges([a,p,f,q,g]:number[]){
  const first=changeBy(a,p)+f,second=changeBy(a,q)+g;
  return {first,second,gap:Math.abs(first-second)};
}
const base=["Original amount",1,10000,1] as const;
const rate=(s:string):[string,number,number,number]=>[s,-100,200,.5];
export const percentChanges8Labs:Record<PercentChanges8Model,Activity>={
  s8ChooseBase:{
    title:"Which amount represents 100%?",
    fields:[[...base],["New amount",0,15000,1],["Reverse the comparison",0,1,1]],
    guide:["Predict the direction of change and identify the reference amount.",
      "Reverse the comparison without changing either number. Compare the size of the difference in units and as a percentage of the reference.",
      "What happens to the percentage if the new reference is zero? Explain why a non-zero denominator matters."],
    result:v=>{
      const {first,size,percent}=compareBase(v);
      return "Base "+first+" · absolute change "+size+" · "+(percent===null?"no percentage rate from a zero base":"signed change "+tidyPercent(percent)+"%");
    }
  },
  s8ChangeStrip:{
    title:"Add or remove part of the original",
    fields:[[...base],["Signed change (%)",-150,250,.5],["Show the change separately",0,1,1]],
    guide:["The original amount is 100%. Predict the size of the piece to add or remove.",
      "Compare a positive and a negative change of the same size. Try a decrease of exactly 100% and then one beyond it.",
      "Which results make sense for the mass of a parcel? Distinguish a direction from a positive size of change."],
    result:([a,p])=>"Absolute change "+tidyPercent(a*Math.abs(p)/100)+" · final "+tidyPercent(changeBy(a,p))+(p< -100?" · below zero":"")
  },
  s8ZoomPercent:{
    title:"Magnify one per cent",
    fields:[[...base],["Hundredths of 1%",0,100,1],["Enlarge the final 1%",0,1,1]],
    guide:["Predict 1% first. Split it into one hundred smaller equal parts.",
      "Change the selected hundredths and magnify the highlighted part. A setting of 25 means 0.25% of the original.",
      "Compare a small percentage of a large amount with a large percentage of a small amount."],
    result:([a,p])=>"1% = "+tidyPercent(a/100)+" · "+p/100+"% = "+tidyPercent(a*p/10000)
  },
  s8ChangeChain:{
    title:"Move the reference after each change",
    fields:[[...base],rate("First change (%)"),rate("Second change (%)"),["Reverse order",0,1,1],["Compare with adding rates",0,1,1]],
    guide:["Predict the first new amount. This amount becomes the base for the second change.",
      "Reverse the two changes without rounding between them. Then compare with simply adding the two rates.",
      "Which quantities are equal after swapping? Explain why the two opposite percentages usually fail to cancel."],
    result:v=>{
      const {middle,end,net}=stagesOfChange(v);
      return "After one "+tidyPercent(middle)+" · final "+tidyPercent(end)+" · overall "+tidyPercent(net)+"%";
    }
  },
  s8CompareCharges:{
    title:"A percentage and a fixed charge",
    fields:[[...base],rate("A change (%)"),["A fee",0,200,1],rate("B change (%)"),["B fee",0,200,1]],
    guide:["Both offers use the same list price. Calculate each percentage change before adding the fixed fee.",
      "Compare the amounts paid. Vary the original and look for a price where the offers tie.",
      "Can the larger discount lead to a larger payment? Which fee would change your decision?"],
    result:v=>{
      const {first,second,gap}=compareCharges(v);
      return "A "+tidyPercent(first)+" · B "+tidyPercent(second)+" · difference "+tidyPercent(gap);
    }
  }
};
export const isPercentChanges8Model=(m:string):m is PercentChanges8Model=>Object.hasOwn(percentChanges8Labs,m);
