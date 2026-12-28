import type {Activity} from "./public-activities";
import {binomialRow} from "./public-s1-binomial-models-tools";
import {discreteMoments,ratioText as p} from "./public-s1-distribution-tables-tools";

export type S1MixedBinomialModel="s1GroupPairs"|"s1SourceGivenTotal"|"s1HiddenMachine"|"s1QualifyBatches"|"s1ConditionalCount";
const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
export function mixedBinomialTrial(model:S1MixedBinomialModel,[step,k,c,view]:number[]){
  const group=model==="s1GroupPairs",source=model==="s1SourceGivenTotal",hidden=model==="s1HiddenMachine",
    batch=model==="s1QualifyBatches",condition=model==="s1ConditionalCount";
  const pair=group||source,na=source?3:2,pa=pair?k:1,pb=group?c:3,z=pair?step:2;
  const left=binomialRow(na,pa,4),right=binomialRow(2,pb,4);
  const grid=left.weights.map(u=>right.weights.map(v=>u*v));
  const diagonal=grid.map((row,i)=>row[z-i]??0),joint=sum(diagonal),den=left.total*right.total;
  const selected=source?c:0;
  const share=hidden?step:2,obs=hidden?k:0;
  const low=binomialRow(3,1,4),high=binomialRow(3,3,4);
  const once=low.weights.map((u,i)=>share*u+(4-share)*high.weights[i]);
  const fresh=binomialRow(3,share+3*(4-share),16);
  const mix=hidden&&c===1?fresh:{weights:once,total:256};
  const posterior=p(share*low.weights[obs],once[obs]);
  const single=binomialRow(3,1,2).weights;
  const qualifies=(x:number)=>batch&&c===1?x===k:x>=k;
  const q=batch?sum(single.filter((_,i)=>qualifies(i))):4;
  const outer=binomialRow(4,q,8);
  const raw=binomialRow(4,condition?k:2,4);
  const keep=(x:number)=>!condition||(c?x<=step:x>=step);
  const retained=raw.weights.map((v,i)=>keep(i)?v:0);
  const counts=hidden?mix.weights:batch?outer.weights:retained;
  const m=discreteMoments(counts.map((_,i)=>i),counts);
  const event=batch?(c?"Exactly ":"At least ")+k+" of 3":condition?"X "+(c?"≤ ":"≥ ")+step:"";
  const title=group?"Combine two pairs":source?"Allocate a known total":hidden?"One choice or a fresh choice?":
    batch?"Count qualifying batches":"Condition a count table";
  const caption=pair?"Total successes · "+z:hidden?"Chance of A · "+p(share,4):batch?"Qualifying batches · "+step:event;
  const report=pair?"Total probability "+p(joint,den)+"."+(source?" Given total, P(A = "+c+") = "+p(diagonal[c],joint)+".":""):
    hidden?"P(X = "+obs+") = "+p(mix.weights[obs],mix.total)+". "+(c?"New choice each trial.":"Given count, P(A) = "+posterior+".")+" Variance "+m.variance+".":
    batch?"Qualify "+p(q,8)+". P(Y = "+step+") = "+p(outer.weights[step],outer.total)+". Mean "+m.mean+".":
    "Retained "+p(m.total,raw.total)+". Mean "+m.mean+". Variance "+m.variance+".";
  const formula=source?"P(A="+selected+"\\mid T="+z+")=\\frac{"+diagonal[selected]+"}{"+joint+"}":
    group?"P(T="+z+")=\\frac{"+diagonal.join("+")+"}{"+den+"}":
    hidden?"P(X="+obs+")=\\frac{"+mix.weights[obs]+"}{"+mix.total+"}":
    batch?"Y\\sim\\mathrm B\\left(4,\\frac{"+q+"}{8}\\right)":
    "E(X\\mid H)=\\frac{"+m.first+"}{"+m.total+"}";
  const hint=group?"Read a row as a count for group A and a column as a count for B. Independent groups let us multiply their probabilities. Add cells with the required sum.":
    source?"A is the count in the first group and T the combined total. Divide the selected row weight by the weight of the whole observed diagonal. Some allocations are impossible.":
    hidden?"Machine A succeeds with chance one quarter, B with three quarters. A single shared choice means mixing two complete distributions. With independent choices every time, use a binomial count with the averaged chance.":
    batch?"A complete three-item batch gives a single yes or no. Use its qualifying probability on each of four independent batches. Y counts qualifying batches.":
    "H is the retained event. Divide by its total weight before taking moments. Keep the original count labels, even if the first surviving value is positive.";
  return {group,source,hidden,batch,condition,pair,step,k,c,view,na,pa,pb,z,grid,diagonal,joint,den,selected,share,obs,low,high,once,fresh,mix,
    posterior,single,qualifies,q,outer,raw,retained,keep,counts,m,event,title,caption,report,formula,hint};
}
function lab(title:string,model:S1MixedBinomialModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>mixedBinomialTrial(model,v).report};
}
export const s1MixedBinomialLabs:Record<S1MixedBinomialModel,Activity>={
  s1GroupPairs:lab("Combine two groups","s1GroupPairs",[["Total",0,4,1],["A quarters",1,3,1],["B quarters",1,3,1]],[
    "Choose distinct success chances for the two groups.","Move the total and add the highlighted cells.","Try equal chances and compare with a single four-trial count."
  ]),
  s1SourceGivenTotal:lab("Identify the source of successes","s1SourceGivenTotal",[["Total",0,5,1],["A quarters",1,3,1],["A count",0,3,1]],[
    "Condition on a total across three A trials and two B trials.","Select an A count and read its conditional probability.","Find a feasible total that rules out your selected count."
  ]),
  s1HiddenMachine:lab("Mix or redraw the machine","s1HiddenMachine",[["A quarters",1,3,1],["Observed",0,3,1],["Redraw",0,1,1]],[
    "Choose A once for the whole run or use B instead.","Use the observed count to update the chance of A.","Redraw independently per item and compare the spread."
  ]),
  s1QualifyBatches:lab("Turn a batch into one trial","s1QualifyBatches",[["Batches",0,4,1],["Required",1,3,1],["Exact",0,1,1]],[
    "Choose a rule for three fair items.","Calculate the chance one batch qualifies.","Find the distribution of qualifying batches among four."
  ]),
  s1ConditionalCount:lab("Rebuild the retained moments","s1ConditionalCount",[["Boundary",0,4,1],["Success quarters",1,3,1],["Lower tail",0,1,1]],[
    "Select a tail of a four-trial count.","Recalculate probabilities using only retained weight.","Move to a single surviving value and check variance."
  ])
};
export const isS1MixedBinomialModel=(key:string):key is S1MixedBinomialModel=>Object.hasOwn(s1MixedBinomialLabs,key);
