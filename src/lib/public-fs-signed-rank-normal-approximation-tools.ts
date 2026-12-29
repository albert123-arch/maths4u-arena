import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {normalDensity} from "./public-fs-inference";
import {boundedPhi} from "./public-fs-normal-goodness-of-fit-tools";
import {observationPlot} from "./public-fs-ranks";
export type FSNonparamSignedNormalModel="fsRankParts"|"fsRankSpread"|"fsRankUpperEdge"|"fsRankMirror"|"fsRankBothEdges";
export function rankMoments(n:number){
  if(!Number.isInteger(n)||n<1)throw new RangeError("Use a positive integer sample size.");
  const total=n*(n+1)/2,variance=total*(2*n+1)/12;
  return {total,mean:total/2,variance,sd:Math.sqrt(variance)};
}
export function signedNormalTrial(model:FSNonparamSignedNormalModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsRankParts"){
    const n=2+i,a=rankMoments(n),r=Array.from({length:n},(_,k)=>k+1);
    const data=r.map(k=>j?k*k/4:k/2);
    return {title:j?"Independent contributions to variance":"Contributions to the mean",
      formula:j?"\\operatorname{Var}(X_r)=r^2/4":"\\mathrm{E}(X_r)=r/2",
      caption:"n = "+n+" · total rank "+a.total,
      guide:"For a symmetric null distribution, each rank r contributes either zero or r to the positive sum P with equal probability. Call this contribution X with subscript r. The bars show its expected value or variance.",
      hint:"Independent signs let us add the variances. These small samples illustrate exact moments. Use an exact test for a small sample unless an approximation is requested.",
      report:"Mean of P = "+a.mean+". Variance of P = "+a.variance+".",
      chart:observationPlot(data,j?"Var":"E",data.map(()=>false),"r"),
      table:{caption:"Contribution of each rank to the positive sum",head:["Rank","Mean","Variance"],
        rows:r.map(k=>[String(k),String(k/2),String(k*k/4)])}};
  }
  if(model==="fsRankSpread"){
    const n=21+i,a=rankMoments(n),width=(1+j)*a.sd;
    const c={lo:0,hi:360,value:(x:number)=>normalDensity((x-a.mean)/a.sd)/a.sd};
    const lo=a.mean-width,hi=a.mean+width;
    return {title:"Approximation for one rank sum",formula:"Y\\sim\\mathrm{N}("+a.mean+","+a.variance+")",
      caption:"n = "+n+" · "+(j?"two standard deviations":"one standard deviation"),
      guide:"Y approximates P, the sum of positive ranks. Read the horizontal axis in rank units. The second parameter of the normal distribution is the variance.",
      hint:"Take a square root before measuring the width. Q has the same null distribution as P. Their minimum T has a different distribution.",
      report:"Mean = "+a.mean+". Standard deviation = "+show(a.sd)+". Shaded from "+show(lo)+" to "+show(hi)+".",
      chart:{x:[0,90,180,270,360],y:[0,.004,.008,.012,.016],vertical:"density",horizontal:"Y",
        curves:[c],shades:[{...c,lo,hi}],marks:[lo,a.mean,hi].map(x=>({x,y:c.value(x),project:true}))}};
  }
  const upper=model==="fsRankUpperEdge",mirror=model==="fsRankMirror",two=!upper&&!mirror&&!!j;
  const a=rankMoments(24),P=upper?184+6*i:mirror?68+6*i:199+5*i;
  const lower=mirror&&!j,stat=mirror&&j?a.total-P:P;
  const cut=stat+(upper&&j?0:lower ? .5 : -.5),z=(cut-a.mean)/a.sd;
  const p=(two?2:1)*boundedPhi(lower?z:-z);
  const c={lo:-4,hi:4,value:(v:number)=>normalDensity(v)};
  const chart:GraphTrial["chart"]={x:[-4,-2,0,2,4],y:[0,.1,.2,.3,.4],vertical:"density",horizontal:"z",curves:[c],
    shades:two?[{...c,hi:-z},{...c,lo:z}]:lower?[{...c,hi:z}]:[{...c,lo:z}],
    marks:(two?[-z,z]:[z]).map(x=>({x,y:c.value(x),project:true}))};
  const table={caption:"From the observed sum to standard units",head:["Tail","Sum","Cut","z"],
    rows:two?[["Lower",String(a.total-P),String(a.total-cut),show(-z)],["Upper",String(P),String(cut),show(z)]]:
      [[lower?"Lower":"Upper",String(stat),String(cut),show(z)]]};
  const report="z = "+show(z)+". Approximate p = "+show(p,5)+". "+(p<=.05?"Reject at 5%.":"Do not reject at 5%.");
  const formula="Y\\sim\\mathrm{N}(150,35^2)";
  if(upper)return {chart,table,formula,title:"Evidence for a higher median",
    caption:"P ≥ "+P+" · cut "+cut,
    guide:"There are 24 independent observations. A higher median favours a large positive rank sum P. The graph shows the upper tail after standardising the boundary.",
    hint:"An inclusive upper tail begins half a unit below P. Compare using this boundary with using the observed integer directly. Decide using the unrounded probability.",
    report:(j?"Uncorrected comparison. ":"Corrected. ")+report};
  if(mirror)return {chart,table,formula,title:"Two descriptions of a paired saving",
    caption:(j?"Q ≥ ":"P ≤ ")+stat+" · cut "+cut,
    guide:"For 24 independent pairs let D be new time minus old time. A reduction favours small P. Q sums the ranks of the negative changes, so P and Q always add to 300.",
    hint:"Include the lower boundary observation by adding half a unit. Subtract the corrected cut from 300 to see the equivalent upper boundary for Q.",
    report:(j?"Using Q. ":"Using P. ")+report};
  return {chart,table,formula,title:"A change in either direction",
    caption:two?"Cuts "+(a.total-cut)+" and "+cut:"Upper cut "+cut,
    guide:"For 24 observations the positive sum is "+P+". Compare a predicted increase with a separate question about change in either direction. The model approximates one rank sum under the null.",
    hint:"Reflect the corrected boundary about 150. Each tail has the same area. Select the alternative in advance.",
    report:(two?"Two-sided. ":"One-sided. ")+report};
}
function lab(key:FSNonparamSignedNormalModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>signedNormalTrial(key,v).report};
}
export const fsNonparamSignedNormalLabs:Record<FSNonparamSignedNormalModel,Activity>={
  fsRankParts:lab("fsRankParts","Build the null moments rank by rank",[["sample size index",0,8,1],["Show variance contributions",0,1,1],["View",0,2,1]],[
    "Give each rank a fair chance of joining P.","Add the bar heights.","Compare the contributions to variance."
  ]),
  fsRankSpread:lab("fsRankSpread","Find the centre and spread",[["sample size index",0,8,1],["Shade two standard deviations each way",0,1,1],["View",0,2,1]],[
    "Change the number of ranks.","Locate the centre of one sum.","Compare one and two standard deviations."
  ]),
  fsRankUpperEdge:lab("fsRankUpperEdge","Include the whole upper cell",[["positive rank index",0,8,1],["Compare without the half step",0,1,1],["View",0,2,1]],[
    "Find P on the rank scale.","Move the lower edge of its cell.","Compare the two upper probabilities."
  ]),
  fsRankMirror:lab("fsRankMirror","Exchange the rank sums",[["small rank index",0,8,1],["Express the same event using Q",0,1,1],["View",0,2,1]],[
    "Define a reduction with paired changes.","Locate the lower tail of P.","Reflect it into an upper tail of Q."
  ]),
  fsRankBothEdges:lab("fsRankBothEdges","Mirror the corrected threshold",[["large rank index",0,8,1],["Use both tails",0,1,1],["View",0,2,1]],[
    "Correct the large sum downwards.","Reflect about the null mean.","Compare the areas for one and two tails."
  ])
};
export const isFSNonparamSignedNormalModel=(key:string):key is FSNonparamSignedNormalModel=>Object.hasOwn(fsNonparamSignedNormalLabs,key);
