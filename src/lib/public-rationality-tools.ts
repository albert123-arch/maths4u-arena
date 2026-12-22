import type {Activity} from "./public-activities";
import {highestFactor} from "./public-equivalent-tools";
import {value} from "./public-fractions-tools";

export type RationalityModel="rnBlock"|"rnDivide"|"rnEnd"|"rnRoot"|"rnBetween"|"rnPattern";
export function align([whole,fixed,block,width]:number[]){
  const prefix=fixed<0?"":String(fixed),tail=String(block).padStart(width,"0");
  const low=10**prefix.length,high=low*10**tail.length;
  const small=whole*low+Number(prefix),large=small*10**tail.length+block;
  return {prefix,tail,low,high,small,large,num:large-small,den:high-low};
}
export function divide([n,d,steps]:number[]){
  const whole=Math.floor(n/d),seen=new Map<number,number>();
  const rows:{index:number;before:number;digit:number;after:number}[]=[];
  let r=n%d;
  while(rows.length<steps&&r!==0&&!seen.has(r)){
    const index=rows.length+1;
    seen.set(r,index);
    rows.push({index,before:r,digit:Math.floor(10*r/d),after:10*r%d});
    r=10*r%d;
  }
  const start=seen.get(r),digits=rows.map(row=>row.digit).join("");
  return {whole,rows,r,start,digits,period:start?rows.length-start+1:0};
}
export function denominator([n,d]:number[]){
  const h=highestFactor(n,d),top=n/h,base=d/h;
  let rest=base,twos=0,fives=0;
  while(rest%2===0){rest/=2;twos++;}
  while(rest%5===0){rest/=5;fives++;}
  return {h,top,base,rest,twos,fives,places:Math.max(twos,fives)};
}
export function brackets([n,d,k]:number[]){
  const h=highestFactor(n,d),p=n/h,q=d/h;
  const rational=Number.isInteger(Math.sqrt(p))&&Number.isInteger(Math.sqrt(q));
  const scale=10**k,m=n*scale**2;
  let a=Math.floor(Math.sqrt(m/d));
  while(a*a*d>m)a--;
  while((a+1)**2*d<=m)a++;
  const exact=a*a*d===m,left=(a/scale).toFixed(k),right=((a+1)/scale).toFixed(k);
  return {rational,p,q,exact,left,right,a,scale};
}
export function interval([n,a,b]:number[]){
  const lo=Math.min(a,b),hi=Math.max(a,b);
  return {lo,hi,inside:lo**2<100*n&&100*n<hi**2,onEdge:lo**2===100*n||hi**2===100*n};
}
export function gaps([digit,zeros,growth,count]:number[]){
  return Array.from({length:count},(_,i)=>String(digit)+"0".repeat(zeros+i*growth));
}
export const rationalityLabs:Record<RationalityModel,Activity>={
  rnBlock:{title:"Align the recurring tails",fields:[["Whole",0,12,1],["Fixed part",-1,99,1],["Block",0,999,1],["Min digits",1,3,1]],
    guide:["The bar marks the complete recurring block. Set Fixed part to −1 for no fixed digits.","Set Min digits to 2 to write 4 as 04. Compare the two scaled decimals.","Why does the same infinite tail vanish when the rows are subtracted?"],
    result:v=>{const r=align(v);return r.den+"x = "+r.num+" · x = "+value(r.num,r.den)+"."}},
  rnDivide:{title:"Follow the remainders",fields:[["Numerator",0,300,1],["Divisor",1,150,1],["Steps",1,12,1]],
    guide:["Read down the table. Multiply each starting remainder by 10, then divide.","Take one more step at a time until zero or the return of a previous remainder.","Why must the next digit be the same whenever a remainder returns?"],
    result:v=>{
      const {r,start,period,rows}=divide(v);
      return !r?"Terminates after "+rows.length+" decimal places.":start?"Repeat begins at digit "+start+" · period "+period+".":"Remainder "+r+" · no repetition seen yet.";
    }},
  rnEnd:{title:"Test a reduced denominator",fields:[["Numerator",0,500,1],["Denominator",1,1000,1]],
    guide:["Reduce first, then remove all factors of 2 and 5 from the denominator.","Look at what remains. Change only the numerator and try again.","Why might two fractions with the same original denominator have different decimal types?"],
    result:v=>{
      const {rest,places}=denominator(v);
      return value(v[0],v[1])+" · "+(rest===1?"terminating · "+places+" decimal places needed.":"recurring · remaining factor "+rest+".");
    }},
  rnRoot:{title:"Zoom in on a square root",fields:[["Top",0,400,1],["Bottom",1,100,1],["Places",0,3,1]],
    guide:["Investigate the positive or zero root of Top divided by Bottom, with the whole fraction under the root.","Increase Places to narrow the interval. The endpoints are tested by squaring.","Can a rational root lie between the marks without ever landing exactly on one?"],
    result:v=>{
      const {rational,p,q,left,right,exact}=brackets(v);
      return (rational?"Rational · "+value(Math.sqrt(p),Math.sqrt(q)):"Irrational")+" · "+(exact?"exactly "+left:"between "+left+" and "+right)+".";
    }},
  rnBetween:{title:"Test an open interval",fields:[["Radicand",0,225,1],["End A (×10)",0,150,1],["End B (×10)",0,150,1]],
    guide:["Enter the endpoints as tenths. For example, 24 represents 2.4. The lab puts the smaller one first.","Both endpoints are non-negative, so squaring preserves their order.","What happens when the root equals one of the endpoints?"],
    result:v=>{
      const {inside,onEdge}=interval(v);
      return inside?"Strictly inside.":onEdge?"On an endpoint · excluded.":"Outside the interval.";
    }},
  rnPattern:{title:"Build an infinite decimal",fields:[["Digit",1,9,1],["First zeros",0,4,1],["Growth",0,3,1],["Blocks",1,8,1]],
    guide:["Write the chosen digit, then a gap of zeros. Repeat this rule forever.","Set Growth to zero for fixed gaps. Increase Growth to add more zeros after each copy of the digit.","Could a fixed repeating block contain gaps that grow without bound while the non-zero digit keeps returning?"],
    result:v=>v[2]?"Irrational · unbounded gaps with infinitely many non-zero digits.":"Rational · a fixed block repeats forever."}
};
export const isRationalityModel=(m:string):m is RationalityModel=>Object.hasOwn(rationalityLabs,m);
