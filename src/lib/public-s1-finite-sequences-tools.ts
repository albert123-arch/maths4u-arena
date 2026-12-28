import type {Activity} from "./public-activities";
import {probabilityLabel as p} from "./public-s1-sample-spaces-tools";

export type S1FiniteSequencesModel="s1FixedString"|"s1ThreeRates"|"s1FirstTwo"|"s1TryKeys"|"s1AdaptiveTree";
const strings=["SSS","SSF","SFS","SFF","FSS","FSF","FFS","FFF"];
const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
export function finiteSequencesTrial(model:S1FiniteSequencesModel,[step,k,c,view]:number[]){
  const fixed=model==="s1FixedString",rates=model==="s1ThreeRates",contest=model==="s1FirstTwo",
    keys=model==="s1TryKeys",adaptive=model==="s1AdaptiveTree";
  const chances=rates?[step,k,c]:Array<number>(3).fill(fixed?step:2),focus=fixed?k:0;
  const paths=strings.map((word,i)=>{
    const count=word.split("S").length-1;
    const weight=[...word].reduce((v,ch,j)=>v*(ch==="S"?chances[j]:5-chances[j]),1);
    const chosen=[i===focus,count===1,count>=1,count===2,count>=2,count===0,count===3,word.includes("SS")];
    return {word,count,weight,hit:chosen[rates?1:fixed?c:0]};
  });
  const event=[strings[focus],"Exactly one","At least one","Exactly two","At least two","None","All three","Adjacent successes"][fixed?c:0];
  const hits=paths.filter(x=>x.hit),weight=sum(hits.map(x=>x.weight)),miss=paths[7].weight;
  const race=contest?step:3,target=contest?k:0,seen=contest?c:0;
  const endings=["AA","ABA","BAA","BB","BAB","ABB"].map(word=>{
    const a=word.endsWith("A"),early=word.length===2;
    const value=[...word].reduce((v,x)=>v*(x==="A"?race:6-race),early?6:1);
    const relevant=seen===0||word[0]===(seen===1?"A":"B");
    return {word,value,relevant,marked:relevant&&[a,!a,early,!early,word[0]!==word.at(-1)][target]};
  });
  const raceEvent=["A wins","B wins","Two rounds","Three rounds","First loser wins"][target];
  const numerator=sum(endings.filter(x=>x.marked).map(x=>x.value));
  const denominator=sum(endings.filter(x=>x.relevant).map(x=>x.value));
  const n=keys?k:4,turn=keys?step:1,replace=keys&&c===1;
  const tries=Array.from({length:7},(_,i)=>{
    const bottom=replace?n**(i+1):n,first=replace?(n-1)**i:Number(i<n);
    const by=replace?bottom-(n-1)**(i+1):Math.min(i+1,n);
    return {bottom,first,by,branch:replace?n:n-i};
  });
  const selected=tries[turn-1];
  const x=adaptive?step:2,y=adaptive?k:3,z=adaptive?c:1;
  const leaves=[x*y,x*(5-y),(5-x)*z,(5-x)*(5-z)];
  const second=leaves[0]+leaves[2],different=leaves[1]+leaves[2];
  const title=fixed?"Trace three independent attempts":rates?"Move one success along the row":contest?"Stop at a second win":
    keys?"Find the one working key":"Follow the first signal";
  const caption=fixed?"Success chance · "+p(step,5):rates?"First chance · "+p(step,5):contest?"A per round · "+p(step,6):
    keys?"Attempt · "+step:"First signal S · "+p(step,5);
  const report=fixed?event+". Probability "+p(weight,125)+".":
    rates?"Exactly one "+p(weight,125)+". At least one "+p(125-miss,125)+".":
    contest?raceEvent+". Probability "+p(numerator,denominator)+".":
    keys?"First at "+turn+" · "+p(selected.first,selected.bottom)+". By then "+p(selected.by,selected.bottom)+".":
    "Second S "+p(second,25)+". Different "+p(different,25)+". "+(y===z?"Independent.":"Dependent.");
  const formula=fixed||rates?"P=\\frac{"+hits.map(h=>h.weight).join("+")+"}{125}":
    contest?"P=\\frac{"+(endings.filter(x=>x.marked).map(x=>x.value).join("+")||"0")+"}{"+denominator+"}":
    keys?"P(\\text{first at }"+turn+")=\\frac{"+selected.first+"}{"+selected.bottom+"}":
    "P(S_2)=\\frac{"+leaves[0]+"+"+leaves[2]+"}{25}";
  const hint=fixed?"Each letter contributes a factor. Count the selected strings and add their weights. The string SSS has two adjacent pairs but counts only once.":
    rates?"Vary one success probability at a time. The three single-success paths need separate products. Subtract the chance of three failures from one for at least one.":
    contest?"A short path has just two factors. Express every probability in units of 1/216. When a first result is known, divide by the weight of the remaining paths.":
    keys?"With fresh keys, a later attempt is less likely to be needed but more likely to work if reached. With replacement the success chance on a reached attempt stays constant.":
    "The second branches depend on the first signal. Multiply along each route, then add SS and FS for a second S. Equal second-stage rates give independence.";
  return {fixed,rates,contest,keys,adaptive,step,k,c,view,chances,focus,paths,event,hits,weight,miss,race,seen,endings,raceEvent,
    numerator,denominator,n,turn,replace,tries,selected,x,y,z,leaves,second,different,title,caption,report,formula,hint};
}
function lab(title:string,model:S1FiniteSequencesModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>finiteSequencesTrial(model,v).report};
}
export const s1FiniteSequencesLabs:Record<S1FiniteSequencesModel,Activity>={
  s1FixedString:lab("Select a sequence or an event","s1FixedString",[["Success fifths",1,4,1],["String",0,7,1],["Target",0,7,1]],[
    "Select one string and record its weight.","Compare it with all ways to get the same number of successes.","Compare an event and its complement."
  ]),
  s1ThreeRates:lab("Test unequal success chances","s1ThreeRates",[["First fifths",1,4,1],["Second fifths",1,4,1],["Third fifths",1,4,1]],[
    "Make the three success rates equal.","Raise only one of them and inspect each possible success position.","Compare exactly one with at least one."
  ]),
  s1FirstTwo:lab("Finish a short match","s1FirstTwo",[["A sixths",1,5,1],["Target",0,4,1],["First result",0,2,1]],[
    "Check which strings stop after two rounds.","Predict the chance of winning from one round down.","Reveal the first round and compare the possible endings."
  ]),
  s1TryKeys:lab("Change the search strategy","s1TryKeys",[["Attempt",1,7,1],["Keys",3,7,1],["Return key",0,1,1]],[
    "Compare the chance on reaching a turn with its chance from the start.","Keep failures out and follow the last possible attempt.","Return each failed key, mix and try again."
  ]),
  s1AdaptiveTree:lab("Change a second branch","s1AdaptiveTree",[["First S fifths",1,4,1],["After S fifths",0,5,1],["After F fifths",0,5,1]],[
    "Trace SS and FS to find all routes to a second S.","Adjust just the rate after F.","Make both second-stage rates equal and vary the first one."
  ])
};
export const isS1FiniteSequencesModel=(key:string):key is S1FiniteSequencesModel=>Object.hasOwn(s1FiniteSequencesLabs,key);
