import {storyLabs} from "./public-fm-story";
import {normalTest,tailName,decimal,chanceText,type TestTail} from "./public-s2-normal-test";

const claims:[string,string,number,TestTail][]=[
  ["Mean fill in ml","μ",250,"lower"],["Return proportion","p",.08,"upper"],["Calls per hour","λ",5,"two"],
  ["Mean lifetime in days","μ",60,"upper"],["Late proportion","p",.12,"lower"],["Breaks per week","λ",2,"upper"],
  ["Mean mass in g","μ",80,"two"],["Pass proportion","p",.7,"upper"],["Faults per roll","λ",3,"lower"],
  ["Mean delay in min","μ",10,"lower"],["Blue proportion","p",.3,"two"],["Visits per day","λ",14,"upper"],
  ["Mean speed in km/h","μ",40,"upper"],["Loss proportion","p",.05,"lower"],["Leaks per month","λ",4,"two"],
  ["Mean length in cm","μ",15,"two"],["Renewal proportion","p",.6,"upper"]
];

function hypotheses(kind:"claim"|"direction"|"level"|"evidence"|"context",n:number,i:number,j:number){
  const card=kind==="claim",direction=kind==="direction",level=kind==="level",evidence=kind==="evidence",context=kind==="context";
  const [label,symbol,value,original]=claims[n];
  const claim=i?(original==="lower"?"upper":original==="upper"?"two":"lower"):original;
  const tail=card?claim:level?i?"two":j?"lower":"upper":context?i?"lower":"upper":j?"two":i?"lower":"upper";
  const score=level?(j?-1.8:1.8):(n-8)*(direction?.375:.3);
  const alpha=level?(n+1)/100:context&&j?.01:.05;
  const test=normalTest(tail,score,alpha);
  const wording=tail==="two"?"has changed":tail==="upper"?"has increased":"has decreased";
  const h0=symbol+" = "+value,h1=symbol+(tail==="two"?" ≠ ":tail==="upper"?" > ":" < ")+value;
  const title=card?"Match a claim":direction?"Choose a tail":level?"Move the significance level":
    evidence?"Measure a p-value":"Write the conclusion";
  const parameter=card?"Card "+(n+1):level?"Level "+(n+1)+"%":context?"Sample mean "+decimal(40+2*score):"Observed z "+decimal(score);
  const heading=card?label:context?"Mean time "+(i?"below":"above")+" 40 s":tailName(tail)+" · z = "+decimal(score);
  const detail=card?"The parameter "+wording:level?"Each tail used "+decimal(test.perTail):
    context?"Level "+decimal(alpha*100)+"% · z = "+decimal(score):evidence?"p-value "+chanceText(test.p):"Reject if "+test.critical;
  const status=card?(j?tailName(tail):"Predict the tail"):context?(test.reject?"Evidence of "+(i?"decrease":"increase"):"Insufficient evidence"):test.decision;
  const formula=card?"H_0:\\ "+(symbol==="μ"?"\\mu":symbol==="λ"?"\\lambda":"p")+"="+value:
    context?"Z=\\frac{\\bar X-40}{2}":level?"\\alpha="+decimal(alpha):"Z\\sim\\mathrm N(0,1)\\text{ under }H_0";
  const guide=card?"Read the claim before seeing any data. Match the population parameter to its null and alternative statements. Change the claim on the same card, then reveal the answer.":
    direction?"The solid marker shows a possible observed score. The shaded critical region is fixed by the alternative. Compare upper and lower tails, then switch to two tails. The two-tail setting overrides direction.":
    level?"Hold the absolute score at 1.8 and vary the planned significance level. The shaded area is the total allowed rejection probability under the null. Compare one and two tails.":
    evidence?"Move the observed score. The shaded area is the null probability of a score at least as extreme in the stated direction. Two tails use both directions. Compare the area with 0.05.":
    "A timing trial tests a mean of 40 seconds with standard error 2 seconds and a normal null model. Choose a direction and level, then move the observed mean. The horizontal scale shows z scores.";
  const tip=card?"Use μ for a population mean, p for a success probability and λ for a Poisson mean over the named exposure.":
    level?"In a real study the level and direction must be chosen before seeing the results. Shifting them here compares different designs.":
    evidence?"A p-value is calculated under the null hypothesis. It is not the probability that the null hypothesis is true.":
    "Failing to reject the null means the evidence for the stated alternative is insufficient at the chosen level.";
  const rows=card?[["Quantity",label],["Null",h0],["Alternative",h1],["Test",tailName(tail)]]:
    [["Alternative",tailName(tail)],["Level",decimal(alpha)],["Score",decimal(score)],["Critical region",test.critical],
      ["p-value",chanceText(test.p)],["Decision",test.decision]];
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  return {...test,kind,title,formula,guide,tip,report,parameter,heading,detail,status,rows,columns:["Item","Value"],
    caption:card?"Hypothesis match":"Test under the null",showP:evidence,h0,h1,reveal:!!j,label};
}

export type S2HypothesesModel="s2HypothesesMatch"|"s2HypothesesTail"|"s2HypothesesLevel"|"s2HypothesesEvidence"|"s2HypothesesDecision";
export function hypothesisTrial(model:S2HypothesesModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2HypothesesMatch")return hypotheses("claim",n,i,j);
  if(model==="s2HypothesesTail")return hypotheses("direction",n,i,j);
  if(model==="s2HypothesesLevel")return hypotheses("level",n,i,j);
  if(model==="s2HypothesesEvidence")return hypotheses("evidence",n,i,j);
  return hypotheses("context",n,i,j);
}

const lab=storyLabs(hypothesisTrial,"Test experiment");
export const s2HypothesesLabs={
  s2HypothesesMatch:lab("s2HypothesesMatch","Match a hypothesis card","Change the claim","Reveal the match"),
  s2HypothesesTail:lab("s2HypothesesTail","Investigate the direction","Use a lower tail","Choose two tails"),
  s2HypothesesLevel:lab("s2HypothesesLevel","Test a planned level","Split between tails","Reflect the trial"),
  s2HypothesesEvidence:lab("s2HypothesesEvidence","Measure the shaded probability","Test for a decrease","Use both directions"),
  s2HypothesesDecision:lab("s2HypothesesDecision","Interpret a timing trial","Test for shorter times","Use the 1% level")
};
export const isS2HypothesesModel=(key:string):key is S2HypothesesModel=>Object.hasOwn(s2HypothesesLabs,key);
