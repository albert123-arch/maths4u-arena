import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimalString} from "./public-rounding-tools";
import {money} from "./public-s7-rounding-readings-tools";

export function productPair([digits,p,factor]:number[]){
  const integer=digits*factor;
  return {integer,amount:decimalString(digits,p),actual:decimalString(integer,p)};
}
export function multiplicationGrid([digits,p,factor]:number[]){
  const unit=10**p,part=digits%unit;
  const across=[digits-part,part],down=[factor-factor%10,factor%10];
  const cells=down.flatMap(n=>across.map(k=>k*n));
  return {across,down,cells,total:cells.reduce((a,b)=>a+b)};
}
export function packCost([teams,kits,each,spares]:number[]){
  const count=teams*kits+spares;
  return {count,bill:count*each,base:teams*kits*each,extra:spares*each};
}
export type DecimalProductsModel="s7ScaleProduct"|"s7PartsGrid"|"s7KitOrder";
const base:Limit[]=[["Digits",1,9999,1],["Places",1,3,1],["Whole factor",1,99,1]];
export const decimalProductsLabs:Record<DecimalProductsModel,Activity>={
  s7ScaleProduct:{title:"Pair a whole and decimal product",
    fields:[...base,["Reveal decimal answer",0,1,1]],
    guide:["Estimate the product at the bottom. Which factor changes between rows?","Use the whole product and rename it in tenths, hundredths or thousandths. Reveal the result. Vary only the number of places.","Why is the product divided by the same power of ten as the first factor?"],
    result:v=>{
      const {integer,actual}=productPair(v);
      return integer+" ÷ "+10**v[1]+" = "+actual;
    }},
  s7PartsGrid:{title:"Four partial products",
    fields:[...base,["Cells revealed",0,4,1]],
    guide:["Predict the product size before splitting the factors. Identify the whole and decimal parts across the top.","Multiply the two headings for each cell, then reveal one product at a time. Add the four results. Try a factor with zero ones.","How could you reassemble the same product using just two parts?"],
    result:v=>"Sum of cells · "+decimalString(multiplicationGrid(v).total,v[1])},
  s7KitOrder:{title:"Build the workshop order",
    fields:[["Teams",1,12,1],["Kits per team",1,12,1],["Price per kit in cents",1,9999,1],["Extra kits",0,8,1]],
    guide:["Estimate the price of one team’s kits. Decide whether the spares are per team or for the whole workshop.","Read each row as one team’s kits. Add the spares once. Find the total by grouping and then by counting every kit.","If you add one kit per team, by how much does the cost change? Compare with adding just one spare."],
    result:v=>{
      const {bill,count}=packCost(v);
      return count+" kits · "+money(bill);
    }}
};
export const isDecimalProductsModel=(m:string):m is DecimalProductsModel=>Object.hasOwn(decimalProductsLabs,m);
