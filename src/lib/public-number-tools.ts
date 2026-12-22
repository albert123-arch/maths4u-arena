import { type Card, type Model } from "./public-lesson";
import {activities,isActivity} from "./public-activities";
import {isPowerModel,powerFields} from "./public-power-tools";
import {assessProduct,isPrimeModel,primeLabs} from "./public-prime-tools";
import {factorLabs,isFactorModel,firstMeeting} from "./public-factor-tools";

export const inputGuide = {
  bearing:"Write a three-figure bearing from 000 to 359, for example 016 or 245°. The degree sign is optional.",
  reduced:"Give a single reduced fraction or expression. Put sums and product denominators in brackets, for example (x+3)/(2x) or 5/((x-2)(x+1)). Use ^ for powers. Keep excluded values in your working.",
  factorised:"Write a product of factors. Take out every common integer and letter, for example 3x(2x - 5). Use brackets and ^ for powers.",
  collected:"Collect like terms and multiply the numbers. Write each letter once per term, using powers where needed. For example, type 6x^2y - 5 or -5 + 6yx^2.",
  expression:"Use the letters in the question. Type 3x or 3*x, (x+1)/2 for a fraction and x^2 for a square. Equivalent expressions are accepted.",
  precision:"Write the decimal as requested, including any required final zeros. Use a decimal point and no units.",
  product:"Write the prime product in any order. Use ×, x or * and ^ for powers, for example 2^3 × 5.",
  pick:"Choose every correct card. Tap again to remove a choice.",
  ordered:"Enter one value per box, in the order requested.",
  set:"Give one value per box, in any order. Use each value once.",
  digits:"Use digits. Groups of three may be separated by commas or spaces.",
  words:"Use English words. Commas and hyphens are optional.",
  simplest:"Type a fraction in lowest terms, for example −3/4.",
  value:"Enter one number. A decimal or an equivalent fraction is accepted."
};

const clean = (s:string)=>s.trim().replace(/−/g,"-");
function ratio(value:string) {
  const v=clean(value);
  if(v.length>40)return;
  const fraction=v.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
  if(fraction&&BigInt(fraction[2])!==BigInt(0))return [BigInt(fraction[1]),BigInt(fraction[2])];
  if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(v))return;
  return [BigInt(v.replace(".","")),BigInt("1"+"0".repeat(v.split(".")[1]?.length??0))];
}
export type Result={correct:boolean;message:string};
export const usesExpressionCheck=(c:Card)=>c.format==="expression"||c.format==="collected"||c.format==="factorised"||c.format==="reduced";
export function assess(c:Card,values:string[]):Result {
  const no=(message:string)=>({correct:false,message});
  const yes={correct:true,message:"Correct. Can you justify your answer?"};
  const retry=no(c.hint);
  if(!values.length||values.some(s=>!s.trim()))return no(c.choices?"Choose at least one card.":"Complete each answer box.");
  if(usesExpressionCheck(c))return no(inputGuide[c.format]);
  if(c.format==="product")return assessProduct(c.answer,values);
  if(c.choices) {
    const target=c.answer.split("|");
    if(new Set(values).size!==values.length||values.some(s=>!target.includes(s)))return retry;
    return values.length===target.length?yes:no("Every choice so far fits. Look for another.");
  }
  if(c.format==="bearing"){
    const expected=c.answer.split(",");
    if(values.length!==expected.length)return no("Use one box for each bearing.");
    for(const [i,raw] of values.entries()){
      const digits=raw.trim().replace(/\s*°$/,"");
      if(!/^\d{3}$/.test(digits)||Number(digits)>=360)return no(inputGuide.bearing);
      if(digits!==expected[i])return retry;
    }
    return yes;
  }
  if(c.format==="precision"){
    const expected=c.answer.split(",");
    if(values.length!==expected.length)return no("Use one box for each answer.");
    for(const [i,raw] of values.entries()){
      const s=clean(raw);
      if(!/^[+-]?(?:\d+|\d*\.\d+)$/.test(s))return no(inputGuide.precision);
      if(Number(s)!==Number(expected[i]))return retry;
      if((s.split(".")[1]?.length??0)!==(expected[i].split(".")[1]?.length??0))
        return no("The value in box "+(i+1)+" is right. Check the written accuracy, including any final zeros.");
    }
    return yes;
  }
  if(c.format==="words") {
    const words=(s:string)=>s.toLowerCase().replace(/[,\s-]+/g," ").trim().replace(/hundred and /g,"hundred ");
    return values.length===1&&words(values[0])===words(c.answer)?yes:retry;
  }
  if(c.format==="digits") {
    const s=values[0].trim().replace(/[\u202f\u00a0]/g," ");
    if(!/^(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,3}(?: \d{3})+)$/.test(s))return no(inputGuide.digits);
    return values.length===1&&s.replace(/[ ,]/g,"")===c.answer?yes:retry;
  }
  const target=c.answer.split(",").map(s=>ratio(s)!);
  if(values.length!==target.length)return no("Use one box for each value.");
  for(const raw of values){
    const value=ratio(raw);
    if(!value)return no("Use a number or a fraction with a non-zero denominator.");
    const [a,b]=value;
    const j=target.findIndex(([x,y])=>x*b===y*a);
    if(j<0||(c.format!=="set"&&j!==0))return retry;
    if(c.format==="simplest"&&(!raw.includes("/")||b!==target[0][1]))return no("Right value. Reduce to a fraction with a positive denominator.");
    target.splice(j,1);
  }
  return yes;
}

