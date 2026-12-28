import type {Activity} from "./public-activities";
import {rankSummary} from "./public-s1-stem-reading-tools";

export type S1CentresModel="s1BalancePoint"|"s1MiddlePair"|"s1CountModes"|"s1ModalDensity"|"s1ExtremeCentre";
const lists=[
  [2,3,5,8,12,8,4,9],
  [8,5,11,2,4,7,13,5],
  [4,9,5,8,9,9,12,3]
];
const sets=[[2,2,3,4,5,6],[1,2,3,4,5,6],[1,1,4,4,7,7]];
export const centreLabel=(x:number)=>String(+x.toFixed(3)).replace("-","−");
export function centreStats(values:number[]){
  const total=values.reduce((s,x)=>s+x,0);
  const {data,n,centre}=rankSummary(values);
  const counts=[...new Set(data)].map(value=>({value,count:data.filter(v=>v===value).length}));
  const peak=Math.max(...counts.map(r=>r.count));
  const modes=counts.filter(row=>peak>1&&row.count===peak).map(row=>row.value);
  return {data,n,total,mean:total/n,centre,counts,peak,modes};
}
export function centreTrial(model:S1CentresModel,[step,k,c,view]:number[]){
  const balance=model==="s1BalancePoint",order=model==="s1MiddlePair",mode=model==="s1CountModes",
    density=model==="s1ModalDensity",extreme=model==="s1ExtremeCentre";
  const list=lists[k-1],f=centreLabel;
  const raw=mode?sets[k-1].concat(Array<number>(c).fill(step)):
    order||extreme?[...list.slice(0,c-1),step]:list.slice(0,5).map(x=>x+c);
  const a=centreStats(raw),m=a.centre;
  const below=a.data.reduce((s,v)=>s+Math.max(step-v,0),0);
  const above=a.data.reduce((s,v)=>s+Math.max(v-step,0),0);
  const counts=Array.from({length:8},(_,i)=>raw.filter(v=>v===i+1).length);
  const width=density?step:6,edges=[0,4,4+width,20];
  const bars=[12,4*k+(density?c:8),12].map((freq,i)=>{
    const start=edges[i],end=edges[i+1];
    return {start,end,freq,d:freq/(end-start),name:["A","B","C"][i]};
  });
  const high=Math.max(...bars.map(b=>b.d));
  const winners=bars.filter(b=>b.d===high).map(b=>b.name);
  const modes=a.modes.length?a.modes.join(", "):"none";
  const positions=m.i===m.j?"Rank "+(m.i+1):"Ranks "+(m.i+1)+" and "+(m.j+1);
  const title=balance?"Balance the distances":order?"Insert and reorder":mode?"Count every occurrence":
    density?"Measure concentration":"Change one reading";
  const caption=balance?"Trial centre · "+step:mode?"Value to repeat · "+step:density?"Width of B · "+step:"New value · "+step;
  const report=balance?"Below "+below+". Above "+above+". "+(below===above?"Balanced.":"Mean = "+f(a.mean)+"."):
    order?positions+". Median = "+m.value+".":mode?"Peak frequency "+a.peak+". Modes · "+modes+".":
    density?"Densities "+bars.map(b=>f(b.d)).join(", ")+". "+(winners.length===1?"Modal class "+winners[0]:"Tied · "+winners.join(", "))+".":
    "Total "+a.total+". Mean ≈ "+f(a.mean)+". Median = "+m.value+".";
  const formula=balance?"\\sum(x-"+step+")="+above+"-"+below+"="+(above-below):
    order?m.i===m.j?"x_{"+(m.i+1)+"}="+m.value:"\\frac{"+a.data[m.i]+"+"+a.data[m.j]+"}{2}="+m.value:
    mode?"f_{\\max}="+a.peak:density?"d_B=\\frac{"+bars[1].freq+"}{"+width+"}\\approx "+f(bars[1].d):
    "\\bar x=\\frac{"+a.total+"}{"+a.n+"}\\approx "+f(a.mean);
  const hint=balance?"Move the trial centre until the total distances below and above match.":
    order?"Insert the final value before locating the central rank or ranks.":
    mode?"Keep every tied value at the largest frequency. Here a list of single occurrences has no mode.":
    density?"The greatest density identifies a modal class. Check for ties and compare the areas as well.":
    "Each extra unit changes the mean by one divided by the count. Check when the middle observations stay fixed.";
  return {balance,order,mode,density,extreme,step,k,c,view,raw,a,m,below,above,counts,bars,high,winners,modes,positions,title,caption,report,formula,hint};
}
function lab(title:string,model:S1CentresModel,field:Activity["fields"][number],extra:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[field,["Sample",1,3,1],extra,["View",0,2,1]],guide,result:v=>centreTrial(model,v).report};
}
export const s1CentresLabs:Record<S1CentresModel,Activity>={
  s1BalancePoint:lab("Balance about a mean","s1BalancePoint",["Trial",0,16,1],["Shift group",0,4,1],[
    "Add distances on each side of the marker.","Move to the point where the sums match.","Shift every value equally and rebalance."
  ]),
  s1MiddlePair:lab("Track the middle ranks","s1MiddlePair",["Final value",0,16,1],["Sample size",5,8,1],[
    "Insert a reading into a list.","Follow the central positions as it moves.","Switch between odd and even sample sizes."
  ]),
  s1CountModes:lab("Make and break ties","s1CountModes",["Value",1,8,1],["Copies added",1,3,1],[
    "Count occurrences of each value.","Add copies until two peaks agree.","Try a sample with only single occurrences."
  ]),
  s1ModalDensity:lab("Most frequent or most concentrated?","s1ModalDensity",["Middle width",2,10,1],["Extra readings",4,12,1],[
    "Compare frequencies with the bar heights.","Change the middle width, keeping frequencies fixed.","Find where two densities agree."
  ]),
  s1ExtremeCentre:lab("Test a typical value","s1ExtremeCentre",["New reading",0,48,1],["Sample size",5,8,1],[
    "Move the last value beyond the others.","Compare the median and mean.","Bring it back into the middle and identify which ranks change."
  ])
};
export const isS1CentresModel=(key:string):key is S1CentresModel=>Object.hasOwn(s1CentresLabs,key);
