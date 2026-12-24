import type {Activity} from "./public-activities";

import {divide} from "./public-rationality-tools";
export type CycleDigitsModel="s8DigitLens"|"s8DotCheck";

export const divisors=[2,3,6,7,9,11,12,15,22,27,37,60,90,99];
export function recurringDigits(n:number,d:number){
  const {digits,start,period,whole}=divide([n,d,d]);
  const prefix=start?digits.slice(0,start-1):digits,block=digits.slice(prefix.length);
  return {prefix,block,whole,period,digits:(prefix+(block||"0").repeat(12)).slice(0,12)};
}
export function screenReading([n,d,places,round]:number[]){
  const k=10**places,r=(n*k)%d;
  const shown=(n*k-r)/d+(round&&2*r>=d?1:0),str=String(shown).padStart(places+1,"0");
  return {text:str.slice(0,-places)+"."+str.slice(-places),exact:r===0};
}
export function marks([n,index,first,last]:number[]){
  const d=divisors[index-1],v=recurringDigits(n,d),a=v.prefix.length+1,b=a+v.period-1;
  return {...v,d,a,b,valid:v.period>0&&a===first&&b===last};
}
export const cycleDigitsLabs:Record<CycleDigitsModel,Activity>={
  s8DigitLens:{
    title:"A fraction and a short screen",
    fields:[["Numerator",1,180,1],["Denominator",2,150,1],["Screen decimal places",1,9,1],["Round instead of cutting off",0,1,1]],
    guide:["Predict whether the final displayed digit belongs to the exact expansion.",
      "Compare the screen with the first twelve digits. Switch between rounding and cutting off. Increase the number of places.",
      "Why can two different fractions share a display? Use remainders to decide when the display is exact."],
    result:v=>{
      const {text,exact}=screenReading(v),{prefix,block}=recurringDigits(v[0],v[1]);
      return text+(exact?" exact":" approximate")+" · "+(block?"fixed digits "+prefix.length+" · repeats "+block:"terminates after "+prefix.length+" places");
    }
  },
  s8DotCheck:{
    title:"Place the recurring dots",
    fields:[["Numerator",1,99,1],["Divisor card",1,divisors.length,1],["First position",1,12,1],["Last position",1,12,1]],
    guide:["Positions start at one just after the decimal point. Keep any zero at the start of a block.",
      "Set both markers on the same place for a one-digit cycle. Otherwise mark the first and last digits of the shortest repeating block, starting as early as possible.",
      "Use a return of the same remainder to justify the placement. A terminating value needs no dots."],
    result:v=>{
      const {valid,block,a,b}=marks(v);
      return !block?"Terminating · use no dots":(valid?"Correct":"Adjust")+" · "+(a===b?"one dot at "+a:"dots at "+a+" and "+b)+" · repeats "+block;
    }
  }
};
export const isCycleDigitsModel=(m:string):m is CycleDigitsModel=>Object.hasOwn(cycleDigitsLabs,m);
