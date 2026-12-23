import type {Activity} from "./public-activities";
import {measure,value} from "./public-fractions-tools";

export function tiles([a,b]:number[]){
  return {whole:Math.floor(a/b),remaining:a%b,part:value(a%b,b),answer:value(a,b)};
}
export function routes([a,b,c,d]:number[]){
  const {available,size,den}=measure([a,b,c,d]);
  return [
    [available+"/"+den+" ÷ "+size+"/"+den,available+" ÷ "+size],
    ["Scale both by "+d,a*d+"/"+b+" ÷ "+c],
    ["Multiply by "+d+"/"+c,a+"/"+b+" × "+d+"/"+c]
  ];
}
export function compareOne([a,b,c,d]:number[]){
  const x=a*d,y=b*c;
  return {x,y,sign:x===y?"=":x<y?"<":">",result:value(x,y)};
}
export type FractionDivisionModel="s7HundredGroups"|"s7DivisionRoutes"|"s7QuotientLine";
export const fractionDivisionLabs:Record<FractionDivisionModel,Activity>={
  s7HundredGroups:{title:"Measure groups on a hundred square",
    fields:[["Cells available",1,100,1],["Cells per group",1,100,1],["Mark groups",0,1,1]],
    guide:["Each cell is one hundredth of the original whole. Predict the number of complete groups.","Mark the groups and look at the last part. Keep the available cells fixed and change the group size.","Why does a remainder of ten cells sometimes mean half a group and sometimes a quarter?"],
    result:v=>{const {whole,part,answer}=tiles(v);return whole+" whole groups · "+part+" of another · quotient "+answer;}},
  s7DivisionRoutes:{title:"Compare three division methods",
    fields:[["Dividend top",1,24,1],["Dividend bottom",1,24,1],["Divisor top",1,24,1],["Divisor bottom",1,24,1],["Method",1,3,1]],
    guide:["Predict whether the answer is above or below one. Identify the amount and the size of each group.","Compare common units, scaling both quantities, and multiplying by the reciprocal. Try a pair with the same denominator.","Which method makes the fewest calculations for your numbers? Check by multiplying the answer by the group size."],
    result:v=>"Quotient "+compareOne(v).result+" · quotient × divisor = "+value(v[0],v[1])},
  s7QuotientLine:{title:"Cross the line at one",
    fields:[["Amount numerator",1,12,1],["Amount denominator",1,12,1],["Group numerator",1,12,1],["Group denominator",1,12,1],["Show quotient",0,1,1]],
    guide:["Compare the two lengths. Would a full group fit more than once, exactly once or less than once?","Keep the amount fixed. Move the group size across it and watch the quotient pass through one.","When the group size gets smaller, why does the number of groups get larger?"],
    result:v=>{const {sign,result}=compareOne(v);return "Quotient "+result+" "+sign+" 1";}}
};
export const isFractionDivisionModel=(m:string):m is FractionDivisionModel=>Object.hasOwn(fractionDivisionLabs,m);
