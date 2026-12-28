import type {Activity} from "./public-activities";
import {choose} from "./public-s1-distinct-arrangements-tools";
import {ratioText as p} from "./public-s1-distribution-tables-tools";

export type S1BinomialModelsModel="s1ReplaceTrial"|"s1PatternCount"|"s1Binostat"|"s1TailBoundary"|"s1CountWindow";

// Integer weights give exact probabilities throughout the small classroom experiments.
export function binomialRow(n:number,a:number,b:number){
  const weights=Array.from({length:n+1},(_,r)=>choose(n,r)*a**r*(b-a)**(n-r));
  return {weights,total:b**n};
}
function runBoard(a:number,balls:number,seed:number){
  let state=seed;
  const landings=Array<number>(7).fill(0),path=[0];
  for(let i=0;i<balls;i++){
    let r=0;
    for(let j=1;j<=6;j++){
      state=state*48271%2147483647;
      if(4*state<a*2147483647)r++;
      if(i===balls-1)path.push(r);
    }
    landings[r]++;
  }
  return {landings,path};
}

export function binomialModelsTrial(model:S1BinomialModelsModel,[step,k,c,view]:number[]){
  const replace=model==="s1ReplaceTrial",pattern=model==="s1PatternCount",board=model==="s1Binostat",
    tail=model==="s1TailBoundary",window=model==="s1CountWindow";
  const n=board||window?6:5,a=board?step:pattern||tail?k:2;
  const {weights,total}=binomialRow(n,a,4);
  const balls=board?[1,32,256,2048][k]:1;
  const {landings,path}=runBoard(a,balls,73+(board?c:0)*8327);
  const removed=replace&&k===1&&c!==0,marks=step-Number(removed&&c===1),stock=6-Number(removed);
  const before=p(step,6),after=p(marks,stock);
  const route=Array.from({length:5},(_,i)=>(i+5-c)%5<step);
  const ways=pattern?choose(5,step):1,one=pattern?a**step*(4-a)**(5-step):0;
  const includes=(r:number)=>pattern?r===step:tail?[r<=step,r<step,r>=step,r>step][c]:
    window?(c&1?r>step:r>=step)&&(c&2?r<k:r<=k):r===path[6];
  const event=pattern?"X = "+step:tail?"X "+["≤","<","≥",">"][c]+" "+step:
    window?step+(c&1?" < X ":" ≤ X ")+(c&2?"< ":"≤ ")+k:"X = "+path[6];
  const sum=weights.reduce((s,w,i)=>s+(includes(i)?w:0),0);
  const title=replace?"Does the chance stay fixed?":pattern?"Count the successful positions":board?"Binostat · six rows":
    tail?"Move a tail boundary":"Select an integer interval";
  const caption=replace?"Marked tickets · "+step:pattern?"Successes · "+step:board?"Chance of right · "+p(a,4):"Boundary · "+step;
  const report=replace?"Initial "+before+". Next "+after+". "+(k===0?"Independent redraws.":"Dependent draws."):
    pattern?"One pattern "+p(one,total)+". Orders "+ways+". Count "+p(sum,total)+".":
    board?"Last count "+path[6]+". Observed "+p(landings[path[6]],balls)+". Exact "+p(sum,total)+".":
    event+". Selected "+p(sum,total)+". Outside "+p(total-sum,total)+".";
  const formula=replace?"P(\\text{next mark})=\\frac{"+marks+"}{"+stock+"}":
    pattern?"\\binom{5}{"+step+"}\\frac{"+one+"}{1024}=\\frac{"+sum+"}{1024}":
    board?"P(X="+path[6]+")=\\frac{"+sum+"}{4096}":
    "P("+event.replaceAll("≤","\\le ").replaceAll("≥","\\ge ")+")=\\frac{"+sum+"}{"+total+"}";
  const hint=replace?"Each ticket in the box is equally likely. A fresh independent draw after replacement has the same success chance. Removing a ticket changes the composition.":
    pattern?"Move the successes to different positions. The probability of one order stays fixed. Count every choice of positions exactly once, including any orders not pictured.":
    board?"Right is a success. At each row the simulated ball chooses independently with the same probability. Compare the last landing with the long-run model. A larger batch can still fluctuate.":
    tail?"Translate the comparison before adding any columns. The unselected bars give the complementary probability, including each excluded endpoint.":
    "Shade the integers satisfying both inequalities. An empty selection has probability zero. Changing an endpoint matters only if its value enters or leaves the selection.";
  return {step,k,c,view,replace,pattern,board,tail,window,n,a,weights,total,balls,landings,path,marks,stock,before,after,route,ways,one,
    includes,event,sum,title,caption,report,formula,hint};
}
function lab(title:string,model:S1BinomialModelsModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>binomialModelsTrial(model,v).report};
}
export const s1BinomialModelsLabs:Record<S1BinomialModelsModel,Activity>={
  s1ReplaceTrial:lab("Compare two sampling rules","s1ReplaceTrial",[["Marked",1,5,1],["Remove",0,1,1],["Observation",0,2,1]],[
    "Choose how many tickets carry a mark.","Look inside the box after a mark or a blank.","Try both rules and compare the next chance with the initial one."
  ]),
  s1PatternCount:lab("One path or all paths?","s1PatternCount",[["Count",0,5,1],["Success quarters",1,3,1],["Shift",0,4,1]],[
    "Set the number of successes in five trials.","Rotate the displayed order and check its probability.","Compare it with the total for this count."
  ]),
  s1Binostat:lab("Drop balls through the Binostat","s1Binostat",[["Right quarters",1,3,1],["Batch",0,3,1],["Run",1,5,1]],[
    "Follow a ball and count right turns.","Increase the batch size and compare the bars with the exact heights.","Change the right-turn probability and predict the new peak."
  ]),
  s1TailBoundary:lab("Explore both tails","s1TailBoundary",[["Boundary",0,5,1],["Success quarters",1,3,1],["Comparison",0,3,1]],[
    "Select a boundary for five trials.","Change a weak inequality to a strict one.","Find the tail giving the exact complement."
  ]),
  s1CountWindow:lab("Open and close an interval","s1CountWindow",[["Lower",0,6,1],["Upper",2,6,1],["Endpoints",0,3,1]],[
    "Count successes in six independent fair trials.","Change the two interval limits.","Test which combinations of endpoints leave exactly one possible count."
  ])
};
export const isS1BinomialModelsModel=(key:string):key is S1BinomialModelsModel=>Object.hasOwn(s1BinomialModelsLabs,key);
