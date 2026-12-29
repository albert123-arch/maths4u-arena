import type {Activity} from "./public-activities";
import type {GraphTrial} from "./public-fs-graph";
import {observationPlot} from "./public-fs-ranks";
import {signedTest} from "./public-fs-wilcoxon";
export type FSNonparamSignedModel="fsAbsoluteOrder"|"fsRankLedger"|"fsRankWeight"|"fsRankDirection"|"fsRankSides";
export function signedTrial(model:FSNonparamSignedModel,values:number[]):GraphTrial{
  const [i,j]=values;
  const first=model==="fsAbsoluteOrder",ledger=model==="fsRankLedger",weight=model==="fsRankWeight";
  const lower=model==="fsRankDirection"&&j,two=model==="fsRankSides"&&j;
  const d=first?[4,-7,2,9,-1,(1.5+i)*(j?-1:1)]:
    ledger?[3,-7,5,1,6,-2,4,8].map(x=>x*(Math.abs(x)===i?-1:1)*(j?-1:1)):
    Array.from({length:weight?9:8},(_,k)=>(k+1)*(k+1===(weight?i+1:i)?-1:1)*(weight&&j?2:1));
  const a=signedTest(d,two?"two":lower?"lower":"higher");
  const table={caption:"Reading X, deviation D and signed rank R",head:["Item","X","D","R"],
    rows:d.map((x,k)=>[String(k+1),String(40+x),String(x),String(a.signed[k])])};
  const chart=observationPlot(a.signed,"R"),totals="P = "+a.P+". Q = "+a.Q+".";
  if(first)return {chart,table,title:"Rank distances from 40",formula:"D=X-40",
    caption:"Last reading = "+(40+d[5]),
    guide:"For six independent readings from a continuous symmetric population, the bars show the signed ranks. Open Check values to match each reading to its deviation and rank.",
    hint:"Sort by distance from 40. The closest observation has rank one on either side. Crossing 40 at the same distance changes the sign only.",
    report:"Final signed rank = "+a.signed[5]+". "+totals};
  if(ledger)return {chart,table,title:"Conservation of rank",formula:"P+Q=\\tfrac12 n(n+1)",
    caption:i?"Switch rank "+i+" before any global reversal":"Keep all original signs before any global reversal",
    guide:"P adds positive ranks. Q adds the magnitudes of negative ranks. Find these two sums for the deviations from 40 and check that each rank appears once.",
    hint:"Moving a rank from one column to the other leaves the total unchanged. Reversing all signs exchanges P and Q.",
    report:totals+" T = "+a.T+". Total = "+(a.P+a.Q)+"."};
  const p="Exact p = "+a.favourable+" / "+a.patterns+".";
  if(weight)return {chart,table,title:"The location of the lone minus sign",formula:"H_1:m>40",
    caption:"One negative deviation at rank "+a.Q,
    guide:"Nine independent observations come from a continuous symmetric distribution. Under a median of 40 all sign patterns on the ranks are equally likely. Count patterns with Q at most the observed sum.",
    hint:"A larger negative rank gives weaker evidence of an increase even though the positive count stays fixed. Scaling all deviations by two preserves their order.",
    report:"Positive signs = "+a.S+". "+totals+" "+p};
  return {chart,table,title:two?"Either direction":lower?"Test a decrease":"Test an increase",
    formula:"H_1:m"+(two?"\\ne":lower?"<":">")+"40",
    caption:i?"Negative rank = "+i:"All eight signs positive",
    guide:"These are independent readings from a continuous symmetric distribution. Test a median of 40 at 5%. For an increase use small Q, for a decrease small P, and for either change the smaller sum T.",
    hint:two?"Both extremes count. Compare T with the two-tailed critical value. The two opposite tails share the same probability.":"Only the direction specified before sampling counts. Include equality in the rejection region.",
    report:totals+" Compare "+a.label+" = "+a.stat+" with "+a.cut+". "+p+(a.reject?" Reject.":" Do not reject.")};
}
function lab(key:FSNonparamSignedModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>signedTrial(key,v).report};
}
export const fsNonparamSignedLabs:Record<FSNonparamSignedModel,Activity>={
  fsAbsoluteOrder:lab("fsAbsoluteOrder","From a reading to a signed rank",[["distance index",0,8,1],["Move the last reading below 40",0,1,1],["View",0,2,1]],[
    "Subtract 40 from each reading.","Order the absolute deviations.","Restore the original signs."
  ]),
  fsRankLedger:lab("fsRankLedger","Audit two rank totals",[["rank to reverse",0,8,1],["Reverse every sign",0,1,1],["View",0,2,1]],[
    "Keep the original rank order.","Reverse the sign at the selected rank, or use zero for no change.","Check the common total."
  ]),
  fsRankWeight:lab("fsRankWeight","One negative sign in nine",[["negative rank index",0,8,1],["Double all the deviations",0,1,1],["View",0,2,1]],[
    "Keep eight positive signs.","Change the rank of the negative deviation.","Compare the evidence for an increase."
  ]),
  fsRankDirection:lab("fsRankDirection","Choose the small sum in advance",[["negative rank",0,8,1],["Test for a decrease",0,1,1],["View",0,2,1]],[
    "Select the alternative.","Use zero for no negative signs.","Compare the correct sum with the cutoff."
  ]),
  fsRankSides:lab("fsRankSides","One tail or both",[["negative rank",0,8,1],["Test for either change",0,1,1],["View",0,2,1]],[
    "Choose an alternative before seeing the data.","Use the matching 5% critical value.","Explain a change in the decision."
  ])
};
export const isFSNonparamSignedModel=(key:string):key is FSNonparamSignedModel=>Object.hasOwn(fsNonparamSignedLabs,key);
