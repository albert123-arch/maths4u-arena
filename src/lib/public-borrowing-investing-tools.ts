import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {dollars} from "./public-earning-money-tools";

export type BorrowingModel="fiSimple"|"fiHire"|"fiCurve"|"fiDouble";
export function simpleCents([principal,rate,months]:number[]){
  // Rate is in hundredths of one per cent. Round the total once, including half cents.
  return Math.floor((principal*Math.round(100*rate)*months+600)/1200);
}
export function instalments([price,deposit,n,cents,fee]:number[]){
  const cash=price*100,paid=n*cents,upfront=deposit*100,final=fee*100,total=upfront+paid+final;
  return {cash,paid,upfront,final,total,extra:total-cash};
}
export function growth([initial,change,period]:number[],double=false){
  const factor=double?2:1+change/100;
  const at=(t:number)=>initial*Math.pow(factor,double?t/change:t);
  return {at,factor,value:at(period),previous:period>0?at(period-1):initial};
}
export function curveCents([initial,change,period]:number[]){
  const scale=BigInt(1000),factor=scale+BigInt(Math.round(change*10));
  let n=BigInt(initial)*BigInt(100),d=BigInt(1);
  for(let i=0;i<period;i++){n*=factor;d*=scale;}
  return Number((n+d/BigInt(2))/d);
}
export const concise=(n:number)=>Number(n.toPrecision(8));
const show=(name:string):Limit=>[name,0,1,1];
const start:Limit=["Starting value",1,100000,1],period:Limit=["Period",0,12,1];
export const borrowingLabs:Record<BorrowingModel,Activity>={
  fiSimple:{
    title:"Simple interest over time",fields:[["Principal ($)",1,100000,1],["Annual rate (%)",0,30,0.01],["Months",0,120,1],show("Compare one year")],
    guide:["The same starting amount earns interest throughout. Set the number of months before finding the fraction of a year.","Compare six, twelve and eighteen months. Double the term without changing the principal.","Why does doubling the term double the interest but not the final balance?"],
    result:v=>{const i=simpleCents(v);return "Interest "+dollars(i)+" · total "+dollars(100*v[0]+i);}
  },
  fiHire:{
    title:"Account for every payment",fields:[["Cash price ($)",1,20000,1],["Deposit ($)",0,5000,1],["Payments",1,60,1],["Cents per payment",1,100000,1],["Final fee ($)",0,1000,1],show("Itemise")],
    guide:["Separate the initial deposit, equal payments and final fee. The cash price is the comparison amount.","Add one payment and observe the effect on the total. Find an offer costing exactly the cash price.","Which amount is the denominator for the percentage extra compared with buying for cash?"],
    result:v=>{const p=instalments(v);return "Total "+dollars(p.total)+" · "+(p.extra===0?"same as cash":dollars(Math.abs(p.extra))+(p.extra<0?" less":" more")+" than cash");}
  },
  fiCurve:{
    title:"Follow a repeated percentage",fields:[start,["Change (%)",-50,50,0.1],period,show("Read the curve")],
    guide:["Each step acts on the latest value. Use a negative change for decay. The horizontal axis counts complete periods.","Move the period marker. Compare the ratios and differences of consecutive values. Change the sign of the rate.","Where does the curve first pass a target? Check the whole periods on each side."],
    result:v=>{const p=growth(v);return "Factor "+concise(p.factor)+" · value ≈ "+concise(p.value)+" · to cents "+dollars(curveCents(v));}
  },
  fiDouble:{
    title:"Change the doubling interval",fields:[start,["Steps per doubling",1,6,1],period,show("Mark doublings")],
    guide:["Start at step zero. Predict the value after one complete doubling interval.","Mark the doubling points and move the selected step between them. Compare intervals of two and four steps.","Why are equal horizontal steps associated with a constant ratio rather than a constant difference?"],
    result:v=>{const p=growth(v,true);return "Doublings "+concise(v[2]/v[1])+" · value ≈ "+concise(p.value);}
  }
};
export const isBorrowingModel=(m:string):m is BorrowingModel=>Object.hasOwn(borrowingLabs,m);
