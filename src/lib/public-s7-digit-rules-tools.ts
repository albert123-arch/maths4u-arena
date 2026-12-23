import type {Activity} from "./public-activities";
import {digitSum} from "./public-prime-tools";

export type DigitRulesModel="s7Slot"|"s7Compare";
export function slotNumber([a,b,c]:number[]){
  return 100*a+10*b+c;
}
export function candidateDigits(values:number[]){
  const [, , ,slot,d]=values;
  return Array.from({length:10},(_,i)=>i).filter(i=>{
    const v=values.slice();
    v[slot]=i;
    return v[0]!==0&&slotNumber(v)%d===0;
  });
}
export function divisionRecord(n:number,d:number){
  const q=Math.floor(n/d);
  return {d,q,r:n-d*q};
}
export const digitRulesLabs:Record<DigitRulesModel,Activity>={
  s7Slot:{title:"Change a single digit",fields:[["Hundreds",1,9,1],["Tens",0,9,1],["Ones",0,9,1],["Column · 0 hundreds, 1 tens, 2 ones",0,2,1],["Divisor",2,12,1]],
    guide:["Which digits could fill the highlighted column? The number must have three digits.","Change only the highlighted digit and inspect the digit sum or the ending. Check all ten choices, excluding zero in the hundreds column.","Which changes make a difference for your test? Compare the full list of successful digits with your prediction."],
    result:v=>{
      const n=slotNumber(v),allowed=candidateDigits(v);
      return "Remainder "+n%v[4]+" · possible digits "+(allowed.join(", ")||"none");
    }},
  s7Compare:{title:"Compare two tests",fields:[["Number",101,9999,1],["First divisor",2,12,1],["Second divisor",2,12,1],["Show divisions",0,1,1]],
    guide:["Predict which divisions will be exact from the digits alone.","Check both remainders. Try to make just the first test pass, then just the second. Try changing one digit at a time.","Does passing one test always imply passing the other? Use an example or explain the factor connection."],
    result:([n,a,b])=>"Digit sum "+digitSum(n)+" · remainders "+n%a+" and "+n%b}
};
export const isDigitRulesModel=(m:string):m is DigitRulesModel=>Object.hasOwn(digitRulesLabs,m);
