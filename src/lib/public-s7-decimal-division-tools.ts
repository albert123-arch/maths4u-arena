import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimalString} from "./public-rounding-tools";

export function divideColumns([d,p,n]:number[]){
  const start=decimalString(d,p),whole=start.split(".")[0].length;
  const input=start.replace(".","").split("").map(Number);
  const rows:{digit:number;part:number;answer:number;left:number}[]=[];
  let left=0;
  for(let i=0;i<input.length||left&&i<whole+5;i++){
    const digit=input[i]??0,part=left*10+digit,answer=Math.floor(part/n);
    left=part-n*answer;
    rows.push({digit,part,answer,left});
  }
  const result=rows.map(s=>s.answer).join("");
  const quotient=String(Number(result.slice(0,whole)))+(result.length>whole?"."+result.slice(whole):"");
  return {rows,whole,start,quotient:quotient+(left?"…":""),left};
}
export function rollDivision([a,b,c,d,n]:number[]){
  const amount=1000*a+100*b+10*c+d;
  const rounded=Math.floor((2*amount+10*n)/(20*n));
  return {amount,reading:decimalString(amount,2),rounded:decimalString(rounded,1),hundredths:decimalString(Math.floor(amount/n),2)};
}
export function trialProduct([digits,places,divisor,guess,p]:number[]){
  const common=Math.max(places,p),back=guess*divisor;
  return {back:decimalString(back,p),match:digits*10**(common-places)===back*10**(common-p)};
}
const digits:Limit=["Dividend digits",1,9999,1],places:Limit=["Places in dividend",0,3,1],divisor:Limit=["Divisor",1,24,1];
const die=(label:string):Limit=>[label,1,6,1];
export type DecimalDivisionModel="s7DivideColumns"|"s7MultiplyBack"|"s7FiveRolls"|"s7DivisorTable";
export const decimalDivisionLabs:Record<DecimalDivisionModel,Activity>={
  s7DivideColumns:{title:"One digit at a time",
    fields:[digits,places,divisor,["Columns revealed",0,9,1]],
    guide:["Estimate the quotient first. Put the point above the one in the dividend.","Reveal the digits one at a time. Read how the remainder is exchanged for ten smaller units. Add a zero after the decimal digits if needed.","When is a zero needed in the quotient? A final ellipsis means the division continues after the fifth decimal place."],
    result:v=>{const r=divideColumns(v);return r.start+" ÷ "+v[2]+" = "+r.quotient;}},
  s7MultiplyBack:{title:"Test a possible quotient",
    fields:[digits,places,divisor,["Trial digits",0,9999,1],["Places in trial",0,4,1]],
    guide:["Predict whether the trial answer is too large, too small or exact.","Multiply the trial by the divisor. Compare with the dividend. Move only the place value of the trial and check again.","How can multiplication distinguish two answers written with the same digits in different places?"],
    result:v=>{const r=trialProduct(v);return "Product "+r.back+(r.match?" · exact match":" · different from dividend");}},
  s7FiveRolls:{title:"Five throws, one calculation",
    fields:[die("Tens"),die("Ones"),die("Tenths"),die("Hundredths"),die("Divisor")],
    guide:["Use five throws of a die or make your own five settings. Estimate the quotient to the nearest whole number.","Divide until you know the hundredths digit. Round directly to one decimal place and check the model.","Try a calculation for which the tenths digit increases. Which digit tells you to change it?"],
    result:v=>rollDivision(v).reading+" ÷ "+v[4]+" · "+rollDivision(v).rounded+" to 1 d.p."},
  s7DivisorTable:{title:"Build the divisor table",
    fields:[divisor,["Current amount",0,239,1],["Trial digit",0,9,1]],
    guide:["Choose the greatest digit whose product does not exceed the current amount.","Compare the highlighted product with the amount. Try one digit smaller or larger. An amount at least ten times the divisor needs an earlier quotient digit.","Why must the remainder be smaller than the divisor before bringing down another digit?"],
    result:([d,n,t])=>n>=10*d?"Start a column earlier":n<t*d?"Product too large":n-t*d>=d?"Try a larger digit":"Digit "+t+" · remainder "+(n-t*d)}
};
export const isDecimalDivisionModel=(m:string):m is DecimalDivisionModel=>Object.hasOwn(decimalDivisionLabs,m);
