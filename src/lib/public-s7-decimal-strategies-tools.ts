import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimalString} from "./public-rounding-tools";
import {lowest} from "./public-equivalent-tools";

export function equivalentPair([a,b,k,divide]:number[]){
  const x=decimalString(a,2),scaled=decimalString(a*k,2);
  const first=x+" × "+b*k;
  const second=divide?x+" ÷ "+b:scaled+" × "+b;
  const answer=divide?(a%(100*b)?lowest(a,100*b):String(a/(100*b))):decimalString(a*k*b,2);
  return {top:divide?scaled+" ÷ "+b*k:first,second,answer};
}
export function nearProduct([a,n]:number[]){
  const base=10*Math.round(n/10),delta=n-base;
  return {base,delta,large:a*base,correction:a*delta,total:a*n};
}
export function lineOrder([l,w,extra,count,small,large]:number[]){
  const outline=2*(l+w),one=outline+w+extra,total=count*one;
  const covered=7500*small+12500*large;
  return {outline,one,total,covered,left:covered-total,cost:18*small+28*large};
}
const amount:Limit=["Amount in hundredths",1,9999,1];
export type DecimalStrategiesModel="s7KeepValue"|"s7NearTen"|"s7CourtLines";
export const decimalStrategiesLabs:Record<DecimalStrategiesModel,Activity>={
  s7KeepValue:{title:"Two calculations, one value",
    fields:[amount,["Smaller whole factor or divisor",1,25,1],["Common factor",2,10,1],["Multiply (0) or divide (1)",0,1,1]],
    guide:["Read both calculations. Decide what has happened to the first number and to the second.","Increase the common factor and compare the two rows. Switch from products to divisions.","Why do factors change in opposite directions for multiplication but in the same direction for division?"],
    result:v=>"Both equal "+equivalentPair(v).answer},
  s7NearTen:{title:"Use a nearby multiple of ten",
    fields:[amount,["Whole multiplier",5,99,1],["Show correction",0,1,1]],
    guide:["Choose the closest multiple of ten and predict whether the first product is too large or too small.","Find the value of the extra or missing copies. Reveal the correction. Change from 19 copies to 21.","Explain why the correction must count whole copies of the decimal rather than single units."],
    result:v=>"Exact product "+decimalString(nearProduct(v).total,2)},
  s7CourtLines:{title:"Mark out a sports festival",
    fields:[["Length in cm",2000,4000,25],["Width in cm",1000,2000,25],["Separate guide in cm",100,1800,25],["Areas",1,8,1],["Small tins",0,20,1],["Large tins",0,15,1]],
    guide:["Estimate the boundary, one cross line and one separate guide for each identical area. Count every line once.","A small tin covers 75 m for $18 and a large tin covers 125 m for $28. Change the order and compare coverage with the required length.","Can an order with more tins cost less? Compare a small-only order, a large-only order and a mixture."],
    result:v=>{
      const {total,cost,left}=lineOrder(v);
      return decimalString(total,2)+" m needed · $"+cost+" · "+decimalString(Math.abs(left),2)+" m "+(left<0?"short":"spare");
    }}
};
export const isDecimalStrategiesModel=(m:string):m is DecimalStrategiesModel=>Object.hasOwn(decimalStrategiesLabs,m);
