import type {Activity} from "./public-activities";
import {combine} from "./public-simplifying-tools";

export const quadratic9=(sum:number,product:number)=>combine([1,sum,product],["x²","x",""]);
export function tryFactors9([b,c,u,v]:number[]){
  const sum=u+v,product=u*v,score=Number(b===sum)+Number(c===product);
  const target=quadratic9(b,c),trial=quadratic9(sum,product);
  const pairs=[];
  for(let i=-15;i<=15;i++)for(let j=i;j<=15;j++)if(i*j===c)pairs.push([i,j]);
  return {sum,product,score,target,trial,pairs,report:trial+" · "+score+" of 2 coefficients match"};
}
export function balance9([x,a,d]:number[]){
  const side=x+a,wide=side+d,high=side-d,square=side**2,area=wide*high;
  return {side,wide,high,square,area,report:"Square "+square+" · rectangle "+area+" · difference "+(square-area)};
}
export type Inspect9Model="s9PairHunt"|"s9BorderProof";
export const inspect9Labs:Record<Inspect9Model,Activity>={
  s9PairHunt:{
    title:"Test two signed constants",
    fields:[["Target coefficient of x",-30,30,1],["Target constant",-225,225,1],["First number",-15,15,1],["Second number",-15,15,1],["Show checks",0,1,1],["Show factor pairs",0,1,1]],
    guide:["Choose two signed integers for the brackets. Will the product have the right sign? Check the sum independently.",
      "Inspect the factor pairs in the allowed range if you are stuck. A product match alone does not determine the middle term.",
      "Try exchanging the numbers or changing both signs. State what changes and explain why."],
    result:v=>tryFactors9(v).report
  },
  s9BorderProof:{
    title:"From a square to a rectangle",
    fields:[["Value of x",1,110,1],["Add to x",0,15,1],["Shift between sides",0,12,1],["Show comparison",0,1,1]],
    guide:["Start with a square of side x plus the chosen constant. Move the same amount from the height to the width.",
      "Compare the lost strip with the added strip. Both have the same thickness. What part is missing?",
      "Change x while keeping the shift fixed. Explain why the area difference stays the same for positive dimensions."],
    result:v=>{const r=balance9(v);return r.high>0?r.report:"Reduce the shift to keep both sides positive"}
  }
};
export const isInspect9Model=(m:string):m is Inspect9Model=>Object.hasOwn(inspect9Labs,m);
