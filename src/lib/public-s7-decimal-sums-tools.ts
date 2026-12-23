import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimalString} from "./public-rounding-tools";

export const hundredths=(n:number)=>decimalString(n,2);
export const stepLabel=(n:number)=>(n<0?"−":"+")+hundredths(Math.abs(n));
export function adjust([a,b,sub]:number[]){
  const change=sub?-b:b,step=Math.sign(change)*Math.round(Math.abs(change)/100)*100||0;
  return {change,step,landing:a+step,repair:change-step,finish:a+change};
}
export function sumGap([a,b]:number[]){
  return {sum:a+b,difference:Math.abs(a-b),scale:310/Math.max(1,a,b)};
}
export function decimalJourney(v:number[]){
  const start=v[0],{finish,change}=adjust(v);
  const low=Math.min(start,finish,0),high=Math.max(start,finish,0);
  const axis=(n:number)=>low===high?195:40+310*(n-low)/(high-low);
  return {start,finish,change,axis,cross:start*finish<0};
}
export type DecimalSumsModel="s7Adjust"|"s7SumGap"|"s7CrossZero";
const signed=(label:string):Limit=>[label+" (hundredths)",-9999,9999,1];
const inputs=[signed("Start"),signed("Second number"),["Add (0) or subtract (1)",0,1,1] as Limit];
export const decimalSumsLabs:Record<DecimalSumsModel,Activity>={
  s7Adjust:{title:"Round the second number, then repair",
    fields:[...inputs,["Show correction",0,1,1]],
    guide:["Estimate the result by rounding both amounts. Then keep the first number exact and round just the second to the nearest unit.","Decide whether the first jump travels too far. Show the correction. Swap addition and subtraction and compare the two corrections.","How can a larger subtraction lead to a smaller result? When is this method quicker than columns?"],
    result:v=>{const {repair,finish}=adjust(v);return "Correction "+stepLabel(repair)+" · result "+hundredths(finish);}},
  s7SumGap:{title:"Compare a total and a gap",
    fields:[["A in hundredths",0,9999,1],["B in hundredths",0,9999,1],["Draw together",0,1,1]],
    guide:["Estimate the total and the distance between the two values.","Place the bars end to end for a sum. Align the starts to read the gap. Make the two values equal and compare again.","If both lengths grow by the same amount, which result stays fixed?"],
    result:v=>{const {sum,difference}=sumGap(v);return "Total "+hundredths(sum)+" · gap "+hundredths(difference);}},
  s7CrossZero:{title:"Follow a signed change",
    fields:[...inputs,["Reveal finish",0,1,1]],
    guide:["Name the start. Predict the direction of movement before finding the answer.","Reveal the end. Swap the operation and keep the same two inputs. Change the sign of the second number as well.","Why does subtracting a negative move you in the same direction as adding a positive?"],
    result:v=>{const {change,finish}=decimalJourney(v);return "Move "+stepLabel(change)+" · finish "+hundredths(finish);}}
};
export const isDecimalSumsModel=(m:string):m is DecimalSumsModel=>Object.hasOwn(decimalSumsLabs,m);
