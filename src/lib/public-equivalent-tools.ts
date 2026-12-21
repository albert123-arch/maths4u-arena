import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type EquivalentModel="eqSplit"|"eqCompare"|"eqFactor"|"eqMixed"|"eqHundred"|"eqUnits"|"eqMissing";
export function highestFactor(x:number,y:number){
  while(y)[x,y]=[y,x%y];
  return x;
}
export function lowest(n:number,d:number){
  const h=highestFactor(n,d);
  return n/h+"/"+d/h;
}
export function divisors(n:number){
  return Array.from({length:n},(_,i)=>i+1).filter(v=>n%v===0);
}
export function compare([a,b,c,d]:number[]){
  const left=a*d,right=c*b;
  return {left,right,symbol:left===right?"=":left<right?"<":">"};
}
export function split([a,clear,k]:number[]){
  const b=a+clear;
  return {a,b,k,n:a*k,d:b*k};
}
export function cancel([n,d,k]:number[]){
  const h=highestFactor(n,d),ok=h%k===0;
  return {h,ok,top:n/k,bottom:d/k,common:divisors(h)};
}
export function missing([n,d,target]:number[]){
  const product=n*target;
  return {product,whole:product%d===0,required:product/d,unit:d/highestFactor(n,d)};
}
export const bundles=[1,2,4,5,10,20,25,50];
export function mixed(n:number,d:number){
  const whole=Math.floor(n/d),rest=n%d;
  return {whole,rest,label:rest?(whole?whole+" ":"")+lowest(rest,d):String(whole)};
}
const trial=(label:string):Limit=>[label,1,180,1];
const qty=(label:string):Limit=>[label,0,36,1];
const base=(label:string):Limit=>[label,2,36,1];
const shaded:Limit=["Shaded",1,12,1],unshaded:Limit=["Clear",0,12,1];
function answer(model:EquivalentModel,v:number[]){
  const [a,b,c,d]=v;
  switch(model){
    case "eqSplit":{
      const s=split(v);
      return s.a+"/"+s.b+" = "+s.n+"/"+s.d+" · both counts multiplied by "+s.k;
    }
    case "eqCompare":{
      const {left,right,symbol}=compare(v);
      return a+"/"+b+" "+symbol+" "+c+"/"+d+" · cross-products "+left+" and "+right;
    }
    case "eqFactor":{
      const {h,ok,top,bottom}=cancel(v);
      return "Highest common factor "+h+" · "+(ok?("divide both by "+c+" to get "+top+"/"+bottom+(c===h?" in lowest terms":" · reduce further")):"cannot divide both exactly by "+c);
    }
    case "eqMissing":{
      const {whole,required,unit}=missing(v);
      return whole?"Numerator "+required+" · "+a+"/"+b+" = "+required+"/"+c:"No whole numerator · use a denominator that is a multiple of "+unit;
    }
    case "eqMixed":{
      const m=mixed(a,b);
      return m.whole+" whole · "+m.rest+" left over · value "+m.label;
    }
    case "eqHundred":return a+"% = "+(a/100).toFixed(2)+" = "+lowest(a,100);
    case "eqUnits":return "Same fraction "+lowest(a,a+b)+" · shaded lengths "+a*c+" cm and "+a*d+" cm · difference "+a*Math.abs(c-d)+" cm";
  }
}
function lab(model:EquivalentModel,title:string,fields:Limit[],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>answer(model,v)};
}
export const equivalentLabs:Record<EquivalentModel,Activity>={
  eqSplit:lab("eqSplit","Split the same strip",[shaded,unshaded,["Rows",1,8,1]],
    ["Which area stays fixed when more lines appear?","Choose how many columns are shaded and clear. Cut every column into the same number of rows. Count small cells and shaded cells.","Why must both counts be multiplied by the same number?"]),
  eqCompare:lab("eqCompare","Compare on one scale",[qty("Top A"),base("Bottom A"),qty("Top B"),base("Bottom B")],
    ["Do the two marks coincide?","Use a common zero and a common unit. Move a numerator or denominator, then compare the products across the fractions.","How do the products describe the numerators with a common denominator?"]),
  eqFactor:lab("eqFactor","Cancel a common factor",[trial("Numerator"),trial("Denominator"),trial("Divisor")],
    ["Which divisor leaves both counts whole?","Choose a shared divisor or try a different one. Inspect the remainders. Test the largest shared divisor in one step.","What proves there is no common factor larger than 1 left?"]),
  eqMissing:lab("eqMissing","Find the missing numerator",[qty("Numerator"),base("Denominator"),["New bottom",2,120,1]],
    ["Can the same value be written with this denominator?","The shaded strip represents the original fraction. Look for the matching boundary on the new scale. Change the denominator by one.","Which denominators give a whole number of new parts?"]),
  eqMixed:lab("eqMixed","Make whole strips",[["Pieces",0,48,1],["Per whole",2,12,1]],
    ["How many complete strips can you fill?","Add or remove one piece at a time. Change how many pieces make a whole. Simplify any fractional part that remains.","Why must the remainder be smaller than the denominator?"]),
  eqHundred:lab("eqHundred","A hundred equal squares",[["Coloured",0,100,1],["Grouping",1,8,1]],
    ["How many complete groups fit inside the shaded part?","Choose a number of hundredths. Change the group size without changing the shading. A group may continue onto the next row.","Which groups divide both the coloured count and 100 exactly?"]),
  eqUnits:lab("eqUnits","Change the whole",[shaded,unshaded,["A part (cm)",1,10,1],["B part (cm)",1,10,1]],
    ["Can equal fractions give different lengths?","Both ribbons have the same number of parts. Vary the length of one part in each ribbon. Compare both the shaded and total lengths.","When do equal positive fractions of two ribbons have equal lengths?"])
};
export const isEquivalentModel=(m:string):m is EquivalentModel=>Object.hasOwn(equivalentLabs,m);
