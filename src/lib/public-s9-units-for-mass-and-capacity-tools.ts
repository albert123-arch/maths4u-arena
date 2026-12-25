import type {Activity} from "./public-activities";
import {shiftPoint} from "./public-standard-tools";

export type MassCapacity9Model="s9Measures"|"s9Portions"|"s9VolumeFill"|"s9Dispense";
export const prefixes9=["n","μ","m","","k","M","G","T"];
export function measures9([a,b,i,j,k]:number[]){
  const unit=k?"L":"g",source=prefixes9[i-1]+unit,target=prefixes9[j-1]+unit;
  return {source,target,original:shiftPoint(a,b),places:3*(i-j),converted:shiftPoint(a,b+3*(i-j))};
}
export function portions9([amount,count,kind]:number[]){
  const small=["μg","mg","μL","mL"][kind-1],large=["mg","g","mL","L"][kind-1];
  const total=amount*count;
  return {small,large,total,whole:Math.floor(total/1000),rest:total%1000};
}
export function volumeFill9([length,width,height,level,unit]:number[]){
  const full=length*width*height*(unit?1000:.001);
  return {litres:Number(full.toFixed(3)),depth:height*level/100,filled:Number((full*level/100).toFixed(5))};
}
export function dispense9([rate,seconds,capacity]:number[]){
  const total=rate*seconds;
  return {total,count:Math.floor(total/capacity),rest:total%capacity};
}
export const massCapacity9Labs:Record<MassCapacity9Model,Activity>={
  s9Measures:{
    title:"Choose the unit and scale",
    fields:[["Coefficient",1,9.99,.01],["Power of ten",-6,6,1],["From unit",1,8,1],["To unit",1,8,1],["Capacity instead of mass",0,1,1],["Show conversion",0,1,1]],
    guide:["Choose mass or capacity. Each step to the right makes a single unit 1000 times as large.",
      "Predict whether the number should grow or shrink. Move the destination before revealing the conversion.",
      "Compare mL and ML. Why does capitalising the prefix matter?"],
    result:v=>{const r=measures9(v);return r.original+" "+r.source+" = "+r.converted+" "+r.target}
  },
  s9Portions:{
    title:"Collect tiny portions",
    fields:[["Amount per portion",1,1000,1],["Number of portions",1,1000,1],["Unit pair",1,4,1],["Show totals",0,1,1]],
    guide:["Choose a pair of units. The line shows how far the current amount fills the next group of 1000 small units.",
      "Estimate the number of portions for one larger unit. Try to reach it exactly. What happens when the portion size does not divide 1000?",
      "Find two different combinations with the same total. Explain how you adjusted the count."],
    result:v=>{const r=portions9(v);return r.total+" "+r.small+" = "+r.total/1000+" "+r.large}
  },
  s9VolumeFill:{
    title:"From dimensions to capacity",
    fields:[["Inside length",1,80,1],["Inside width",1,80,1],["Inside height",1,80,1],["Fill (%)",0,100,1],["Use metres",0,1,1],["Turn (degrees)",0,359,1],["Show capacity",0,1,1]],
    guide:["Choose centimetres or metres for all three internal dimensions. Changing the unit keeps the numbers and creates a different tank.",
      "Drag to turn. Change the fill level while keeping the base fixed. What fraction of the height gives a quarter of the capacity?",
      "Compare two tanks with the same base area and height but different base shapes. Could they hold different amounts?"],
    result:v=>{const r=volumeFill9(v);return "Full "+r.litres+" L · contents "+r.filled+" L"}
  },
  s9Dispense:{
    title:"Follow a steady flow",
    fields:[["Flow (mL/s)",1,500,1],["Time (s)",0,300,1],["Bottle size (mL)",10,2000,10],["Show amounts",0,1,1]],
    guide:["A tap fills identical bottles, switching instantly at the brim. Predict the time to fill the first one.",
      "Step through the last seconds before the next bottle fills. Explain where the remainder goes.",
      "Keep the same time and double the flow rate. Must the number of complete bottles double?"],
    result:v=>{const r=dispense9(v);return r.total+" mL · "+r.count+" full · "+r.rest+" mL left"}
  }
};
export const isMassCapacity9Model=(m:string):m is MassCapacity9Model=>Object.hasOwn(massCapacity9Labs,m);
