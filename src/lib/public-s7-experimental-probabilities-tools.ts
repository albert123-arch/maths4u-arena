import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export const bags=[[2,5,3],[4,1,5],[3,4,3],[6,2,2]] as const;
export const piDigits="1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679";
export function digitStream(run:number,n:number){
  let state=run;
  function next(){
    state=(Math.imul(state,1664525)+1013904223)>>>0;
    return Math.floor(state*10/4294967296);
  }
  for(let i=0;i<10;i++)next();
  return Array.from({length:n},next);
}
export function mysteryBag([id,run,n]:number[]){
  const sizes=bags[id-1],counts=[0,0,0];
  const record=digitStream(run,n).map(x=>x<sizes[0]?0:x<sizes[0]+sizes[1]?1:2);
  for(const i of record)counts[i]++;
  return {sizes,record,counts,rates:counts.map(x=>value(x,n))};
}
export function digitLog([target,n,run,pi]:number[]){
  const digits=pi?Array.from(piDigits.slice(0,n),Number):digitStream(run,n);
  let hits=0;
  const totals=digits.map(x=>hits+=Number(x===target));
  return {digits,totals,hits,rate:value(hits,digits.length)};
}
export type TrialRecordsModel="s7MysteryBag"|"s7DigitLog";
export const trialRecordsLabs:Record<TrialRecordsModel,Activity>={
  s7MysteryBag:{title:"Draw, record and replace",
    fields:[["Bag",1,4,1],["Run",1,100,1],["Draws",1,500,1],["Look inside",0,1,1]],
    guide:["Each bag holds ten counters of three types. Draw a counter, record it, put it back and mix before drawing again. Predict the most common type.",
      "Record your estimates after ten draws. Extend the same run to one hundred draws. Reveal the bag and compare the observed fractions with the exact chances.",
      "Change the run to repeat the experiment with the same bag. Is a longer record always closer? Explain why replacement is important."],
    result:v=>{const g=mysteryBag(v);return "Observed A "+g.rates[0]+" · B "+g.rates[1]+" · C "+g.rates[2];}
  },
  s7DigitLog:{title:"Trace one digit",
    fields:[["Digit to track",0,9,1],["Positions",1,100,1],["Simulated run",1,100,1],["Use digits of pi",0,1,1],["Show one tenth",0,1,1]],
    guide:["Choose a digit. The graph shows the fraction of hits from the start up to each position. The simulated stream models ten equally likely digits.",
      "Extend a short record to 100 positions. Show the one-tenth reference line. Change the run to repeat with another simulated stream.",
      "Switch to the digits after the decimal point of pi. These are a fixed list. How does counting them differ from repeating a random experiment?"],
    result:v=>{const g=digitLog(v);return g.hits+" of "+v[1]+" · observed fraction "+g.rate;}
  }
};
export const isTrialRecordsModel=(m:string):m is TrialRecordsModel=>Object.hasOwn(trialRecordsLabs,m);
