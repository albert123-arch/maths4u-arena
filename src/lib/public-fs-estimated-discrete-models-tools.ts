import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {barKey,sum} from "./public-fs-chi";
import {combine} from "./public-fs-classes";
import {binomialCells,expectedCounts,waitingCells,poissonCells} from "./public-fs-discrete";
export type FSChiEstimatedModel="fsThreeEstimate"|"fsEventEstimate"|"fsWaitingEstimate"|"fsFixedOrFitted"|"fsLastDegree";
const total=(o:number[])=>sum(o.map((v,k)=>v*k));
export function fittedTrial(model:FSChiEstimatedModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsThreeEstimate"){
    const o=[24-i,40,28,8+i],t=total(o),p=j?.5:t/300;
    const a=combine(o,expectedCounts(100,binomialCells(3,p)),[1,1,1,1],["0","1","2","3"],1-j);
    return {title:"Three attempts per round",formula:j?"p=0.5":"\\hat p=\\frac{\\sum rO_r}{3N}",
      caption:"100 rounds · "+t+" successes",
      guide:"Record the number of successes in each independent round. Move one round at a time from zero to three. Compare fitting a binomial law with testing a fixed chance of one half at 5%. "+barKey,
      hint:"One fitted value is used for all three attempts. Divide the total number of successes by 300. Four groups give row 2 when fitted and row 3 when specified.",
      report:(j?"Stated":"Fitted")+" p = "+show(p)+". "+a.result,...a.plot};
  }
  if(model==="fsEventEstimate"){
    const o=[38+i,36-2*i,17+i,6,3],t=total(o);
    const a=combine(o,expectedCounts(100,poissonCells(t/100,4)),j?[1,1,1,2]:[1,1,1,1,1],j?["0","1","2","3+"]:["0","1","2","3","4+"],1);
    return {title:"A rate from the raw counts",formula:"\\hat\\lambda=\\bar x",
      caption:t+" events in 100 intervals",
      guide:"The three observations in the final group are all exactly four. Each move changes two single-event intervals to a zero and a two. Fit a Poisson law and test at 5%. "+barKey,
      hint:"The transfers preserve the event total. Model counts must allow more than four events even though no such interval was observed.",
      report:"Fitted mean = "+t/100+". "+a.result,...a.plot};
  }
  if(model==="fsWaitingEstimate"){
    const o=[42,18,8,7,5],t=155+i,p=80/t;
    const a=combine(o,expectedCounts(80,waitingCells(p,5)),j?[1,1,1,2]:[1,1,1,1,1],j?["1","2","3","4+"]:["1","2","3","4","5+"],1);
    return {title:"Beyond the last class",formula:"\\hat p=1/\\bar x=N/T",
      caption:"T = "+t+" trials · 80 runs",
      guide:"Each run ends on its first success. Five runs take at least five trials each. Change the extra trials beyond those first five in the tail. Compare a finer table with a planned coarser table at 5%. "+barKey,
      hint:"The same grouped observations can hide different totals T. Use the recorded trial total to fit the model. Check each expected count before choosing a reference row.",
      report:"Fitted p = "+show(p,4)+". "+a.result,...a.plot};
  }
  if(model==="fsFixedOrFitted"){
    const d=i+1,o=[4,16+d,24-2*d,16+d,4],p=j?.5:total(o)/256;
    const a=combine(o,expectedCounts(64,binomialCells(4,p)),[2,1,2],["0–1","2","3–4"],1-j);
    return {title:"Two uses of one half",formula:"\\nu=k-1-q",
      caption:"Original counts · "+o.join(", "),
      guide:"A score counts successes in four attempts. The raw mean is two. The expected counts at zero and four are both four, so both end pairs are combined. Test at 5%. "+barKey,
      hint:"The probability has the same numerical value in both tests. Only a value obtained from these observations uses a further degree of freedom.",
      report:(j?"Stated":"Fitted")+" p = "+p+". "+a.result,...a.plot};
  }
  const o=j===2?[25+i,50-2*i,25+i]:[64+i,32-2*i,4+i],p=total(o)/200;
  const a=combine(o,expectedCounts(100,binomialCells(2,p)),j===1?[1,2]:[1,1,1],j===1?["0","1–2"]:["0","1","2"],1);
  return {title:j===2?"Test the board model":"One constraint too many",formula:"\\nu=k-1-1",
    caption:"Case "+j+" · 100 pairs · "+total(o)+" successes",
    guide:"For each pair record the number of successes. Fit the common chance from the 200 trials. Case 0 shows the data, case 1 merges scores 1 and 2. Case 2 tests a different sample of boards at 5%. "+barKey,
    hint:j===2?"Each of the three expected counts reaches five. One fitted probability leaves row 1.":"An expectation of four forces a merge. Two final categories leave zero degrees of freedom after fitting one parameter. This procedure cannot give a valid test.",
    report:"Fitted p = "+p+". Groups = "+a.e.length+". "+a.result,...a.plot};
}
function lab(key:FSChiEstimatedModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>fittedTrial(key,v).report};
}
export const fsChiEstimatedLabs:Record<FSChiEstimatedModel,Activity>={
  fsThreeEstimate:lab("fsThreeEstimate","Estimate one chance per trial",[["extreme transfer",0,8,1],["Use a preassigned half",0,1,1],["View",0,2,1]],[
    "Find the number of successful trials.","Estimate the chance per trial.","Compare the fit with a claim fixed in advance."
  ]),
  fsEventEstimate:lab("fsEventEstimate","Count events before pooling",[["paired transfer",0,8,1],["Pool the upper counts",0,1,1],["View",0,2,1]],[
    "Find the raw event total.","Check the open class.","Group only after estimating the rate."
  ]),
  fsWaitingEstimate:lab("fsWaitingEstimate","Reveal hidden trials",[["extra trials",0,8,1],["Collect all waits from four",0,1,1],["View",0,2,1]],[
    "Calculate the least possible total.","Change the number of later trials.","Use the actual total to estimate the probability."
  ]),
  fsFixedOrFitted:lab("fsFixedOrFitted","Same numbers, different hypotheses",[["spread index",0,8,1],["Set one half in advance",0,1,1],["View",0,2,1]],[
    "Identify why the mean stays fixed.","Test a family with one estimated probability.","Compare with a specified model."
  ]),
  fsLastDegree:lab("fsLastDegree","Check the row after pooling",[["paired move",0,8,1],["pair case",0,2,1],["View",0,2,1]],[
    "Find the smallest expected count.","Join the adjacent pair in both rows.","Check that a reference row remains."
  ])
};
export const isFSChiEstimatedModel=(key:string):key is FSChiEstimatedModel=>Object.hasOwn(fsChiEstimatedLabs,key);
