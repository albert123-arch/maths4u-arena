import {storyLabs} from "./public-fm-story";
import {countTest,poissonMasses,tailSum} from "./public-s2-discrete-test";
import {chanceText as fmt,decimal,tailName} from "./public-s2-normal-test";

function arrivals(kind:"time"|"low"|"high"|"both"|"compare",n:number,i:number,j:number){
  const time=kind==="time",low=kind==="low",high=kind==="high",both=kind==="both",compare=kind==="compare";
  const minutes=10+5*n,rate=i?8:4;
  const lambda=time?minutes*rate/60:low?(i?8:5):high?(i?6:4):both?(i?9:4):2+.5*n;
  const tail=both?"two":low||time&&j||compare&&i?"lower":"upper";
  const alpha=(both||compare)&&j?.01:.05;
  const obs=time?6:compare?(i?1:10):high?n+3:n;
  const bars=poissonMasses(lambda),test=countTest(bars,tail,obs,alpha);
  const single=low&&!!j,complement=high&&!!j;
  const left=single?obs-1:low||time&&j?obs:complement?obs-1:high||time?-1:test.left;
  const right=single?obs+1:high&&!complement||time&&!j?obs:low||time||high?bars.length:test.right;
  const title=time?"Match the exposure":low?"Investigate small counts":high?"Subtract the lower sum":
    both?"Check unequal tails":"Track a moving boundary";
  const parameter=time?"Minutes "+minutes:compare?"Null mean "+lambda:"Observed count "+obs;
  const heading=time?rate+" per hour · X = 6":compare?tailName(tail)+" · X = "+obs:both?"Level "+(100*alpha)+"% · X = "+obs:
    single?"Point mass at "+obs:complement?"Through "+(obs-1):low?"At most "+obs:"At least "+obs;
  const detail=compare||both?test.region:single?"Point area "+fmt(bars[obs]):complement?
    "Lower sum "+fmt(tailSum(bars,obs-1,false)):"Tail area "+fmt(test.prob);
  const status=single||complement?"Test area "+fmt(test.prob):compare?"Actual size "+fmt(test.actual):test.decision;
  const formula="X\\sim\\mathrm{Po}("+decimal(lambda)+")";
  const guide=time?"Keep six arrivals. Change the observation time and hourly rate. The null mean uses the full unrounded exposure. The underlined counts form the selected tail at 5%.":
    low?"A decrease is suspected. Select the observed count and compare its single probability with the complete lower tail. Use a 5% test.":
    high?"Test for an increase at 5%. Change the observed count. Switch from its upper tail to the complementary lower sum, which stops one count earlier.":
    both?"Compare each tail with half the level. Underlines show the rejection region. Select a count and check the actual probability in each tail in the table.":
    "Keep a fixed count in each direction. Change the null mean and observe the rejection boundary. Test how often the stated level can be used in full.";
  const tip="The axis continues beyond the arrow. Every upper probability includes the part beyond the chart. "+
    (compare||both?"A lower rejection tail can be empty if zero already exceeds the tail allowance.":
    "Compute a right tail by subtracting all probabilities strictly below the observed count from one.");
  const rows=[["Null mean",decimal(lambda)],["Observation",String(obs)],["At or below",fmt(test.lower)],
    ["At or above",fmt(test.upper)],["Cutoff per tail",decimal(test.perTail)],["Reject for",test.region],
    ["Lower rejection area",fmt(tailSum(bars,test.left,false))],["Upper rejection area",fmt(tailSum(bars,test.right,true))],
    ["Actual size",fmt(test.actual)],["Decision",test.decision]];
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  return {kind,title,formula,guide,tip,report,parameter,heading,detail,status,rows,columns:["Item","Value"],
    caption:"Poisson probabilities including the full tail",bars,left,right,obs,accept:single,last:25,
    test,lambda,rate,minutes,single,complement};
}

export type S2PoissonTestsModel="s2PoissonTestsTime"|"s2PoissonTestsLow"|"s2PoissonTestsHigh"|"s2PoissonTestsBoth"|"s2PoissonTestsRates";
export function poissonTestTrial(model:S2PoissonTestsModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2PoissonTestsTime")return arrivals("time",n,i,j);
  if(model==="s2PoissonTestsLow")return arrivals("low",n,i,j);
  if(model==="s2PoissonTestsHigh")return arrivals("high",n,i,j);
  if(model==="s2PoissonTestsBoth")return arrivals("both",n,i,j);
  return arrivals("compare",n,i,j);
}

const lab=storyLabs(poissonTestTrial,"Poisson experiment");
export const s2PoissonTestsLabs={
  s2PoissonTestsTime:lab("s2PoissonTestsTime","Compare observation windows","Use eight per hour","Try a lower test"),
  s2PoissonTestsLow:lab("s2PoissonTestsLow","Find a lower p-value","Raise the mean to 8","Isolate the observation"),
  s2PoissonTestsHigh:lab("s2PoissonTestsHigh","Check a complement","Use null mean 6","Show the lower sum"),
  s2PoissonTestsBoth:lab("s2PoissonTestsBoth","Investigate a change","Use null mean 9","Use a 1% two-sided test"),
  s2PoissonTestsRates:lab("s2PoissonTestsRates","Compare actual sizes","Use a lower rule","Reduce the level to 1%")
};
export const isS2PoissonTestsModel=(key:string):key is S2PoissonTestsModel=>Object.hasOwn(s2PoissonTestsLabs,key);
