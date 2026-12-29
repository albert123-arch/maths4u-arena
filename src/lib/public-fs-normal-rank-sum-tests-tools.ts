import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {normalDensity} from "./public-fs-inference";
import {boundedPhi} from "./public-fs-normal-goodness-of-fit-tools";
export type FSNonparamRankNormalModel="fsGroupPositions"|"fsGroupLaw"|"fsGroupGain"|"fsGroupSaving"|"fsGroupChange";
export function pooledMoments(m:number,n:number){
  if(!Number.isInteger(m)||!Number.isInteger(n)||m<1||n<m)throw new RangeError("Use positive sizes with the smaller first.");
  const mean=m*(m+n+1)/2,variance=m*n*(m+n+1)/12;
  return {mean,variance,sd:Math.sqrt(variance)};
}
export function rankNormalTrial(model:FSNonparamRankNormalModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsGroupPositions"){
    const ranks=Array.from({length:15},(_,k)=>7+i+k),sum=ranks.reduce((a,b)=>a+b);
    const bars=ranks.map((r,k)=>({lo:k+.68,hi:k+1.32,value:()=>j?36-r:r}));
    return {title:"One group among 35 observations",formula:"R'_A=15(36)-R_A",
      caption:"A occupies "+ranks[0]+" to "+ranks[14]+" · "+(j?"reversed":"ascending"),
      guide:"Fifteen readings from A form a block among twenty readings from B. Each bar tracks one member of A in its original ascending order. Try reversing the rank scale.",
      hint:"Moving the whole block up one position adds fifteen to the ascending sum. Reversing replaces each rank r by 36 minus r.",
      report:"Ascending A = "+sum+". Reversed A = "+(540-sum)+". Ascending B = "+(630-sum)+".",
      chart:{x:[0,4,8,12,16],y:[0,10,20,30,40],horizontal:"i",vertical:"rank",curves:bars,shades:bars},
      table:{caption:"Rank of each selected observation",head:["Item","Rank","Reversed"],
        rows:ranks.map((r,k)=>[String(k+1),String(r),String(36-r)])}};
  }
  if(model==="fsGroupLaw"){
    const m=11+i,n=20+4*j,{mean,sd,variance}=pooledMoments(m,n);
    const c={lo:0,hi:600,value:(x:number)=>normalDensity((x-mean)/sd)/sd};
    return {title:"One sum under identity",formula:"Y\\sim\\mathrm{N}("+mean+","+show(variance,3)+")",
      caption:"m = "+m+" · n = "+n+" · N = "+(m+n),
      guide:"Under identical continuous distributions, the smaller sample occupies a random selection of m of the pooled positions. The normal curve approximates its rank sum. Parameters are displayed to at most three decimal places.",
      hint:"The shaded band extends one standard deviation either side of the mean. The variance involves both group sizes because positions are selected without replacement.",
      report:"Mean = "+mean+". Variance = "+show(variance,3)+". Standard deviation = "+show(sd,4)+".",
      chart:{x:[0,150,300,450,600],y:[0,.005,.01,.015,.02],horizontal:"Y",vertical:"density",curves:[c],
        shades:[{...c,lo:mean-sd,hi:mean+sd}],marks:[{x:mean,y:c.value(mean),project:true}]}};
  }
  const gain=model==="fsGroupGain",saving=model==="fsGroupSaving",two=model==="fsGroupChange";
  const lower=saving&&!j,observed=gain?316+i:saving?(j?340-5*i:200+5*i):325+i;
  const cut=observed+(two&&j?0:lower ? .5 : -.5),z=(cut-270)/30;
  const p=(two?2:1)*boundedPhi(lower?z:-z);
  const c={lo:150,hi:390,value:(x:number)=>normalDensity((x-270)/30)/30};
  const edges=two?[540-cut,cut]:[cut];
  const sums=Array.from({length:9},(_,k)=>316+k);
  const chart:GraphTrial["chart"]={x:[150,210,270,330,390],y:[0,.004,.008,.012,.016],horizontal:"Y",vertical:"density",curves:[c],
    shades:two?[{...c,hi:540-cut},{...c,lo:cut}]:lower?[{...c,hi:cut}]:[{...c,lo:cut}],
    marks:edges.map(x=>({x,y:c.value(x),project:true}))};
  if(gain&&j){
    chart.x=[316,318,320,322,324];chart.y=[.03,.04,.05,.06,.07];
    chart.horizontal="R";chart.vertical="p";
    chart.curves=[{lo:316,hi:324,value:()=>.05,second:true}];chart.shades=[];
    chart.marks=sums.map(x=>({x,y:boundedPhi((270.5-x)/30),open:x!==observed,project:x===observed}));
  }
  const table={caption:"Observed tail boundaries in rank units",head:["Tail","Edge","z"],
    rows:edges.map(x=>[x<270?"Lower":"Upper",String(x),show((x-270)/30)])};
  const formula="Y\\sim\\mathrm{N}(270,30^2)";
  const report="z = "+show(z)+". Approximate p = "+show(p,5)+". "+(p<=.05?"Reject at 5%.":"Do not reject at 5%.");
  if(gain)return {chart,table,formula,title:"A tends to give higher values",
    caption:"A sum "+observed+" · edge "+cut,
    guide:j?"The filled point shows the observed sum and corrected p-value. Open points show the other integer sums. The horizontal line is the 5% level.":"A has 15 observations, B has 20. Use a large ascending sum for A. The filled point marks the corrected edge.",
    hint:"For a whole-number rank sum, compare the corrected edge with the normal critical boundary. The critical sum is the first integer whose lower edge reaches that boundary.",
    report};
  if(saving)return {chart,table,formula,title:"A lasts longer than B",
    caption:(j?"Reversed B ≥ ":"Ascending B ≤ ")+observed+" · edge "+cut,
    guide:"Twenty A lifetimes are compared with fifteen B lifetimes. A is predicted to last longer. Rank the smaller group B and translate the prediction into its direction.",
    hint:"A high value for A tends to put B low in the order. The lower tail for B becomes an equivalent upper tail after reversing B. Each of the fifteen ranks and its reverse add to 36.",
    report:(j?"Reversed. ":"Ascending. ")+report};
  return {chart,table,formula,title:"Compare both tails for A",caption:"A sum "+observed+" · edges "+edges.join(" and "),
    guide:"Samples of sizes 15 and 20 are compared for a shift in either direction. The graph is on the scale of the smaller sample sum. Compare the normal areas with and without the half step.",
    hint:"The observed extreme integers belong in the tails. Start the upper tail half a unit below the large sum and end the lower tail half a unit above its reflection.",
    report:(j?"Uncorrected comparison. ":"Corrected. ")+report};
}
function lab(key:FSNonparamRankNormalModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>rankNormalTrial(key,v).report};
}
export const fsNonparamRankNormalLabs:Record<FSNonparamRankNormalModel,Activity>={
  fsGroupPositions:lab("fsGroupPositions","Find the selected positions",[["block shift",0,8,1],["Reverse the selected ranks",0,1,1],["View",0,2,1]],[
    "Move the group of fifteen through the pooled list.","Add its ordered ranks.","Read the same positions from the opposite end."
  ]),
  fsGroupLaw:lab("fsGroupLaw","Vary the smaller sample size",[["size index",0,8,1],["Increase the other sample from 20 to 24",0,1,1],["View",0,2,1]],[
    "Find the mean pooled position.","Multiply by the selected size.","Compare spreads after adding observations."
  ]),
  fsGroupGain:lab("fsGroupGain","Find the first significant increase",[["observed sum index",0,8,1],["Compare neighbouring p-values",0,1,1],["View",0,2,1]],[
    "Start with a predicted increase in A.","Allow the full observed cell.","Move the sum one step at a time."
  ]),
  fsGroupSaving:lab("fsGroupSaving","Interpret a claim about the larger group",[["B sum index",0,8,1],["Use the reversed sum for B",0,1,1],["View",0,2,1]],[
    "Translate the claim about A into ranks for B.","Shade a lower tail.","Reverse those ranks and compare the upper area."
  ]),
  fsGroupChange:lab("fsGroupChange","Check both extreme allocations",[["upper sum index",0,8,1],["Compare without continuity correction",0,1,1],["View",0,2,1]],[
    "Use a two-sided 5% test.","Reflect the corrected cutoff.","Compare both decisions near the boundary."
  ])
};
export const isFSNonparamRankNormalModel=(key:string):key is FSNonparamRankNormalModel=>Object.hasOwn(fsNonparamRankNormalLabs,key);
