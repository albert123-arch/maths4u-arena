import {storyLabs} from "./public-fm-story";
import {binomialMasses} from "./public-s2-binomial";
import {countTest,tailSum} from "./public-s2-discrete-test";
import {chanceText as fmt,decimal,tailName} from "./public-s2-normal-test";
function binTest(kind:"reference"|"lower"|"upper"|"split"|"size",n:number,i:number,j:number){
  const ref=kind==="reference",low=kind==="lower",upper=kind==="upper",split=kind==="split",size=kind==="size";
  const N=size?10+n:20,p=ref?(n+2)/20:size?(i?.4:.5):upper?(i?.2:.25):i?.5:.25;
  const obs=ref?(i?14:10):size?8:low?n:n+4;
  const tail=ref&&j||low?"lower":split?"two":"upper";
  const alpha=(split||size)&&j?.1:.05;
  const bars=binomialMasses(N,p),test=countTest(bars,tail,obs,alpha);
  const point=(low||upper)&&!!j;
  const left=split||size?test.left:point?obs-1:low||ref&&j?obs:-1;
  const right=split||size?test.right:point?obs+1:upper||ref&&!j?obs:N+1;
  const title=ref?"Change the null chance":low?"Collect a lower tail":upper?"Complement an upper tail":
    split?"Split a discrete test":"Keep the same count";
  const parameter=ref?"Null p = "+p:size?"Trials "+N:"Observed X = "+obs;
  const select=point?bars[obs]:test.prob;
  const heading=ref?tailName(tail)+" · X = "+obs:size?"8 successes in "+N:
    split?"Level "+decimal(100*alpha)+"% · X = "+obs:point?"Only P(X = "+obs+")":low?"P(X ≤ "+obs+")":"P(X ≥ "+obs+")";
  const detail=split?test.region:size?"Upper area "+fmt(test.upper):point?"Point mass "+fmt(select):"Tail area "+fmt(select);
  const status=point?"Full tail "+fmt(test.prob):test.decision;
  const formula="X\\sim\\mathrm B("+N+","+p+")";
  const guide=ref?"Hold the observation fixed and change the benchmark probability. Underlines mark all outcomes at least as extreme in the chosen direction. Use a 5% level.":
    low?"Count successes in 20 trials. Test for a decrease at 5%. Move the observation and compare the full lower tail with the bar at that count alone.":
    upper?"Test for an increase at 5%. The underlined upper tail includes the observation. Compare the single bar and check the complement through the previous count in the table.":
    split?"Test for a change. Underlines mark the rejection tails. Each tail can use at most half of the level. Change the null probability and compare the boundaries.":
    "Keep eight successes and vary the number of independent trials. The marker shows eight. Underlines mark the upper rejection region. Observe how the same count changes meaning.";
  const tip=low||upper?"Use the full inclusive tail for the test. A single bar may be small even near the middle of the distribution.":
    split?"Look at the relevant tail and compare with half the level. The actual rejection probability is the sum over both fixed critical tails.":
    "The reference probability belongs to the null model. The observed fraction is evidence and should not replace it.";
  const rows=[["Trials",String(N)],["Null probability",String(p)],["Observed fraction",decimal(obs/N)],["Point mass",fmt(bars[obs])],
    ["Below observation",fmt(tailSum(bars,obs-1,false))],["At or below",fmt(test.lower)],["At or above",fmt(test.upper)],
    ["Limit per tail",decimal(test.perTail)],["Critical region",test.region],["Actual size",fmt(test.actual)],["Decision",test.decision]];
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  return {kind,title,formula,guide,tip,report,parameter,heading,detail,status,rows,columns:["Item","Value"],
    caption:"Exact binomial test",bars,left,right,obs,test,p,N,point,select,accept:point};
}

export type S2BinomialTestsModel="s2BinomialTestsNull"|"s2BinomialTestsLower"|"s2BinomialTestsUpper"|"s2BinomialTestsSplit"|"s2BinomialTestsTrials";
export function binomialTestTrial(model:S2BinomialTestsModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2BinomialTestsNull")return binTest("reference",n,i,j);
  if(model==="s2BinomialTestsLower")return binTest("lower",n,i,j);
  if(model==="s2BinomialTestsUpper")return binTest("upper",n,i,j);
  if(model==="s2BinomialTestsSplit")return binTest("split",n,i,j);
  return binTest("size",n,i,j);
}

const lab=storyLabs(binomialTestTrial,"Binomial setting");
export const s2BinomialTestsLabs={
  s2BinomialTestsNull:lab("s2BinomialTestsNull","Compare fixed observations","Observe 14 successes","Test for a decrease"),
  s2BinomialTestsLower:lab("s2BinomialTestsLower","Sum a lower tail","Set null p to 0.5","Isolate one count"),
  s2BinomialTestsUpper:lab("s2BinomialTestsUpper","Test for an increase","Set null p to 0.2","Show just one bar"),
  s2BinomialTestsSplit:lab("s2BinomialTestsSplit","Allocate two rejection tails","Use a fair trial","Raise the level to 10%"),
  s2BinomialTestsTrials:lab("s2BinomialTestsTrials","Change the trial count","Use null p of 0.4","Use a 10% upper test")
};
export const isS2BinomialTestsModel=(key:string):key is S2BinomialTestsModel=>Object.hasOwn(s2BinomialTestsLabs,key);
