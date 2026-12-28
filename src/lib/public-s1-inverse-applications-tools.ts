import type {Activity} from "./public-activities";
import {discreteMoments,ratioText as p} from "./public-s1-distribution-tables-tools";

export type S1InverseApplicationsModel="s1FindScore"|"s1ChangeScores"|"s1EntryCost"|"s1CompareRewards"|"s1MeanThreshold";
const games=[[[5,7],[2,2]],[[4,12],[3,1]],[[0,8],[1,3]],[[4,10],[2,2]]];
function game(i:number,fee:number){
  const [prizes,weights]=games[i],net=prizes.map(v=>v-fee);
  const m=discreteMoments(net,weights);
  const losses=net.reduce((s,x,j)=>s+(x<0?weights[j]:0),0);
  return {net,weights,m,losses};
}
export function inverseApplicationsTrial(model:S1InverseApplicationsModel,[step,k,c,view]:number[]){
  const solve=model==="s1FindScore",transform=model==="s1ChangeScores",entry=model==="s1EntryCost",
    compare=model==="s1CompareRewards",threshold=model==="s1MeanThreshold";
  const table=solve?[[2,3,5],[1,6,3],[4,4,2]][k]:[2,3,5];
  const target=solve?[26,36,41,16,32][c]:26,remaining=target-2*table[1],needed=p(remaining,table[2]);
  const possible=remaining>2*table[2]&&remaining%table[2]===0;
  const source=transform?[[1,3,5],[-2,0,4],[0,2,3]][c]:[1,3,5];
  const fee=entry||compare?step:0;
  const prizes=entry?[[0,3,9],[0,4,10],[0,2,8]][k]:[0,3,9];
  const freq=entry?[[5,3,2],[3,5,2],[4,3,3]][c]:[5,3,2];
  const gross=discreteMoments(prizes,freq);
  const left=game(compare?k:0,fee),right=game(compare?c:1,fee);
  const base=solve?[0,2,step]:transform?source.map(x=>x*step+k):entry?prizes.map(x=>x-fee):compare?left.net:
    [[-1,2,4],[0,2,6],[1,4,7]][k];
  const weights=solve?table:transform?[2,5,3]:entry?freq:compare?left.weights:[2,8-step,step];
  const values=[...new Set(base)].sort((a,b)=>a-b);
  const counts=values.map(x=>base.reduce((n,y,i)=>n+(x===y?weights[i]:0),0));
  const m=discreteMoments(values,counts);
  const loss=counts.reduce((n,w,i)=>n+(values[i]<0?w:0),0),gain=counts.reduce((n,w,i)=>n+(values[i]>0?w:0),0);
  const accepts=(x:number)=>[x*m.total>m.first,x*m.total>=m.first,x*m.total<m.first,x*m.total===m.first][threshold?c:0];
  const event=["Above","At or above","Below","Equal to"][threshold?c:0];
  const kept=values.reduce((s,x,i)=>s+(accepts(x)?counts[i]:0),0);
  const title=solve?"Solve for the final score":transform?"Map the scores":entry?"Set an entry fee":
    compare?"Compare two net rewards":"Compare a score with its mean";
  const caption=solve?"Trial score · "+step:transform?"Multiplier · "+step:threshold?"High weight · "+p(step,10):"Fee · "+fee;
  const report=solve?"Mean "+m.mean+". Required score "+needed+". "+(possible?"Valid integer.":"No valid integer above 2."):
    transform?"Mean "+m.mean+". Variance "+m.variance+". Distinct scores "+values.length+".":
    entry?"Fair fee "+gross.mean+". Net mean "+m.mean+". Loss "+p(loss,10)+".":
    compare?"A mean "+left.m.mean+", variance "+left.m.variance+". B mean "+right.m.mean+", variance "+right.m.variance+".":
    event+" mean "+m.mean+". Probability "+p(kept,10)+".";
  const formula=solve?"x=\\frac{"+target+"-2\\times"+table[1]+"}{"+table[2]+"}":
    transform?"Y="+step+"X"+(k<0?"":"+")+k:
    entry?"E(G)=\\frac{"+gross.first+"}{10}-"+fee:
    compare?"P(A<0)=\\frac{"+left.losses+"}{4},\\quad P(B<0)=\\frac{"+right.losses+"}{4}":
    "E(X)=\\frac{"+m.first+"}{10}";
  const hint=solve?"Subtract the known contribution, then divide by the probability attached to the missing score. The last score must be an integer greater than two.":
    transform?"Apply the rule to each score. Keep its original weight even when the order reverses. Add weights if two outputs coincide.":
    entry?"Subtract the fee on every outcome. A fair price makes the mean gain zero. A zero net gain is neither a win nor a loss.":
    compare?"The two games charge the same fee. Compare the mean gains, then check the requested criterion. A smaller variance and a lower probability of loss need not rank the games in the same way.":
    "Use the exact mean as the threshold. Check whether the event includes equality before adding the selected probabilities.";
  return {solve,transform,entry,compare,threshold,step,k,c,view,table,target,needed,possible,source,fee,prizes,freq,gross,left,right,base,weights,
    values,counts,m,loss,gain,accepts,event,kept,title,caption,report,formula,hint};
}
function lab(title:string,model:S1InverseApplicationsModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>inverseApplicationsTrial(model,v).report};
}
export const s1InverseApplicationsLabs:Record<S1InverseApplicationsModel,Activity>={
  s1FindScore:lab("Find the missing score","s1FindScore",[["Trial score",3,10,1],["Weights",0,2,1],["Target",0,4,1]],[
    "Keep the probabilities fixed and change the last score.","Match the target mean exactly if possible.","Check the missing value is a whole number above two."
  ]),
  s1ChangeScores:lab("Rebuild a transformed table","s1ChangeScores",[["Multiplier",-3,3,1],["Added amount",-2,6,1],["Input table",0,2,1]],[
    "Change the sign of the multiplier.","Track each probability to its new score.","Try a zero multiplier and compare the spread."
  ]),
  s1EntryCost:lab("Convert payouts to net gains","s1EntryCost",[["Fee",0,10,1],["Prizes",0,2,1],["Weights",0,2,1]],[
    "Read the gross prizes and their probabilities.","Raise the fee and locate losses and ties.","Check whether a fair fee must give equal chances of winning and losing."
  ]),
  s1CompareRewards:lab("Choose a reward rule","s1CompareRewards",[["Fee",0,10,1],["Game A",0,3,1],["Game B",0,3,1]],[
    "Choose two games with the same expected gain.","Compare their variances and loss probabilities.","Change the fee and test whether each comparison stays the same."
  ]),
  s1MeanThreshold:lab("Move a threshold across a score","s1MeanThreshold",[["High tenths",0,8,1],["Scores",0,2,1],["Condition",0,3,1]],[
    "Increase the weight of the top score while holding the lowest one fixed.","Move the mean exactly onto a score.","Compare strict and inclusive events."
  ])
};
export const isS1InverseApplicationsModel=(key:string):key is S1InverseApplicationsModel=>Object.hasOwn(s1InverseApplicationsLabs,key);
