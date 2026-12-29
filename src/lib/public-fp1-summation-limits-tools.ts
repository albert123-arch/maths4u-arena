import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1SeriesLimitsModel="fp1SeriesInclusive"|"fp1SeriesPrefix"|"fp1SeriesMiddle"|"fp1SeriesHence"|"fp1SeriesReindex";
export function limitTrial(model:FP1SeriesLimitsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1SeriesHence"){
    const F=(n:number)=>n*(n+1)*(n+2)/3;
    const terms=listFrom(i+1,i+3).map(r=>r*(r+1));
    const trial=F(i+3)-F(i+j),direct=terms.reduce((a,b)=>a+b,0);
    return {title:"Which prefix should go?",formula:"F(m)=\\sum_{r=1}^m r(r+1)=\\frac{m(m+1)(m+2)}{3}",
      caption:"From "+(i+1)+" to "+(i+3)+" inclusive",
      guide:"Compare the direct total of the three products with the difference of the two trial prefixes. The second argument in the subtraction determines what is removed.",
      hint:"The first required term has index one more than n. Subtracting the prefix through that term removes one term too many.",
      bridge:j?"F(n+3)-F(n+1)":"F(n+3)-F(n)",
      report:"Direct = "+direct+". Trial = "+trial+". Lost = "+(direct-trial)+".",
      panel:{kind:"compare",left:["Direct",String(direct),"3 terms"],right:["Trial",String(trial),"cut at "+(i+j)],match:direct===trial,verdict:j?"Missing the first product":"Same three terms"},
      table:valuesTable("Compare the prefixes",["Quantity","Index","Value"],[["Full",String(i+3),String(F(i+3))],["Removed",String(i+j),String(F(i+j))],["First wanted",String(i+1),String(terms[0])]])};
  }
  if(model==="fp1SeriesReindex"){
    const indices=listFrom(1,8),actual=indices.map(k=>(k+3)**2),claim=indices.map(k=>(k+(j?1:3))**2);
    const total=(v:number[])=>v.slice(0,i).reduce((a,b)=>a+b,0);
    return {title:"Move the lower limit to one",formula:"\\sum_{r=3}^{n+2}(r+1)^2,\\quad k=r-2",
      caption:"First "+i+" of 8 positions",
      guide:"The horizontal axis gives the new index k. Circles show the original terms and squares show the trial terms. The marker sets the final position for the two totals.",
      hint:"Solve for the original index first. Since r is two more than k, the base in the square must be three more than k.",
      bridge:j?"\\text{Trial: }\\sum_{k=1}^n(k+1)^2":"\\sum_{k=1}^n(k+3)^2",
      report:"Original total = "+total(actual)+". Trial total = "+total(claim)+". Last base = "+(i+3)+".",
      panel:{kind:"plot",actual,claim,first:1,focus:i},
      table:valuesTable("Match the indices",["k and r","Original","Trial"],indices.slice(0,i).map((k,h)=>[k+" and "+(k+2),String(actual[h]),String(claim[h])]))};
  }
  const count=model==="fp1SeriesInclusive",powers=model==="fp1SeriesPrefix";
  const first=count?-2:1,lo=count||powers?i:i+1-j,hi=count?6+j:powers?8:2*i;
  const indices=listFrom(first,hi),terms=indices.map(r=>count?4:powers?r**(2+j):r),cut=lo-first;
  const full=terms.reduce((a,b)=>a+b,0),removed=terms.slice(0,cut).reduce((a,b)=>a+b,0);
  const base=count?"4":powers?j?"r^3":"r^2":"r";
  return {title:count?"Every index contributes four":powers?"Subtract the earlier terms":"Keep the middle interval",
    formula:"\\sum_{r="+lo+"}^{"+hi+"}"+base,caption:"First kept index = "+lo,
    guide:"Indices appear below the bars. Keep the solid bars to the right of the dividing line. The dashed bars show the earlier terms to remove.",
    hint:count?"With equal limits there is exactly one term. Count the gaps between the limits and add one to include both endpoints.":
      powers?"Take the prefix ending one place before the lower limit. Starting at one gives an empty prefix with total zero.":
      "Changing the lower limit from n plus one to n adds exactly one term. That term has value n.",
    bridge:count?"4(b-a+1)":powers?"F(8)-F(a-1)":j?"T_{2n}-T_{n-1}":"T_{2n}-T_n",
    report:"Kept = "+(hi-lo+1)+". Full = "+full+". Removed = "+removed+". Sum = "+(full-removed)+".",
    panel:{kind:"range",values:terms,first,cut},
    table:valuesTable("Inspect the cutoff",["Index","Term","Action"],indices.map((r,h)=>[String(r),String(terms[h]),h<cut?"Remove":"Keep"]))};
}
function lab(key:FP1SeriesLimitsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>limitTrial(key,v).report};
}
export const fp1SeriesLimitsLabs:Record<FP1SeriesLimitsModel,Activity>={
  fp1SeriesInclusive:lab("fp1SeriesInclusive","Count both endpoints",[["lower limit",-2,6,1],["Extend the upper limit to seven",0,1,1],["View",0,2,1]],[
    "Set both limits to six.","Move the lower limit left across zero.","Match the sum to the number of bars kept."
  ]),
  fp1SeriesPrefix:lab("fp1SeriesPrefix","Remove only earlier powers",[["lower limit",1,8,1],["Switch to cubes",0,1,1],["View",0,2,1]],[
    "Inspect the last discarded bar.","Read the full and removed totals.","Check that the first wanted index remains."
  ]),
  fp1SeriesMiddle:lab("fp1SeriesMiddle","Separate two moving limits",[["index",1,6,1],["Include the term at n",0,1,1],["View",0,2,1]],[
    "Follow the endpoint twice n.","Begin just after n.","Include n itself and compare the two sums."
  ]),
  fp1SeriesHence:lab("fp1SeriesHence","Use the result for a shorter interval",[["index",1,8,1],["Subtract one extra term",0,1,1],["View",0,2,1]],[
    "Add three products directly.","Subtract a prefix from the known formula.","Identify the value lost by a wrong cutoff."
  ]),
  fp1SeriesReindex:lab("fp1SeriesReindex","Match two index systems",[["terms",1,8,1],["Keep the old summand by mistake",0,1,1],["View",0,2,1]],[
    "Rewrite the limits starting at one.","Use the same shift inside every summand.","Compare corresponding terms across the two index systems."
  ])
};
export const isFP1SeriesLimitsModel=(key:string):key is FP1SeriesLimitsModel=>Object.hasOwn(fp1SeriesLimitsLabs,key);
