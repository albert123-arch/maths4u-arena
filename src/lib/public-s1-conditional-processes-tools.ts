import type {Activity} from "./public-activities";
import {choose} from "./public-s1-distinct-arrangements-tools";
import {discreteMoments,ratioText as p} from "./public-s1-distribution-tables-tools";

export type S1ConditionalProcessesModel="s1MixTables"|"s1TransferCount"|"s1TruncatedTable"|"s1ObservedScores"|"s1RetryRewards";
const source=[[1,3,1],[3,1,1],[1,1,3],[0,2,3]];
const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
export function conditionalProcessesTrial(model:S1ConditionalProcessesModel,[step,k,c,view]:number[]){
  const mixture=model==="s1MixTables",transfer=model==="s1TransferCount",restrict=model==="s1TruncatedTable",
    observe=model==="s1ObservedScores",retry=model==="s1RetryRewards";
  const unit=[0,1,2],stock=transfer?k:2;
  const sample=(r:number)=>unit.map(x=>choose(r,x)*choose(5-r,2-x));
  const a=transfer?sample(stock+1):source[mixture?k:0],b=transfer?sample(stock):source[mixture?c:1];
  const wa=a.map(n=>step*n),wb=b.map(n=>(5-step)*n),mix=wa.map((n,i)=>n+wb[i]);
  const at=transfer?c:0,posterior=mix[at]?p(wa[at],mix[at]):"not defined";
  const weights=[[1,2,3,4],[2,4,3,1],[3,1,2,4],[1,4,4,1]][restrict?k:0];
  const keep=(i:number)=>[i>=step,i<=step,i!==step][restrict?c:0];
  const restricted=weights.map((v,i)=>keep(i)?v:0);
  const event=restrict?"X "+["≥","≤","≠"][c]+" "+step:"";
  const prior=[2,5,3],rates=observe?[k,step,c]:[2,3,4],tagged=prior.map((v,i)=>v*rates[i]);
  const scores=[[6,2,-2],[4,4,-1],[5,0,-5],[3,1,0]][retry?c:0];
  const paths=retry?[5*step,(5-step)*k,(5-step)*(5-k)]:[5,12,8];
  const values=retry?[...new Set(scores)].sort((x,y)=>x-y):restrict?[0,1,2,3]:unit;
  const counts=retry?values.map(x=>sum(paths.map((w,i)=>scores[i]===x?w:0))):restrict?restricted:observe?tagged:mix;
  const m=discreteMoments(values,counts);
  const title=mixture?"Weight two score tables":transfer?"Transfer and take a pair":restrict?"Rebuild a conditional table":
    observe?"Update after a signal":"Stop or retry for a reward";
  const caption=mixture?"Share from A · "+p(step,5):transfer?"Marked in source · "+step:restrict?event:
    observe?"Signal given 1 · "+p(step,5):"First success chance · "+p(step,5);
  const report=(mixture?"P(X = 2) "+p(mix[2],25):transfer?"Marked transfer given "+at+" · "+posterior:
    restrict?"Kept "+sum(restricted)+" of 10":observe?"Signal "+p(m.total,50):"Retry chance "+p(5-step,5))+
    ". Mean "+m.mean+". Variance "+m.variance+".";
  const formula=mixture?"P(X=2)=\\frac{"+wa[2]+"+"+wb[2]+"}{25}":
    transfer?mix[at]?"P(M\\mid X="+at+")=\\frac{"+wa[at]+"}{"+mix[at]+"}":"P(X="+at+")=0":
    observe?"P(H)=\\frac{"+tagged.join("+")+"}{50}":
    (restrict?"E(X\\mid C)":"E(X)")+"=\\frac{"+m.first+"}{"+m.total+"}";
  const hint=mixture?"Each source has five equally likely tickets. Scale each count by the source weight, then add the contributions for the same score.":
    transfer?"M denotes a marked transfer. The destination has five items after the move, so there are ten possible pairs. Retain both routes when conditioning on the observed count.":
    restrict?"C is the selected event. Keep the original weights of the allowed values and divide by their new sum. Use that same sum for both conditional moments.":
    observe?"H denotes a signal. Weight each score by the chance of observing H at that score. Divide by the total signal weight, even when every value is still possible.":
    "The first success is terminal. Only the failure branch offers a retry. Combine routes with equal rewards before finding the two moments.";
  return {mixture,transfer,restrict,observe,retry,step,k,c,view,stock,a,b,wa,wb,mix,at,posterior,weights,keep,restricted,event,prior,rates,tagged,
    scores,paths,values,counts,m,title,caption,report,formula,hint};
}
function lab(title:string,model:S1ConditionalProcessesModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>conditionalProcessesTrial(model,v).report};
}
export const s1ConditionalProcessesLabs:Record<S1ConditionalProcessesModel,Activity>={
  s1MixTables:lab("Blend two distributions","s1MixTables",[["A fifths",1,4,1],["Source A",0,3,1],["Source B",0,3,1]],[
    "Read each source count row.","Change the chance of using A without changing either table.","Compare the combined mean with the two source means."
  ]),
  s1TransferCount:lab("Track an arrival and a sample","s1TransferCount",[["Source marks",1,4,1],["Destination marks",0,4,1],["Observed count",0,2,1]],[
    "Transfer one of five items into a box of four.","Compare the two possible destination tables for a sample of two.","Observe the sample count and recover the transfer probability."
  ]),
  s1TruncatedTable:lab("Retain a range of scores","s1TruncatedTable",[["Boundary",0,3,1],["Weights",0,3,1],["Condition",0,2,1]],[
    "Choose a condition on the score.","Check which values keep a positive weight.","Compare the conditional mean and variance with the original ones."
  ]),
  s1ObservedScores:lab("Reweight a hidden score","s1ObservedScores",[["At one fifths",1,5,1],["At zero fifths",0,5,1],["At two fifths",0,5,1]],[
    "Make the three signal chances equal.","Increase the chance at the highest score.","Compare the original table with the one given a signal."
  ]),
  s1RetryRewards:lab("Attach rewards to terminal paths","s1RetryRewards",[["First fifths",1,4,1],["Retry fifths",0,5,1],["Reward rule",0,3,1]],[
    "Assign a reward to a first success, a later success and two failures.","Change the chance of succeeding on the retry.","Try equal rewards on the two successful routes."
  ])
};
export const isS1ConditionalProcessesModel=(key:string):key is S1ConditionalProcessesModel=>Object.hasOwn(s1ConditionalProcessesLabs,key);
