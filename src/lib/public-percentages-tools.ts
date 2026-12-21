import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type PercentagesModel="pcRecurring"|"pcShare"|"pcAmount"|"pcChange"|"pcMultiplier"|"pcPoints"|"pcUndo"|"pcTwice"|"pcGrowth";

export function recurring([tens,ones,first]:number[]){
  const prefix=first<0?"":String(first),block=(tens<0?"":String(tens))+ones;
  const small=10**prefix.length,large=small*10**block.length;
  const n=Number(prefix+block)-Number(prefix),d=large-small;
  return {prefix,block,small,large,n,d,exact:value(n,d)};
}
export const neat=(x:number)=>String(Number(x.toFixed(6)));
export const pct=(x:number)=>neat(x)+"%";
export function changeRate(old:number,next:number){
  const delta=next-old;
  return {delta,percentage:delta*100/old,factor:next/old};
}
export const multiplier=(rate:number)=>(100+rate)/100;
export const amountAt=(original:number,rate:number)=>original*(100+rate)/100;
export function successive([start,a,b]:number[]){
  const first=amountAt(start,a),end=amountAt(first,b);
  return {first,end,combined:(100+a)*(100+b)/100-100};
}
// Calculate each displayed year from the original deposit. Round only the value shown.
function nearestCent(top:bigint,bottom:bigint){
  return Number((top*BigInt(100)+bottom/BigInt(2))/bottom)/100;
}
export function balances([principal,rate,years]:number[]){
  const p=BigInt(principal),r=BigInt(Math.round(rate*10)),scale=BigInt(1000);
  let top=p,bottom=BigInt(1);
  return Array.from({length:years+1},(_,year)=>{
    const simple=nearestCent(p*(scale+BigInt(year)*r),scale);
    const compound=nearestCent(top,bottom);
    top*=scale+r;
    bottom*=scale;
    return {year,simple,compound};
  });
}
const money=(n:number)=>n.toFixed(2);
const base:Limit=["Original",1,5000,1],rate:Limit=["Change (%)",-95,150,.5];
function output(model:PercentagesModel,v:number[]){
  const [a,b]=v;
  switch(model){
    case "pcRecurring":{
      const r=recurring(v);
      return r.d+"x = "+r.n+" · x = "+r.exact;
    }
    case "pcShare":return "Share "+value(a,b)+" · percentage "+pct(100*a/b)+" (up to 6 d.p.)";
    case "pcAmount":return "Multiplier "+neat(b/100)+" · amount "+neat(a*b/100);
    case "pcChange":{
      const {delta,percentage}=changeRate(a,b);
      return "Signed change "+delta+" · "+pct(percentage)+" of the original (up to 6 d.p.)";
    }
    case "pcMultiplier":return "Multiplier "+neat(multiplier(b))+" · change "+neat(a*b/100)+" · final "+neat(amountAt(a,b));
    case "pcPoints":return "Difference "+(b-a)+" percentage points · relative change "+pct(100*(b-a)/a)+" (up to 6 d.p.)";
    case "pcUndo":return "Divide by "+neat(multiplier(b))+" · original "+neat(a/multiplier(b))+" (up to 6 d.p.)";
    case "pcTwice":{
      const r=successive(v);
      return "After one "+neat(r.first)+" · final "+neat(r.end)+" · overall change "+pct(r.combined);
    }
    case "pcGrowth":{
      const {simple,compound}=balances(v).at(-1)!;
      return "Simple interest "+money(simple-a)+" · compound interest "+money(compound-a)+ " · displayed balance gap "+money(compound-simple);
    }
  }
}
function lab(model:PercentagesModel,title:string,fields:Limit[],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>output(model,v)};
}
export const percentagesLabs:Record<PercentagesModel,Activity>={
  pcRecurring:lab("pcRecurring","Align a repeating tail",[["Block start",-1,9,1],["Block end",0,9,1],["Fixed digit",-1,9,1]],
    ["Which digits repeat for ever?","Use −1 to omit the first block digit or the fixed digit. Compare the two scaled rows. Read the digits before each decimal point, then subtract.","Why can you remove the entire tail by subtracting these two rows?"]),
  pcShare:lab("pcShare","Choose the reference amount",[["Part",0,5000,1],["Reference",1,5000,1]],
    ["Which quantity stands for 100%?","Use the same units in both boxes. Compare the bars, then set the part equal to the reference or larger than it.","Why can a comparison give a percentage greater than 100?"]),
  pcAmount:lab("pcAmount","Build a percentage",[["Base",1,5000,1],["Percent",0,200,.1]],
    ["How much is one per cent of this base?","Build a rate with the preset buttons or slider. Compare its size with the whole. Calculate it from tens, ones and tenths of a per cent.","When is a mental split easier than multiplication by a decimal?"]),
  pcChange:lab("pcChange","Identify the starting value",[base,["Final",0,5000,1]],
    ["What is the direction of the change?","Move the final value through the original. Read the signed difference, then divide it by the starting value.","Why is the starting value the denominator for a percentage change?"]),
  pcMultiplier:lab("pcMultiplier","Change in one step",[base,rate],
    ["Which percentage is kept?","The percentage control uses a negative value for a reduction. Test zero, a decrease and an increase, then compare each result with the original.","How do the fraction kept and the amount lost add up?"]),
  pcPoints:lab("pcPoints","Points or relative change?",[["Old (%)",1,100,1],["New (%)",0,100,1]],
    ["What unit does the gap between the rates measure?","Set two rates and compare their difference with the starting rate. Increase both rates by the same number of points.","Can the same point difference represent two different relative changes?"]),
  pcUndo:lab("pcUndo","Undo a change",[["Final",1,5000,1],rate],
    ["Which bar represents the amount you know?","Choose the original rate of change. Divide the given final value by the forward multiplier. Check by applying that multiplier again.","Why is a reduction by 20% undone by an increase of 25%?"]),
  pcTwice:lab("pcTwice","Follow two changing bases",[base,["First (%)",-90,100,.5],["Next (%)",-90,100,.5]],
    ["Which amount becomes the base for the second change?","Try equal percentage changes with opposite signs. Set either rate to zero. Compare the final amount with the original.","How could you choose the second rate to return exactly to the starting value?"]),
  pcGrowth:lab("pcGrowth","Simple and compound interest",[["Deposit",1,10000,1],["Rate (%)",0,20,.1],["Years",1,12,1]],
    ["When do the balances first differ?","Use a fixed annual rate and no extra payments. Compare balances for each complete year. The table rounds for display only.","Which balance is used to calculate each new year’s interest?"])
};
export const isPercentagesModel=(m:string):m is PercentagesModel=>Object.hasOwn(percentagesLabs,m);
