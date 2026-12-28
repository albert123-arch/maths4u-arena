import type {Activity} from "./public-activities";
import {discreteMoments,ratioText as p} from "./public-s1-distribution-tables-tools";

export type S1FiniteExperimentsModel="s1SumMass"|"s1GapMass"|"s1ExtremeMass"|"s1LabelProduct"|"s1UnequalCount";
const range=(n:number)=>Array.from({length:n},(_,i)=>i+1);
const packs=[[0,1,1,2],[1,1,2,3],[0,0,1,3],[1,2,2,3]];
export function finiteExperimentsTrial(model:S1FiniteExperimentsModel,[step,k,c,view]:number[]){
  const sums=model==="s1SumMass",gap=model==="s1GapMass",extreme=model==="s1ExtremeMass",
    labels=model==="s1LabelProduct",trials=model==="s1UnequalCount";
  const a=labels?packs[k]:range(trials?2:k),b=labels?packs[c]:range(sums?c:a.length);
  const output=(x:number,y:number)=>gap?c?x-y:Math.abs(x-y):extreme?c?Math.max(x,y):Math.min(x,y):labels?x*y:x+y;
  const grid=a.map(x=>b.map(y=>output(x,y)));
  const rates=trials?[step,k,c]:[2,2,2];
  const paths=["FFF","SFF","FSF","FFS","SSF","SFS","FSS","SSS"].map(word=>({
    word,score:word.split("S").length-1,
    weight:[...word].reduce((s,v,i)=>s*(v==="S"?rates[i]:5-rates[i]),1)
  }));
  const scores=trials?[0,1,2,3]:[...new Set(grid.flat())].sort((x,y)=>x-y);
  const counts=scores.map(x=>trials?paths.reduce((s,v)=>s+(v.score===x?v.weight:0),0):grid.flat().filter(y=>x===y).length);
  const m=discreteMoments(scores,counts),selected=counts[scores.indexOf(step)]??0;
  const prob=p(selected,m.total),peak=Math.max(...counts),modes=scores.filter((_,i)=>counts[i]===peak);
  const label=sums?"Sum":gap?c?"First minus second":"Absolute difference":extreme?c?"Maximum":"Minimum":labels?"Product":"Success count";
  const title=sums?"Collect equal totals":gap?"Fold the difference table":extreme?"Compare the extremes":
    labels?"Keep every labelled sector":"Collect paths by success count";
  const caption=trials?"First success chance · "+p(step,5):label+" · "+step;
  const report=(trials?"Exactly one "+p(counts[1],125):"P(X = "+step+") "+prob)+". Mean "+m.mean+". Variance "+m.variance+".";
  const formula=trials?"P(X=1)=\\frac{"+paths.slice(1,4).map(x=>x.weight).join("+")+"}{125}":
    "P(X="+step+")=\\frac{"+selected+"}{"+a.length+"\\times"+b.length+"}";
  const hint=sums?"A diagonal groups pairs with the same sum. Rectangular grids can have several most likely sums.":
    gap?"In the absolute difference table, opposite signed differences combine. A zero difference stays on the diagonal and is counted once.":
    extreme?"To count a maximum at most x, count the square where both values are at most x. For a minimum at least x keep the opposite square.":
    labels?"Each row and column denotes a physical sector. Equal printed labels still occupy separate sectors. Combine identical products after weighting the outcomes.":
    "S means success, F means failure. Multiply the three branch probabilities for each ordered result. Add products with the same number of successes before computing moments.";
  return {sums,gap,extreme,labels,trials,step,k,c,view,a,b,grid,rates,paths,scores,counts,m,selected,prob,peak,modes,label,title,caption,report,formula,hint};
}
function lab(title:string,model:S1FiniteExperimentsModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>finiteExperimentsTrial(model,v).report};
}
export const s1FiniteExperimentsLabs:Record<S1FiniteExperimentsModel,Activity>={
  s1SumMass:lab("Trace equal sums","s1SumMass",[["Total",2,10,1],["First sides",2,5,1],["Second sides",2,5,1]],[
    "Compare a corner with a central diagonal.","Give the two spinners different numbers of sectors.","Locate every sum with maximum probability."
  ]),
  s1GapMass:lab("Compare signed and absolute gaps","s1GapMass",[["Difference",-4,4,1],["Sides",2,5,1],["Signed",0,1,1]],[
    "Choose a positive gap.","Switch from absolute to signed differences and inspect the matching cells.","Test zero and a negative value."
  ]),
  s1ExtremeMass:lab("Read a minimum or maximum","s1ExtremeMass",[["Value",1,6,1],["Sides",2,6,1],["Maximum",0,1,1]],[
    "Start at one end and compare the extreme counts.","Switch between minimum and maximum.","Check why the distributions reflect each other."
  ]),
  s1LabelProduct:lab("Multiply repeated labels","s1LabelProduct",[["Product",0,9,1],["First pack",0,3,1],["Second pack",0,3,1]],[
    "Find a product arising from several ordered pairs.","Give one spinner two zero sectors.","Count cells with at least one zero without duplicating any."
  ]),
  s1UnequalCount:lab("Distribute three independent results","s1UnequalCount",[["First fifths",1,4,1],["Second fifths",1,4,1],["Third fifths",1,4,1]],[
    "Start with equal rates and compare the three single-success paths.","Change one rate and regroup the weights.","Read the distribution and test the sum of its probabilities."
  ])
};
export const isS1FiniteExperimentsModel=(key:string):key is S1FiniteExperimentsModel=>Object.hasOwn(s1FiniteExperimentsLabs,key);
