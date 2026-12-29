import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {positiveCount,observationPlot} from "./public-fs-ranks";
import {signGuide,signTail,signPlot} from "./public-fs-sign-law";
import {boundedPhi} from "./public-fs-normal-goodness-of-fit-tools";
import {normalDensity} from "./public-fs-inference";
export type FSNonparamPairedSignModel="fsPairSignCount"|"fsPairExact"|"fsUpperHalfStep"|"fsLowerHalfStep"|"fsPairedTwoSides";
const decision=(p:number)=>p<=.05?"Reject H₀ at 5%.":"Do not reject H₀ at 5%.";
function normalArea(z:number,lower=false,both=false){
  const tail=boundedPhi(lower?z:-z),p=both?2*tail:tail;
  const c={lo:-4,hi:4,value:(v:number)=>normalDensity(v)};
  const chart:GraphTrial["chart"]={x:[-4,-2,0,2,4],y:[0,.1,.2,.3,.4],vertical:"density",horizontal:"z",curves:[c],
    shades:both?[{...c,hi:-z},{...c,lo:z}]:lower?[{...c,hi:z}]:[{...c,lo:z}],
    marks:(both?[-z,z]:[z]).map(x=>({x,y:c.value(x),project:true}))};
  return {chart,detail:"z = "+show(z)+". Approximate p = "+show(p,5)+". "+decision(p)};
}
export function pairedSignTrial(model:FSNonparamPairedSignModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsPairSignCount"){
    const x=[30,18,20,25,17,22,27,21],change=[3,7,-1,4,2,5,6,i-3.5],d=change.map(v=>j?-v:v);
    return {title:"Eight linked pairs",formula:j?"D=X-Y":"D=Y-X",
      caption:(j?"Before − after":"After − before")+" · last D = "+d[7],
      guide:"X is the before score and Y the after score for the same person. Different people are independent. Each bar represents one paired difference. Check values shows the original readings.",
      hint:"One pair provides one sign. Reversing every subtraction reverses the alternative needed to describe the same improvement.",
      report:"Positive signs = "+positiveCount(d)+". Negative signs = "+(8-positiveCount(d))+".",
      chart:observationPlot(d,"D"),table:{caption:"Matched scores",head:["Pair","X","Y","D"],
        rows:d.map((v,k)=>[String(k+1),String(x[k]),String(x[k]+change[k]),String(v)])}};
  }
  if(model==="fsPairExact"){
    const s=i+2,a=signTail(10,s,j?"two":"upper");
    return {title:"Ten independent pairs",formula:j?"H_1:m_D\\ne0":"H_1:m_D>0",
      caption:"After − before · s = "+s,
      guide:"Ten people try both designs. Use the positive count for the paired differences. Compare a planned increase with a question about any change. "+signGuide,
      hint:"With ten independent continuous differences and a null median of zero, each sign pattern has probability one over 1024.",
      report:"Exact p = "+a.count+" / "+a.total+". "+decision(a.p),...signPlot(a.w,a.chosen)};
  }
  if(model==="fsUpperHalfStep"){
    const s=35+i,b=s-(j?0:.5),a=normalArea((b-32)/4);
    return {title:"At least the observed count",formula:"Y\\sim\\mathrm{N}(32,4^2)",
      caption:"64 pairs · S ≥ "+s+" · cut "+b,
      guide:"A higher score is the planned alternative. The graph is in standard units. Switch off the correction briefly to see the effect of cutting through the observed count.",
      hint:"The integer s covers a unit interval starting at s minus one half. Include the entire interval when approximating an inclusive upper tail.",
      report:(j?"Uncorrected comparison. ":"Corrected. ")+a.detail,chart:a.chart};
  }
  if(model==="fsLowerHalfStep"){
    const s=35+i,b=s+.5,z=(b-50)/5,a=normalArea(j?-z:z,!j);
    return {title:"At most the observed count",formula:"Y\\sim\\mathrm{N}(50,5^2)",
      caption:j?"S ≥ "+(100-s)+" · cut "+(100-b):"S ≤ "+s+" · cut "+b,
      guide:"For 100 pairs define D as new time minus old time. A reduction favours fewer positives. Reverse the definition and the alternative together to test the same claim.",
      hint:"For a lower tail use s plus one half. On reversing the differences there are 100 minus s positives. The new upper boundary is the mirror of the old lower boundary.",
      report:(j?"Reversed. ":"Original. ")+a.detail,chart:a.chart};
  }
  const s=56+i,b=s-.5,a=normalArea((b-50)/5,false,!!j);
  return {title:"A change in either direction",formula:"Z=(Y-50)/5",
    caption:j?"Cuts "+(100-b)+" and "+b:"Upper cut "+b,
    guide:"There are 100 independent pairs and "+s+" positive differences. Compare a question about an increase with a separate question about a change in either direction.",
    hint:"For two tails, reflect the corrected upper boundary about 50. Add the two equal normal areas. The question determines the alternative before the observations are seen.",
    report:(j?"Two-sided. ":"Upper. ")+a.detail,chart:a.chart};
}
function lab(key:FSNonparamPairedSignModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>pairedSignTrial(key,v).report};
}
export const fsNonparamPairedSignLabs:Record<FSNonparamPairedSignModel,Activity>={
  fsPairSignCount:lab("fsPairSignCount","Orient every pair",[["eighth change",0,8,1],["Subtract after from before",0,1,1],["View",0,2,1]],[
    "Keep the same people together.","Count positive differences.","Reverse the subtraction for every pair."
  ]),
  fsPairExact:lab("fsPairExact","Check a small paired sample",[["positive index",0,8,1],["Use a two-sided alternative",0,1,1],["View",0,2,1]],[
    "Count positive pairs.","Read the exact upper tail.","Compare with the symmetric two-sided probability."
  ]),
  fsUpperHalfStep:lab("fsUpperHalfStep","Correct an upper tail",[["observed index",0,8,1],["Compare without the half step",0,1,1],["View",0,2,1]],[
    "Find the left edge of the observed count.","Standardise the corrected cut.","Check the change if the half step is missed."
  ]),
  fsLowerHalfStep:lab("fsLowerHalfStep","Reflect a lower tail",[["observed index",0,8,1],["Reverse the differences and the alternative",0,1,1],["View",0,2,1]],[
    "Find the right edge of the observed count.","Compute the lower probability.","Reverse both the signs and the claim."
  ]),
  fsPairedTwoSides:lab("fsPairedTwoSides","Compare one and two directions",[["observed index",0,8,1],["Use both tails",0,1,1],["View",0,2,1]],[
    "Measure the departure from the centre.","Use the corrected upper probability.","Include the equally extreme lower counts."
  ])
};
export const isFSNonparamPairedSignModel=(key:string):key is FSNonparamPairedSignModel=>Object.hasOwn(fsNonparamPairedSignLabs,key);
