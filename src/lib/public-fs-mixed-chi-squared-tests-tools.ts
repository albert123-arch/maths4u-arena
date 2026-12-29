import type {Activity} from "./public-activities";
import {type GraphTrial} from "./public-fs-graph";
import {cellGuide,independence} from "./public-fs-contingency";
import {barKey} from "./public-fs-chi";
import {combine} from "./public-fs-classes";
import {expectedCounts,waitingCells} from "./public-fs-discrete";
import {boundedPhi} from "./public-fs-normal-goodness-of-fit-tools";
export type FSChiMixedModel="fsSelectQuestion"|"fsRepairWait"|"fsFitAudit"|"fsDispatchAudit"|"fsAreaDecision";
export function mixedTrial(model:FSChiMixedModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsSelectQuestion"){
    const o=[[10+i,18-i,12],[12,15,13]],labels=["X","Y","Z"];
    const a=j?independence(o,["P","Q"],labels):combine([22+i,33-i,25],[20,40,20],[1,1,1],labels);
    return {title:"Which question is being asked?",formula:j?"E_{ij}=R_iC_j/N":"E_i=Np_i",
      caption:"P · "+o[0].join(", ")+"   Q · "+o[1].join(", "),
      guide:"Eighty independent signals have sources P or Q and channels X, Y or Z. Test the overall ratio 1 to 2 to 1, or test whether channel is independent of source. Both tests use 5%. "+(j?cellGuide:barKey),
      hint:"The specified ratio predicts the combined row. Independence instead uses the observed channel totals in two separate source rows. The hypotheses can lead to different conclusions.",
      report:(j?"Source and channel. ":"Overall fit. ")+a.result,...a.plot};
  }
  if(model==="fsRepairWait"){
    const a=combine([30+i,18-i,7,5,4],expectedCounts(64,waitingCells(64/128,5)),j?[1,1,1,2]:[1,1,1,1,1],j?["1","2","3","4+"]:["1","2","3","4","5+"],1);
    return {title:"A separate trial counter",formula:"\\hat p=64/128",
      caption:"Waits of one trial · "+(30+i),
      guide:"For 64 independent runs ending at the first success, a separate log records 128 trials. Vary the observed runs ending in one or two trials. Later waits inside the final group adjust to keep the logged total. "+barKey,
      hint:"Use the total before grouping to estimate p. Two expected counts are four. Combine the final classes to obtain four groups, then allow for one estimate.",
      report:"Fitted p = 0.5. "+a.result,...a.plot};
  }
  if(model==="fsFitAudit"){
    const tail=81*boundedPhi(-1),mid=40.5-tail;
    const a=combine([14+i,26-i,27-i,14+i],[tail,mid,mid,tail],[1,1,1,1],["<10","10–12","12–14","14+"],j?0:2);
    return {title:"A normal model audit",formula:"\\bar x=12,\\quad s^2=320/80",
      caption:"81 readings · each end count = "+(14+i),
      guide:"These samples have mean 12 and sum of squared deviations 320. The exact boundaries are 10, 12 and 14. Compare fitting the normal family with testing a mean of 12 and variance of 4 stated beforehand. "+barKey,
      hint:"Each proposed row uses the same two parameter values but their source changes the reference row. Compare at 5% using unrounded probabilities.",
      report:(j?"Fully specified. ":"Both estimated. ")+a.result,...a.plot};
  }
  if(model==="fsDispatchAudit"){
    const o=[[20+i,17-i,3],[20-i,14+i,6],[20,17,3]];
    const a=independence(j?o.map(([v,w,x])=>[v,w+x]):o,["A","B","C"],j?["On","Late"]:["On","Short","Long"]);
    return {title:"Lateness at three hubs",formula:"E_{ij}=R_iC_j/N",
      caption:"On time · "+o.map(v=>v[0]).join(", "),
      guide:"Each of 120 independent shipments leaves one hub. The results are on time, short delay or long delay. The planned contrast is on time against any delay. Test at 5%. "+cellGuide,
      hint:"Each long delay expectation is four. Combining both delay categories across every hub leaves three rows and two columns. The result cannot identify the kind of delay.",
      report:"Test groups = "+a.columns.length+". "+a.result,...a.plot};
  }
  const k=j+1;
  const a=combine([5+i,15,60-i].map(v=>k*v),[5,15,60].map(v=>k*v),[1,1,1],["I","II","III"]);
  return {title:"A final distribution check",formula:"f(x)=2x\\quad(0\\le x\\le1)",
    caption:"N = "+80*k+" · first count = "+(5+i)*k,
    guide:"The exact boundaries are 0, one quarter, one half and 1. Use consecutive bands I, II and III. Compare independent samples of different sizes with the same proportions. "+barKey,
    hint:"Integrate to obtain the cumulative function x squared. The smallest expected count in the smaller sample is exactly five. Use all three groups in this specified test at 5%.",
    report:"First expectation = "+a.e[0]+". "+a.result,...a.plot};
}
function lab(key:FSChiMixedModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>mixedTrial(key,v).report};
}
export const fsChiMixedLabs:Record<FSChiMixedModel,Activity>={
  fsSelectQuestion:lab("fsSelectQuestion","One dataset, two hypotheses",[["channel shift",0,8,1],["Test independence by source",0,1,1],["View",0,2,1]],[
    "Read the observations by source.","Check the proposed overall probabilities.","Switch to the source comparison."
  ]),
  fsRepairWait:lab("fsRepairWait","Reconstruct the waiting law",[["trial shift",0,8,1],["Join four and later",0,1,1],["View",0,2,1]],[
    "Read the independent trial counter.","Fit the first-success probability.","Check the last two classes and regroup."
  ]),
  fsFitAudit:lab("fsFitAudit","Read the parameter instructions",[["edge shift",0,8,1],["Specify both parameters in advance",0,1,1],["View",0,2,1]],[
    "Check the original summaries.","Construct all normal probabilities.","Use the requested test and correct row."
  ]),
  fsDispatchAudit:lab("fsDispatchAudit","Check the sorting table",[["route shift",0,8,1],["Combine both delay groups",0,1,1],["View",0,2,1]],[
    "Read the table of dispatch outcomes.","Combine delays at every hub.","Check whether the hub is associated with lateness."
  ]),
  fsAreaDecision:lab("fsAreaDecision","Finish with unequal intervals",[["frequency shift",0,8,1],["Use a double-sized sample",0,1,1],["View",0,2,1]],[
    "Verify the proposed density.","Build expected counts from the areas.","Locate the rejection threshold."
  ])
};
export const isFSChiMixedModel=(key:string):key is FSChiMixedModel=>Object.hasOwn(fsChiMixedLabs,key);
