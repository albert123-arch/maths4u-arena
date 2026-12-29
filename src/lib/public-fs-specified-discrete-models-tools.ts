import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {barKey} from "./public-fs-chi";
import {combine} from "./public-fs-classes";
import {binomialCells,expectedCounts,waitingCells,poissonCells} from "./public-fs-discrete";
export type FSChiSpecifiedModel="fsUniformFaces"|"fsBatchThree"|"fsWaitTail"|"fsEventTail"|"fsEndPairs";
export function specifiedTrial(model:FSChiSpecifiedModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsUniformFaces"){
    const scale=j+1,d=i+3;
    const a=combine([25+d,25-d,26,24].map(v=>scale*v),Array(4).fill(25*scale),[1,1,1,1],["A","B","C","D"]);
    return {title:"Four equally likely symbols",formula:"E_i=N/4",
      caption:"N = "+100*scale+" · move "+d*scale+" from B to A",
      guide:"A device produces one of four symbols independently each time. The model assigns each symbol the same chance. Test at 5%. "+barKey,
      hint:"Doubling all counts leaves the proportions unchanged but doubles each contribution. Assume the larger sample consists of fresh independent observations.",
      report:"Each expectation = "+a.e[0]+". "+a.result,...a.plot};
  }
  if(model==="fsBatchThree"){
    const p=j?.4:.5;
    const e=expectedCounts(80,binomialCells(3,p)),a=combine([10+i,30-i,28,12],e,[1,1,1,1],["0","1","2","3"]);
    return {title:"Count successful sensors",formula:"P(X=r)=\\binom3r p^r(1-p)^{3-r}",
      caption:"80 panels · n = 3 · p = "+p,
      guide:"Each panel has three independent sensors. The score is the number that work on a test. Change the proposed probability and compare the same observations at 5%. "+barKey,
      hint:"For each specified probability, all four expected frequencies reach five. Giving a value in advance costs no extra degree of freedom.",
      report:"Expected threes = "+show(e[3])+". "+a.result,...a.plot};
  }
  if(model==="fsWaitTail"){
    const e=expectedCounts(96,waitingCells(.5,5));
    const a=combine([44,25,15,4+i,8-i],e,j?[1,1,1,2]:[1,1,1,1,1],j?["1","2","3","4+"]:["1","2","3","4","5+"]);
    return {title:"Trial of the first success",formula:"P(X\\ge r)=(1-p)^{r-1}",
      caption:"Final two counts · "+(4+i)+" and "+(8-i),
      guide:"In 96 independent runs each trial succeeds with probability one half. Group from trial 5 or trial 4. Compare the two predetermined reporting rules at 5%. "+barKey,
      hint:"A wait of at least five means four initial failures. A coarser reporting rule hides differences between trial four and later trials.",
      report:"Last expectation = "+a.e.at(-1)+". "+a.result,...a.plot};
  }
  if(model==="fsEventTail"){
    const e=expectedCounts(100,poissonCells(1,4));
    const a=combine([38+i,32-i,19,8,3],e,j?[1,1,1,2]:[1,1,1,1,1],j?["0","1","2","3+"]:["0","1","2","3","4+"]);
    return {title:"A Poisson arrival rate",formula:"P(X\\ge3)=1-P(X\\le2)",
      caption:"Rate 1 · zero count = "+(38+i),
      guide:"A scanner records arrivals in 100 independent time slots. The specified Poisson mean is one per slot. The final group includes all higher counts. "+barKey,
      hint:"Combine exactly three with four or more. Use full precision for the complement and for all four contributions in the 5% test.",
      report:"Last expectation = "+show(a.e.at(-1)!,3)+". "+a.result,...a.plot};
  }
  const d=i+2,e=expectedCounts(64,binomialCells(4,.5));
  const a=combine([4,16+d,24,16-d,4],e,j?[2,1,2]:[1,1,1,1,1],j?["0–1","2","3–4"]:["0","1","2","3","4"]);
  return {title:"A four-bit signal",formula:"X\\sim\\mathrm{B}(4,0.5)",
    caption:"64 signals · excess at score 1 = "+d,
    guide:"Count active bits in each independent signal. Under the hypothesis the four bits are independent and each has chance one half of being active. Test at 5%. "+barKey,
    hint:"Combine zero with one and four with three. Compare the final frequencies with the expected totals 20, 24 and 20.",
    report:"Groups = "+a.o.length+". "+a.result,...a.plot};
}
function lab(key:FSChiSpecifiedModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>specifiedTrial(key,v).report};
}
export const fsChiSpecifiedLabs:Record<FSChiSpecifiedModel,Activity>={
  fsUniformFaces:lab("fsUniformFaces","Check four symbols",[["transfer index",0,8,1],["Repeat the counts twice",0,1,1],["View",0,2,1]],[
    "Compare the four heights.","Find the largest contribution.","Double the counts and test the same proportions."
  ]),
  fsBatchThree:lab("fsBatchThree","Three sensors in each panel",[["displacement",0,8,1],["Specify a probability of 0.4",0,1,1],["View",0,2,1]],[
    "List all possible scores.","Change the proposed success probability.","Check both extreme expectations."
  ]),
  fsWaitTail:lab("fsWaitTail","Keep the waiting-time tail",[["tail transfer",0,8,1],["Report four trials or more",0,1,1],["View",0,2,1]],[
    "Identify the starting value.","Compare the last two groups.","Combine them and check what information remains."
  ]),
  fsEventTail:lab("fsEventTail","Complete the event model",[["arrival shift",0,8,1],["Combine three and above",0,1,1],["View",0,2,1]],[
    "Read the expected count for four or more.","Join this group to exactly three.","Use the row for the retained groups."
  ]),
  fsEndPairs:lab("fsEndPairs","Test both ends",[["imbalance",0,8,1],["Join both extreme pairs",0,1,1],["View",0,2,1]],[
    "Locate the two small expectations.","Merge both pairs and count the final groups.","Change the imbalance until the conclusion changes."
  ])
};
export const isFSChiSpecifiedModel=(key:string):key is FSChiSpecifiedModel=>Object.hasOwn(fsChiSpecifiedLabs,key);
