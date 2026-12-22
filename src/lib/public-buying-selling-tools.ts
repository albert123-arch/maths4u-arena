import type {Activity} from "./public-activities";
import {dollars} from "./public-earning-money-tools";

export type BuyingModel="bsTrade"|"bsBatch"|"bsTill";
export const rateLabel=(difference:number,base:number)=>Number((Math.abs(difference)*100/base).toFixed(4))+"%";
export function tradeResult(cost:number,sale:number){
  const gap=sale-cost;
  return gap===0?"Break even":(gap<0?"Loss ":"Profit ")+dollars(Math.abs(gap)*100)+" · "+rateLabel(gap,cost)+" on cost";
}
export function batch([a,b,c,x,y,z]:number[]){
  return {cost:a+b+c,sale:x+y+z,changes:[x-a,y-b,z-c]};
}
// Keep the intermediate amount exact. Round only the charge, half cents up.
export function till([price,first,second]:number[]){
  const cents=Math.round(price*100),a=1000-Math.round(first*10),b=1000-Math.round(second*10);
  const final=Math.floor((cents*a*b+500000)/1000000);
  return {cents,intermediate:cents*a/1000,final,saved:cents-final,off:(1000000-a*b)/10000};
}
export const buyingLabs:Record<BuyingModel,Activity>={
  bsTrade:{
    title:"Which price is the base?",
    fields:[["Cost ($)",1,5000,1],["Sale ($)",1,5000,1],["Use sale as base",0,1,1]],
    guide:["The gap between the bars is the profit or loss. The dashed line marks the reference amount.","Move the sale price through break-even. Switch the reference to the sale price and back. Percentages use at most four decimal places.","Why can two correct rates describe the same profit in dollars? Which one gives profit on cost?"],
    result:([cost,sale])=>tradeResult(cost,sale)
  },
  bsBatch:{
    title:"Combine three trades",
    fields:[["Cost A ($)",1,2000,1],["Cost B ($)",1,2000,1],["Cost C ($)",1,2000,1],["Sale A ($)",0,4000,1],["Sale B ($)",0,4000,1],["Sale C ($)",0,4000,1],["Show totals",0,1,1]],
    guide:["Each bar starts at zero change. A leftward bar shows a loss.","Vary the last sale until the gains pay for all the losses. Compare totals before finding a percentage. Rates use at most four decimal places.","When is the mean of the three rates the same as the percentage change on total cost?"],
    result:v=>{const {cost,sale}=batch(v);return tradeResult(cost,sale);}
  },
  bsTill:{
    title:"Follow the price label",
    fields:[["Label ($)",0.01,5000,0.01],["First cut (%)",0,100,0.1],["Second cut (%)",0,100,0.1],["Show receipt",0,1,1]],
    guide:["The second percentage applies to the price after the first cut. Zero removes a discount.","Keep the unrounded running price. At checkout, round the bill once to cents, half up. Change the label and keep the rates fixed.","How does the combined discount compare with the sum of the two rates? When are they equal?"],
    result:v=>{const p=till(v);return "Pay "+dollars(p.final)+" · save "+dollars(p.saved)+" · "+p.off+"% off before rounding";}
  }
};
export const isBuyingModel=(m:string):m is BuyingModel=>Object.hasOwn(buyingLabs,m);
