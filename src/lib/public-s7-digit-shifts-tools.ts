import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimalString} from "./public-rounding-tools";

// Work with a string of digits and a column count, including for the smallest units.
export function showScaled(digits:number,places:number){
  if(!digits)return "0";
  if(places<=0)return String(digits)+"0".repeat(-places);
  return decimalString(digits,places).replace(/0+$/,"").replace(/\.$/,"");
}
export const shiftDigits=([d,p,n,divide]:number[])=>({
  start:decimalString(d,p),finish:showScaled(d,p+(divide?n:-n)),move:divide?-n:n
});
export function divideSteps([d,p,n]:number[]){
  return Array.from({length:n+1},(_,i)=>showScaled(d,p+i));
}
export const lengthNames=["mm","cm","m","km"];
const millimetrePowers=[0,1,3,6];
export function unitPath([d,p,from,to]:number[]){
  const move=millimetrePowers[from]-millimetrePowers[to];
  return {move,amount:showScaled(d,p),converted:showScaled(d,p-move),
    all:millimetrePowers.map(k=>showScaled(d,p+k-millimetrePowers[from]))};
}
const digits:Limit=["Digits",0,9999,1],places:Limit=["Starting decimal places",0,3,1],power:Limit=["Power",1,6,1];
export const scaleWall=([d,p,n]:number[])=>[0,1,2].map(i=>showScaled(d,p-i*n));

export type DigitShiftsModel="s7ScaleWall"|"s7FixedPoint"|"s7BuildTen"|"s7RepeatedTenth"|"s7LengthStep";
export const digitShiftsLabs:Record<DigitShiftsModel,Activity>={
  s7ScaleWall:{title:"Build a three-level wall",fields:[digits,places,["Power for each step",1,3,1],["Levels revealed",0,2,1]],
    guide:["Read the bottom row and predict the middle value.","Reveal the middle level and predict the top. Change the power used on both rises.","Why is the total number of places moved twice the power for one step?"],
    result:v=>scaleWall(v).join(" → ")},
  s7FixedPoint:{title:"Keep the decimal point fixed",
    fields:[digits,places,power,["Multiply (0) or divide (1)",0,1,1]],
    guide:["Choose a non-zero digit and name its place. Predict which column it will occupy next.","Compare the rows at the fixed decimal point. Change the power one step at a time, then reverse the operation.","Which zeros are holding a place? Why can writing extra zeros at the end of a decimal fail?"],
    result:v=>{
      const {start,finish}=shiftDigits(v);
      return start+(v[3]?" ÷ ":" × ")+10**v[2]+" = "+finish;
    }},
  s7BuildTen:{title:"Build a power of ten",
    fields:[["Number of factors",1,8,1],["Reveal product",0,1,1]],
    guide:["Predict the number of zeros after 1.","Reveal the product. Increase the number of factors by one. Compare the new value with the old one.","Explain the difference between five copies of ten added together and five factors of ten."],
    result:([n])=>n+(n===1?" factor":" factors")+" · "+10**n},
  s7RepeatedTenth:{title:"One tenth each time",
    fields:[digits,places,power],
    guide:["Find the next row by dividing by ten.","Extend the list one step at a time. Identify the first result smaller than one, if there is one.","Which one division takes you from the first entry to the final entry?"],
    result:v=>"Divide by "+10**v[2]+" · "+divideSteps(v).at(-1)},
  s7LengthStep:{title:"One length in four units",
    fields:[digits,places,["From · mm 0, cm 1, m 2, km 3",0,3,1],["To · mm 0, cm 1, m 2, km 3",0,3,1]],
    guide:["Predict whether the number of units should increase or decrease for the same length.","Choose each destination in turn. Read the scale factors between neighbouring units. Go all the way from millimetres to kilometres.","Why does changing from metres to centimetres use two places but changing from metres to kilometres use three?"],
    result:v=>unitPath(v).amount+" "+lengthNames[v[2]]+" = "+unitPath(v).converted+" "+lengthNames[v[3]]}
};
export const isDigitShiftsModel=(m:string):m is DigitShiftsModel=>Object.hasOwn(digitShiftsLabs,m);
