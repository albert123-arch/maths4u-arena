import type {Activity} from "./public-activities";

import {decimalString} from "./public-rounding-tools";

export const smallSteps=["× 0.1","× 0.01","÷ 0.1","÷ 0.01"];
const step=(k:number)=>[0,-1,-2,1,2][k];
export function placeMove(n:number,p:number){
  if(n===0)return "0";
  if(p<=0)return String(n)+"0".repeat(-p);
  return decimalString(n,p).replace(/0+$/,"").replace(/\.$/,"");
}
export function moveData([n,p,k,j]:number[]){
  const power=step(k),net=power+step(j);
  return {start:decimalString(n,p),middle:placeMove(n,p-power),end:placeMove(n,p-net),power,net};
}
export function portionText([n,small]:number[]){
  return decimalString(n,2)+(small?" ÷ 0.01 = ":" ÷ 0.1 = ")+placeMove(n,small?0:1);
}
export type TenthsAndHundredthsModel="s8DecShift"|"s8Portions"|"s8ReverseScale";
export const tenthsAndHundredthsLabs:Record<TenthsAndHundredthsModel,Activity>={
  s8DecShift:{title:"Move the digits, keep the point",
    fields:[["Digits",0,99999,1],["Decimal places",0,5,1],["Operation",1,4,1],["Show destination",0,1,1]],
    guide:["Identify the units column just left of the fixed marker. Choose one operation and predict whether each digit gains or loses place value.",
      "Reveal the lower row. Follow a non-zero digit to its new column. Explain the zeros needed to keep the point fixed.",
      "Repeat with an integer, a number below one and zero. Describe the effect of dividing by one hundredth."],
    result:v=>{const a=moveData(v);return a.start+" "+smallSteps[v[2]-1]+" = "+a.middle;}},
  s8Portions:{title:"How many parts fit?",
    fields:[["Hundredths",0,300,1],["Count hundredths",0,1,1],["Show count",0,1,1]],
    guide:["Each large square is one whole. Each complete row is one tenth and each small cell is one hundredth.",
      "Count rows including parts of a row. Then switch to individual cells and predict how the count changes.",
      "Show why the number of hundredths in an amount is ten times the number of tenths in that same amount."],
    result:portionText},
  s8ReverseScale:{title:"Combine two scale changes",
    fields:[["Digits",0,99999,1],["Decimal places",0,5,1],["First operation",1,4,1],["Second operation",1,4,1],["Reveal route",0,1,1]],
    guide:["Choose a pair of operations. Predict the result by combining the number and direction of place changes.",
      "Reveal the middle and last cards. Which second operation always undoes the first one?",
      "Compare two different routes with the same overall effect. Try zero and explain why it cannot identify a missing operation."],
    result:v=>{const r=moveData(v);return r.start+" → "+r.middle+" → "+r.end;}}
};
export const isTenthsAndHundredthsModel=(m:string):m is TenthsAndHundredthsModel=>Object.hasOwn(tenthsAndHundredthsLabs,m);