export function labels(n:number) {
  const factors:number[]=[];
  for(let i=1;i<=n;i++)if(n%i===0)factors.push(i);
  return {factors,names:[n>0?"Natural":"","Integer",n%2?"Odd":"Even",factors.length===2?"Prime":"",
    Number.isInteger(Math.sqrt(n))?"Square":"",Math.round(Math.cbrt(n))**3===n?"Cube":"","Rational"].filter(Boolean)};
}

const small=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
function chunk(n:number):string {
  if(n<20)return small[n];
  if(n<100)return ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"][Math.floor(n/10)]+(n%10?"-"+small[n%10]:"");
  return small[Math.floor(n/100)]+" hundred"+(n%100?" and "+chunk(n%100):"");
}
export const places=["billion","million","thousand","units"];
export function groupsOf(n:number){return String(n).padStart(12,"0").match(/\d{3}/g)!}
export function spoken(n:number) {
  const parts=groupsOf(n);
  const text=parts.slice(0,3).flatMap((p,i)=>Number(p)?[chunk(Number(p))+" "+places[i]]:[]).join(", ");
  const units=Number(parts[3]);
  return text?text+(units?(units<100?" and ":", ")+chunk(units):""):chunk(units);
}
export function decimal(n:number,d:number) {
  const seen=new Map<number,number>();
  let r=n%d, tail="";
  while(r&&!seen.has(r)){
    seen.set(r,tail.length);
    tail+=Math.floor(r*10/d);
    r=(r*10)%d;
  }
  const i=seen.get(r)??tail.length;
  return {whole:Math.floor(n/d),digits:tail.slice(0,i),repeat:tail.slice(i)};
}
export type Limit=[label:string,min:number,max:number,step:number];
export function limits(model:Model,seed:number[]):Limit[] {
  if(isActivity(model))return activities[model].fields;
  if(isPowerModel(model))return powerFields(model,seed);
  if(isPrimeModel(model))return primeLabs[model].fields;
  if(model==="cycles"){
    const [a,b,t]=seed;
    const period=[a,b].every(v=>Number.isInteger(v)&&v>=1&&v<=30)?firstMeeting(a,b):0;
    const max=Math.ceil(Math.max(factorLabs.cycles.fields[2][2],period,Math.min(900,t||0))/60)*60;
    return [...factorLabs.cycles.fields.slice(0,2),["Time",0,max,1]];
  }
  if(isFactorModel(model))return factorLabs[model].fields;
  switch(model){
    case "digits":return [["Reading",0,9999999999,1]];
    case "tally":return ["Row A","Row B","Row C"].map(s=>[s,0,35,1]);
    case "labels":return [["Number",-27,81,1]];
    case "pairs":return [["Group A",0,30,1],["Group B",0,30,1]];
    case "fraction":return [["Numerator",0,30,1],["Denominator",1,40,1]];
    case "root":return [["Number under the root",0,100,1]];
    case "line":{
      const lo=Math.floor(Math.min(...seed))-2,hi=Math.ceil(Math.max(...seed))+2;
      return ["Point A","Point B"].map(s=>[s,lo,hi,seed.some(x=>x%1)?0.01:1]);
    }
  }
}
