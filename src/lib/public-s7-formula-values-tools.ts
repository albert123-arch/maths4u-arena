import type {Activity} from "./public-activities";

export type FormulaValuesModel="s7Grid"|"s7Formula"|"s7Shop";
export const operations=["Add","Subtract","Multiply","Divide"];
export const signs=["+","−","×","÷"];
export function singleRule([a,b,op]:number[]){
  if(op===0)return String(a+b);
  if(op===1)return String(a-b);
  if(op===2)return String(a*b);
  for(let d=b;d>=1;d--)if(a%d===0&&b%d===0)return b===d?String(a/d):a/d+"/"+b/d;
  return "Undefined";
}
export function dollars(n:number){
  return "$"+Math.floor(n/100)+"."+String(n%100).padStart(2,"0");
}
export function shopTotal([p,q,a,b]:number[]){
  return {first:p*a,second:q*b,total:p*a+q*b};
}
export const formulaValuesLabs:Record<FormulaValuesModel,Activity>={
  s7Grid:{title:"One grid, two measurements",fields:[["Columns",1,14,1],["Rows",1,12,1],["Trace outside",0,1,1]],
    guide:["Each cell is one square unit. What should you count for the area?","Change one dimension. Trace the boundary and compare the new perimeter with the old one.","Why can the same two input numbers give different answers with different units?"],
    result:([a,b])=>"Area "+a*b+" square units · perimeter "+(2*a+2*b)+" units"},
  s7Formula:{title:"One operation, three values",fields:[["Input a",-120,240,1],["Input b",1,90,1],["Operation",0,3,1],["Hidden value",0,3,1]],
    guide:["The rule gives a total T from a and b. Predict the output or a missing input.","Hide one value. Recover it by reversing the operation. Keep b positive. Choose a different operation for the same inputs.","If a is zero, can you always recover b from a and T? Find an example where more than one b works."],
    result:v=>"T = "+v[0]+" "+signs[v[2]]+" "+v[1]+" = "+singleRule(v)},
  s7Shop:{title:"A receipt in two units",fields:[["Price p in cents",0,1000,1],["Price q in cents",0,1000,1],["Count of p",0,12,1],["Count of q",0,12,1],["Show dollars",0,1,1]],
    guide:["Choose how many of each item to buy. What operation gives each line total?","Use cents for both prices. Add the two line totals. Switch to dollars to check. Try zero for one item count.","Explain why the same basket gives a number one hundred times as large in cents as it does in dollars."],
    result:v=>{
      const total=shopTotal(v).total;
      return "Total "+total+" cents · "+dollars(total);
    }}
};
export const isFormulaValuesModel=(m:string):m is FormulaValuesModel=>Object.hasOwn(formulaValuesLabs,m);
