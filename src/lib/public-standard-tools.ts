import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type StandardModel="sfPlace"|"sfBalance"|"sfProduct"|"sfSum"|"sfCompare"|"sfMetric"|"sfRound";
export function sup(n:number){
  return String(n).split("").map(ch=>ch==="-"?"⁻":"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(ch)]).join("");
}
export const power=(n:number)=>"10"+sup(n);
export const notation=(a:string|number,n:number)=>a+" × "+power(n);
const hundred=(a:number)=>Math.round(a*100);
export function shiftPoint(a:number,places:number){
  const digits=String(hundred(a)),p=digits.length-2+places;
  const raw=p<=0?"0."+"0".repeat(-p)+digits:p>=digits.length?digits+"0".repeat(p-digits.length):digits.slice(0,p)+"."+digits.slice(p);
  return raw.includes(".")?raw.replace(/0+$/,"").replace(/\.$/,""):raw;
}
// Use integer ratios through normalisation, including cancellation and rounding across a power of ten.
export function scientific(n:bigint,d:bigint,e:number,figures=6){
  if(!n)return {coefficient:"0",exponent:0,approx:false,text:"0"};
  const ten=BigInt(10),negative=n<BigInt(0);
  if(negative)n=-n;
  while(n<d){n*=ten;e--;}
  while(n>=ten*d){d*=ten;e++;}
  const scale=BigInt(10**(figures-1)),approx=(n*scale)%d!==BigInt(0);
  let rounded=(n*scale*BigInt(2)+d)/(d*BigInt(2));
  if(rounded===scale*ten){rounded=scale;e++;}
  const coefficient=(negative?"−":"")+(Number(rounded)/Number(scale)).toFixed(figures-1);
  const digits=coefficient.includes(".")?coefficient.replace(/0+$/,"").replace(/\.$/,""):coefficient;
  return {coefficient,exponent:e,approx,text:notation(approx?coefficient:digits,e)};
}
export function combine([a,m,b,n,divide]:number[]){
  const x=BigInt(hundred(a)),y=BigInt(hundred(b));
  return divide?scientific(x,y,m-n):scientific(x*y,BigInt(10000),m+n);
}
export function sumAt([a,m,b,n,minus]:number[]){
  const base=Math.min(m,n);
  const scaled=(x:number,k:number)=>BigInt(hundred(x))*BigInt("1"+"0".repeat(k-base));
  const top=scaled(a,m)+(minus?-scaled(b,n):scaled(b,n));
  return scientific(top,BigInt(100),base);
}
export function order([a,m,b,n]:number[]){
  return Math.sign(m-n||a-b);
}
export const metric=[{unit:"km",e:3},{unit:"m",e:0},{unit:"cm",e:-2},{unit:"mm",e:-3},{unit:"μm",e:-6},{unit:"nm",e:-9}];
export const convertExponent=([,m,from,to]:number[])=>m+metric[from-1].e-metric[to-1].e;
export const rounded=([a,m,f]:number[])=>scientific(BigInt(hundred(a)),BigInt(100),m,f);
const factor=(label:string):Limit=>[label,1,9.99,.01];
const exponent=(label:string):Limit=>[label,-10,10,1];
const number=[factor("Coefficient"),exponent("Exponent")];
const pair=[factor("A"),exponent("Power A"),factor("B"),exponent("Power B")];
function result(model:StandardModel,v:number[]){
  const [a,m,b,n]=v;
  switch(model){
    case "sfPlace":return notation(a,m)+" = "+shiftPoint(a,m);
    case "sfBalance":return notation(shiftPoint(a,b),m-b)+" = "+notation(a,m)+(b===0?" · coefficient in range":" · restore the coefficient to the interval [1, 10)");
    case "sfProduct":
    case "sfSum":{
      const r=model==="sfProduct"?combine(v):sumAt(v);
      if(r.text==="0")return "The difference is zero. It has no positive standard-form coefficient.";
      return (r.approx?"Rounded to 6 significant figures · ":"Exact · ")+r.text;
    }
    case "sfCompare":return notation(a,m)+[" < "," = "," > "][order(v)+1]+notation(b,n);
    case "sfMetric":return notation(a,m)+" "+metric[b-1].unit+" = "+notation(a,convertExponent(v))+" "+metric[n-1].unit;
    case "sfRound":{
      const r=rounded(v);
      return notation(r.coefficient,r.exponent)+" · "+b+" significant "+(b===1?"figure":"figures");
    }
  }
}
function lab(model:StandardModel,title:string,fields:Limit[],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>result(model,v)};
}
export const standardLabs:Record<StandardModel,Activity>={
  sfPlace:lab("sfPlace","Move through place value",number,
    ["Which column holds the first non-zero digit?","Keep the coefficient fixed. Move the exponent one step at a time, crossing zero. Track the digit originally in the units column.","What is the effect of stepping one place to the left on the value of a digit?"]),
  sfBalance:lab("sfBalance","Keep the value fixed",[...number,["Shift", -3,3,1]],
    ["What must happen to the exponent when the coefficient grows?","Replace the coefficient by ten times its value, or a tenth of its value. Compare the number with the unchanged reference.","Which equivalent writing satisfies the coefficient rule?"]),
  sfProduct:lab("sfProduct","Multiply or divide",[...pair,["Divide",0,1,1]],
    ["Which sign belongs between the exponents?","Keep track of the coefficients separately. Predict the power, then check whether the new coefficient needs a further shift.","Why does dividing by a negative power of ten increase a positive value?"]),
  sfSum:lab("sfSum","Match the powers first",[...pair,["Subtract",0,1,1]],
    ["Which unit lets you add the coefficients?","Express both numbers in units of the larger power. Compare the aligned coefficients, then change the sign of the operation.","Can subtracting two numbers with the same exponent give a smaller exponent?"]),
  sfCompare:lab("sfCompare","Compare the orders of magnitude",pair,
    ["Which comparison should come first?","Both coefficients lie between 1 inclusive and 10 exclusive. Match the exponents, then vary only one coefficient. Try negative exponents.","Can a larger coefficient outweigh a smaller exponent in standard form?"]),
  sfMetric:lab("sfMetric","Change the length unit",[...number,["From",1,6,1],["To",1,6,1]],
    ["Should the numerical value increase when you choose a smaller unit?","Pick two units. Convert the first to metres, then express the length in the second unit. Track the signed change of exponent.","Does changing the unit affect the physical length?"]),
  sfRound:lab("sfRound","Round across a power of ten",[...number,["Figures",1,3,1]],
    ["Can rounding change the exponent too?","Try coefficients 9.94, 9.95 and 9.99 to two significant figures. Compare the next digit with 5. Keep any final zeros required by the accuracy.","Why must a rounded coefficient of 10 be rewritten?"])
};
export const isStandardModel=(m:string):m is StandardModel=>Object.hasOwn(standardLabs,m);
