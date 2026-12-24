import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export function zoomShare([n,whole]:number[]){
  return {percent:n/10,decimal:n/1000,fraction:value(n,1000),amount:n*whole/1000};
}
export function boardShare([percent,whole]:number[]){
  return {complete:Math.floor(percent/100),extra:percent%100,total:percent*whole/100,difference:(percent-100)*whole/100};
}
export function compareThirds([n,trial]:number[]){
  const difference=n*10000-trial*3;
  return {label:value(n,3),rounded:(n*100/3).toFixed(2),relation:difference===0?"=":difference>0?">":"<"};
}
export type ExtremePercentsModel="s7ZoomCell"|"s7ExtraGrid"|"s7ThirdsLine";
export const extremePercentsLabs:Record<ExtremePercentsModel,Activity>={
  s7ZoomCell:{title:"Inside one cell",
    fields:[["Tenths of one cell",0,10,1],["Amount for the full grid",1,5000,1],["Show subdivisions",0,1,1]],
    guide:["The full grid is 100%. Locate the outlined cell. The large rectangle shows just this cell under a magnifying glass.",
      "Fill half the rectangle. Predict the percentage of the original grid and the share of the amount. Show the ten divisions and try a different count.",
      "How many of your tiny strips would fill a cell? How many would fill a grid? Explain why 0.5% and 50% give different amounts."],
    result:v=>{const x=zoomShare(v);return x.percent+"% · "+x.decimal+" · "+x.fraction+" · amount "+x.amount;}},
  s7ExtraGrid:{title:"More than a single grid",
    fields:[["Percentage of one grid",0,300,1],["Amount for one grid",1,5000,1],["Mark complete grids",0,1,1]],
    guide:["One board of 100 cells is the reference amount. Each extra board uses exactly the same scale.",
      "Set a percentage above 100. Mark the complete boards. Predict the total amount and the difference from one board. Keep the percentage fixed and double the reference amount.",
      "How does a total of 135% differ from an increase of 135%? Show both on these boards."],
    result:v=>{const {complete,extra,total,difference}=boardShare(v);return complete+" whole + "+extra+" cells · total "+total+" · change "+(difference>0?"+":"")+difference;}},
  s7ThirdsLine:{title:"Exact mark or rounded label?",
    fields:[["Thirds of the whole",1,6,1],["Trial in hundredths of a per cent",0,20000,1],["Show nearest 0.01%",0,1,1]],
    guide:["One whole is the distance to 100%. Predict where one third will lie. Set a trial of 3333 to mark 33.33%.",
      "Compare the markers. When they look the same, multiply the trial by three. Does the result equal the target number of hundreds?",
      "Explain why rounding to the nearest hundredth of a per cent can put a label either above or below the exact amount."],
    result:v=>{const {label,rounded,relation}=compareThirds(v);return label+" "+relation+" "+v[1]/100+"% · rounded "+rounded+"%";}}
};
export const isExtremePercentsModel=(m:string):m is ExtremePercentsModel=>Object.hasOwn(extremePercentsLabs,m);
