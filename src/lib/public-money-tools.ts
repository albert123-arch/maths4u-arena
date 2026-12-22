import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
export type MoneyModel="cashTill"|"cashPack"|"cashRate"|"cashDesk"|"cashChain";

export const cents=(n:number)=>(n/100).toFixed(2);
const roundRatio=(n:number,d:number)=>Math.floor((2*n+d)/(2*d));
export function receipt([n,p,delivery,paid]:number[]){
  const goods=n*p,total=goods+delivery;
  return {goods,total,change:100*paid-total};
}
export function packs([n,size,price]:number[]){
  const count=Math.ceil(n/size);
  return {count,left:count*size-n,cost:count*price,unit:roundRatio(100*price,size)/100};
}
export function convert([a,rate,back]:number[]){
  const n=back?a*1000:a*rate,d=back?rate:1000;
  return {from:back?"B":"A",to:back?"A":"B",n,d,answer:roundRatio(n,d)};
}
export function counter([a,r,t,fee]:number[]){
  const s=a*r,v=a*t-fee;
  return {s,v,gap:Math.abs(s-v),winner:s===v?"Equal":s>v?"S pays more":"T pays more"};
}
export function transfer([a,r,t]:number[]){
  const middle=roundRatio(a*r,1000);
  const direct=roundRatio(a*r*t,1000000),twice=roundRatio(middle*t,1000);
  return {middle,direct,twice};
}
const toggle=(name:string):Limit=>[name,0,1,1];
const rate=(name:string):Limit=>[name,100,3000,1];
export const moneyLabs:Record<MoneyModel,Activity>={
  cashTill:{
    title:"Balance a receipt",fields:[["Items",1,30,1],["Cents each",1,999,1],["Delivery cents",0,999,1],["Paid ($)",1,350,1]],
    guide:["Prices are in cents. The delivery charge applies to the order once.","Change the number of items. Compare the bill with the amount paid and find the smallest whole-dollar payment that covers it.","What changes if delivery is free?"],
    result:v=>{const p=receipt(v);return "Bill $"+cents(p.total)+(p.change<0?" · short $":" · change $")+cents(Math.abs(p.change));}
  },
  cashPack:{
    title:"Only whole packs",fields:[["Items needed",1,100,1],["Pack size",1,24,1],["Pack cents",1,1500,1],toggle("Show spare")],
    guide:["The supplier sells sealed packs. Each strip represents a pack and each cell an item.","Try another pack size and price. Compare cost per item with the minimum total you would actually pay.","When is a lower unit price more expensive for the order?"],
    result:v=>{const p=packs(v);return p.count+" packs · "+p.left+" spare · $"+cents(p.cost)+" · "+p.unit.toFixed(2)+" cents per item (2 d.p.)";}
  },
  cashRate:{
    title:"Reverse the currency arrow",fields:[["Input cents",1,99999,1],rate("B per 1000 A"),toggle("Start in B")],
    guide:["A and B are example currencies, each with 100 cents per unit. Every rate here is supplied for the exercise.","Keep the quoted rate fixed. Reverse the input currency and compare the two operations. Round a payment to the nearest cent.","Which currency should cancel in your calculation?"],
    result:v=>{const p=convert(v);return cents(v[0])+" "+p.from+" → "+cents(p.answer)+" "+p.to;}
  },
  cashDesk:{
    title:"Compare the money received",fields:[["Amount A",10,400,1],["S cents per A",75,250,1],["T cents per A",75,250,1],["T fee (cents)",0,700,1]],
    guide:["S charges no fee. T deducts a fixed fee in B after conversion. Both use the same input in A.","Move the input through a value where the two offers match. Keep the fee fixed.","Can a higher advertised rate give a lower payout?"],
    result:v=>{const p=counter(v);return "S "+cents(p.s)+" B · T "+cents(p.v)+" B · "+p.winner+" · gap "+cents(p.gap)+" B";}
  },
  cashChain:{
    title:"One settlement or two?",fields:[["A cents",1,99999,1],rate("B per 1000 A"),rate("C per 1000 B"),toggle("Pay in B")],
    guide:["Both conversions use the rates shown. All currencies have 100 cents per unit. Half a cent rounds up.","Compare one final settlement in C with an actual intermediate cash payment in B. Only payments are rounded.","Try changing the starting amount by a cent. Is the difference always in the same direction?"],
    result:v=>{const p=transfer(v);return "Final only "+cents(p.direct)+" C · two payments "+cents(p.twice)+" C";}
  }
};
export const isMoneyModel=(m:string):m is MoneyModel=>Object.hasOwn(moneyLabs,m);
