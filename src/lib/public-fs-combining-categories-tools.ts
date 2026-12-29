import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {barKey,frequencyPlot,goodness} from "./public-fs-chi";
import {combine} from "./public-fs-classes";
export type FSChiPoolingModel="fsRareCheck"|"fsMergeTail"|"fsBothEnds"|"fsDegreesLeft"|"fsAfterPooling";
export function chiPoolingTrial(model:FSChiPoolingModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsRareCheck"){
    const last=3+i/2,e=[12,15,13-last,last],o=j?[13,14,5,8]:[13,14,11,2];
    const a=goodness(o,e);
    return {title:"Check the model counts",formula:"E_i=Np_i\\ge5",
      caption:"Last group · O = "+o[3]+" · E = "+last,
      guide:"Compare proposed models for 40 observations. The last two expected counts sum to 13. Switch between two observed samples without changing the chosen expectations. "+barKey,
      hint:"Check the expected frequencies before using the reference distribution. An observed count of two is allowed when its expectation is at least five.",
      report:"Minimum expected = "+Math.min(...e)+". "+(a.small?"Combine the final groups.":"All expectations meet the condition."),
      ...frequencyPlot(o,e)};
  }
  if(model==="fsMergeTail"){
    const q=combine([26,18,8,8-i,i],[24,16,12,5,3],j?[1,1,1,2]:[1,1,1,1,1],j?["1","2","3","4+"] :["1","2","3","4","5"]);
    return {title:"One upper group",formula:"O_{4+}=O_4+O_5,\\quad E_{4+}=E_4+E_5",
      caption:"Last two counts · "+(8-i)+" and "+i,
      guide:"An ordered scale has outcomes 1 to 5. Only the final expected count is below five. Move observations between groups 4 and 5 before combining them. "+barKey,
      hint:"Both totals remain 60. Reallocating observations inside one final class cannot change the test on the grouped data.",
      report:"Final groups = "+q.o.length+". "+q.result,...q.plot};
  }
  if(model==="fsBothEnds"){
    const sizes=[[1,1,1,1,1,1],[2,1,1,1,1],[2,1,1,2]][j];
    const names=[["1","2","3","4","5","6"],["1–2","3","4","5","6"],["1–2","3","4","5–6"]][j];
    const q=combine([1,4,10+i,17-i,6,2],[2,4,14,12,5,3],sizes,names);
    return {title:"Group from both ends",formula:"\\nu=k-1\\quad\\text{for a specified model}",
      caption:"Stage "+j+" · "+q.o.length+" classes · total 40",
      guide:"The six original scores run from 1 to 6. Stage 1 joins scores 1 and 2. Stage 2 also joins scores 5 and 6. The two middle counts can change. "+barKey,
      hint:"One valid merge may still leave a problem at the other end. Count the classes only after checking every final expectation.",
      report:"Small expectations = "+q.e.filter(v=>v<5).length+". "+q.result,...q.plot};
  }
  if(model==="fsDegreesLeft"){
    const groups=i+2,d=groups-1-j,value=(k:number)=>k-1-j;
    return {title:"Can the reference row exist?",formula:"\\nu=k-1-q",
      caption:"k = "+groups+" final groups · q = "+j,
      guide:"The horizontal axis is the final number of categories k. The vertical axis shows the degrees of freedom after estimating q model parameters from the data. Read the points at integer k.",
      hint:"The total fixes one count. Estimated parameters use further information. A nonpositive result means the proposed test has no usable reference row.",
      report:"Calculation = "+groups+" − 1 − "+j+" = "+d+". "+(d>0?"Use row "+d+".":"No valid row."),
      chart:{x:[2,4,6,8,10],y:[-2,0,2,4,6,8,10],vertical:"df",horizontal:"k",
        curves:[{lo:2,hi:10,value}],marks:[{x:groups,y:d,project:true}]}};
  }
  const d=i+2,q=combine([30+d,20-d,9,1],[30,20,6,4],j?[1,1,1,1]:[1,1,2],j?["0","1","2","3+"]:["0","1","2+"]);
  return {title:"The cost of grouping",formula:"C_{2+}=\\frac{(O_{2+}-E_{2+})^2}{E_{2+}}",
    caption:"Original counts · "+[30+d,20-d,9,1].join(", "),
    guide:"The ordered counts are 0, 1, 2 and 3 or more. The final expectation of 4 requires a merge with 2. Inspect either set of counts. "+barKey,
    hint:"The opposite discrepancies of +3 and −3 disappear in the combined tail. Do not carry their old contributions into the new calculation.",
    report:j?"Original tail contributions = "+show(q.terms[2]+q.terms[3])+". "+q.result:"Combined contribution = 0. "+q.result,...q.plot};
}
function lab(key:FSChiPoolingModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>chiPoolingTrial(key,v).report};
}
export const fsChiPoolingLabs:Record<FSChiPoolingModel,Activity>={
  fsRareCheck:lab("fsRareCheck","Which count matters?",[["expectation index",0,8,1],["Observe eight in the last group",0,1,1],["View",0,2,1]],[
    "Check the smallest expectation.","Vary the observed counts alone.","Locate the exact boundary of five."
  ]),
  fsMergeTail:lab("fsMergeTail","Collect an upper tail",[["transfer",0,8,1],["Combine groups 4 and 5",0,1,1],["View",0,2,1]],[
    "Check the expected tail.","Move observations within that tail.","Merge both columns and check the totals."
  ]),
  fsBothEnds:lab("fsBothEnds","Repair two thin tails",[["middle transfer",0,8,1],["grouping stage",0,2,1],["View",0,2,1]],[
    "Identify each end with small expectations.","Combine the first two classes.","Combine the last two and recalculate."
  ]),
  fsDegreesLeft:lab("fsDegreesLeft","Count the remaining information",[["group index",0,8,1],["estimated parameters",0,2,1],["View",0,2,1]],[
    "Choose a final group count.","Subtract one for the fixed total.","Check the cost of estimating parameters."
  ]),
  fsAfterPooling:lab("fsAfterPooling","Recalculate after grouping",[["departure index",0,8,1],["Inspect the original four groups",0,1,1],["View",0,2,1]],[
    "Compare the final counts with the model.","Inspect the original deviations inside the merged class.","Check the final row and test at 5%."
  ])
};
export const isFSChiPoolingModel=(key:string):key is FSChiPoolingModel=>Object.hasOwn(fsChiPoolingLabs,key);
