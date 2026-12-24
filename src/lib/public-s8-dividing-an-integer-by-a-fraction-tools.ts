import type {Activity} from "./public-activities";

import {value} from "./public-fractions-tools";
import {mixedLabel} from "./public-s8-subtracting-mixed-numbers-tools";
import type {Limit} from "./public-number-tools";
export type CountFractionGroupsModel="s8MakeGroups"|"s8HourScale"|"s8DivisorSwap";
const numerator:Limit=["Numerator",1,15,1],denominator:Limit=["Denominator",2,16,1];
export function groupCounts([n,p,d]:number[]){
  const pieces=n*d,complete=Math.floor(pieces/p),extra=pieces%p;
  return {pieces,complete,extra,proper:p<d,answer:mixedLabel(pieces,p),left:value(extra,d),partial:value(extra,p)};
}
const adjust="Use a positive fraction below one";
export const countFractionGroupsLabs:Record<CountFractionGroupsModel,Activity>={
  s8MakeGroups:{
    title:"Count groups across the wholes",fields:[["Whole units",1,18,1],numerator,denominator,["Group the pieces",0,1,1]],
    guide:["Each row represents one whole. Predict how many groups can be filled from all the rows together.",
      "Read along the rows. When a group reaches an edge it continues on the next row. Adjacent groups alternate colours. A hollow piece is left over.",
      "What fraction of a whole unit remains? What fraction of the next group does it fill?"],
    result:v=>{
      const {proper,answer,complete,left,partial}=groupCounts(v);
      return proper?complete+" complete · "+left+" units left · "+partial+" of a group · quotient "+answer:adjust;
    }
  },
  s8HourScale:{
    title:"Scale a steady rate to an hour",fields:[["Amount measured",1,120,1],numerator,denominator,["Complete the hour",0,1,1]],
    guide:["A whole hour is split into equal intervals. Which part of the hour is known?",
      "Find the amount per interval. Fill the other intervals at the same steady rate.",
      "Explain why dividing by the elapsed fraction of an hour gives the amount for one hour."],
    result:([n,p,d])=>p<d?value(n,p)+" per interval · "+value(n*d,p)+" per hour":adjust
  },
  s8DivisorSwap:{
    title:"Keep the total and change the group",fields:[["Whole units",1,24,1],numerator,denominator,["Second numerator",1,15,1]],
    guide:["Which group size will fit more times into the same amount?",
      "The denominators are equal. Change one numerator and compare the quotient bars. Try doubling one numerator.",
      "When a divisor doubles, why does its quotient halve? Check by multiplying back."],
    result:([n,p,d,q])=>Math.max(p,q)<d?"Quotients "+mixedLabel(n*d,p)+" and "+mixedLabel(n*d,q)+" · "+(p===q?"equal":p<q?"first greater":"second greater"):adjust
  }
};
export const isCountFractionGroupsModel=(m:string):m is CountFractionGroupsModel=>Object.hasOwn(countFractionGroupsLabs,m);
