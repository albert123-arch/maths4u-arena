import type {Activity} from "./public-activities";
import {byPlaces,decimalString} from "./public-rounding-tools";

export function halfStep([base,k,pos]:number[]){
  const mark=(n:number)=>decimalString(100*base+n,k+2);
  return {left:decimalString(base,k),right:decimalString(base+1,k),middle:mark(50),input:mark(pos),
    result:byPlaces(100*base+pos,k+2,k),upper:pos>=50};
}
export function windowTest([target,k,offset]:number[]){
  const mark=(n:number)=>decimalString(10*target+n,k+1);
  return {label:decimalString(target,k),start:mark(-5),stop:mark(5),trial:mark(offset),
    rounds:byPlaces(10*target+offset,k+1,k),inside:offset>=-5&&offset<5};
}
export const money=(c:number)=>"$"+decimalString(c,2);
export function shareCents([total,n]:number[]){
  const low=Math.floor(total/n),extra=total%n,nearest=low+Number(extra*2>=n);
  return {low,extra,nearest,difference:n*nearest-total,amounts:Array.from({length:n},(_,i)=>low+Number(i<extra))};
}
export function roundDivision([a,b,k]:number[]){
  const scale=10**k,n=a*scale,rest=n%b;
  return {below:decimalString(Math.floor(n/b),k),rest,roundUp:2*rest>=b,
    answer:decimalString(Math.floor(n/b)+Number(2*rest>=b),k)};
}
export type RoundingReadingsModel="s7HalfStep"|"s7WindowTest"|"s7Bill"|"s7Quotient";
export const roundingReadingsLabs:Record<RoundingReadingsModel,Activity>={
  s7HalfStep:{title:"Cross the midpoint",
    fields:[["Left digits",0,9999,1],["Keep places",0,3,1],["Position (%)",0,100,1]],
    guide:["Read the two end labels. Predict which is closer to the marker.","Move to just before halfway, exactly halfway and just after. Check each rounded result. Try 99 as the left digits with one place.","When the nearer label changes, which digits can change with it?"],
    result:v=>halfStep(v).input+" rounds to "+halfStep(v).result},
  s7WindowTest:{title:"Which readings round here?",
    fields:[["Target digits",1,9999,1],["Target places",0,3,1],["Steps from target",-7,7,1]],
    guide:["Predict the lowest reading that rounds to the target.","Try both halfway values. Each step is one tenth of the rounding unit. Move one step either side of each end.","Why is the lower end included while the upper end is excluded for these positive target values?"],
    result:v=>{
      const {trial,rounds,inside}=windowTest(v);
      return trial+" becomes "+rounds+" · "+(inside?"matches":"outside");
    }},
  s7Quotient:{title:"Keep the exact division",
    fields:[["Dividend",1,9999,1],["Divisor",1,99,1],["Decimal places",0,4,1]],
    guide:["Predict the size of the quotient. Use a calculator but keep the original digits.","Change the number of places. Compare the remainder with half the divisor after scaling by the required power of ten.","Why can rounding an already rounded answer lead to a different value?"],
    result:v=>v[0]+" ÷ "+v[1]+" rounds to "+roundDivision(v).answer},
  s7Bill:{title:"Share every cent",
    fields:[["Bill in cents",1,9999,1],["People",2,10,1],["Distribute spare cents",0,1,1]],
    guide:["Predict whether paying the same rounded amount will cover the bill exactly.","Compare the rounded shares with a split that gives one extra cent to some people. Change the bill by one cent.","How can you share exactly while keeping the biggest and smallest payments within one cent?"],
    result:v=>{
      const {nearest,difference,extra}=shareCents(v);
      return money(nearest)+" each · "+(difference===0?"exact":Math.abs(difference)+"¢ "+(difference>0?"over":"short"))+" · "+extra+" extra cents to distribute from the lower share";
    }}
};
export const isRoundingReadingsModel=(m:string):m is RoundingReadingsModel=>Object.hasOwn(roundingReadingsLabs,m);
