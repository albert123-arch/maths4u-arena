import {storyLabs} from "./public-fm-story";
import {normalTest,decimal,chanceText as fmt,tailName} from "./public-s2-normal-test";
import {binomialMasses} from "./public-s2-binomial";
import {poissonMasses,tailSum} from "./public-s2-discrete-test";

function approximate(kind:"scale"|"edge"|"rate"|"change"|"compare",n:number,i:number,j:number){
  const scale=kind==="scale",edge=kind==="edge",rate=kind==="rate",change=kind==="change",compare=kind==="compare";
  const trials=scale?20+5*n:100;
  const prop=scale&&i?.1:.5;
  const poisson=rate||compare;
  const mean=rate?(i?100:64):compare?(i?49:100):trials*prop;
  const variance=poisson?mean:mean*(1-prop);
  const sd=Math.sqrt(variance);
  const lower=edge&&i||rate&&j||scale&&j||change&&i;
  const tail=change?"two":lower?"lower":"upper";
  const distance=scale?Math.min(2,mean):rate||compare?Math.round(sd)+n:n;
  const obs=Math.round(mean+(lower?-distance:distance));
  const boundary=change&&obs===mean?mean:obs+(lower?.5:-.5);
  const corrected=!(edge&&j);
  const score=(corrected?boundary-mean:obs-mean)/sd;
  const alpha=(compare||change)&&j?.01:.05;
  const test=normalTest(tail,score,alpha);
  const bars=poisson?poissonMasses(mean):binomialMasses(trials,prop);
  const exact=Math.min(1,(change?2:1)*tailSum(bars,obs,!lower));
  const agree=test.reject===(exact<=alpha);
  const title=scale?"Check the null model":edge?"Move the cell edge":rate?"Test a Poisson rate":
    change?"Reflect a count tail":"Compare two decisions";
  const parameter=scale?"Trials "+trials:"Observed count "+obs;
  const model=poisson?"Po("+mean+")":"B("+trials+", "+prop+")";
  const heading=model+" · "+(change?"Two tails":lower?"X ≤ ":"X ≥ ")+(change?"":obs);
  const detail=scale?"Mean "+decimal(mean)+" · SD "+decimal(sd):compare?"Approx "+fmt(test.p)+" · Exact "+fmt(exact):
    "Use "+(corrected?boundary:obs)+" · z = "+decimal(score);
  const warning=scale&&mean<10;
  const status=warning?"Small mean · check directly":compare?agree?"Decisions agree":"Decisions differ":
    edge&&!corrected?"No correction · "+fmt(test.p):"Approx "+fmt(test.p)+" · "+test.decision;
  const formula=scale?"Y\\sim\\mathrm N("+decimal(mean)+","+decimal(variance)+")":
    "z=\\frac{"+(corrected?boundary:obs)+"-"+mean+"}{"+(poisson?sd:"\\sqrt{"+variance+"}")+"}";
  const guide=scale?"Compare the expected successes and failures as the number of trials grows. Use a count about two from the mean. Small expected counts call for a direct check. The curve is a proposed approximation.":
    edge?"Take an inclusive binomial tail. Switch the correction off to see the effect of cutting through the centre of the observed cell. Restore it for the test.":
    rate?"Move a count above or below its null mean. Check which half-unit shift includes the observed count. Compare the normal area with the direct Poisson sum.":
    change?"A fair binary process is tested for a change. Move the count away from 50. Match each corrected tail with its reflection. At the centre use a total probability of one.":
    "Change the observed count and check both decisions. Try 117 with a mean of 100 at 5%. Even a close approximation can cross the significance level.";
  const tip="The curve uses standard scores. Shading represents the approximate p-value. "+
    (scale?"Here a warning flags expected successes below ten as a caution, not a universal cutoff.":
    "Direct evaluation uses the full discrete tail. Make decisions before rounding.");
  const rows=[["Null model",model],["Observation",String(obs)],["Test",tailName(tail)],["Level",String(alpha)],
    ["Mean",decimal(mean)],["Variance",decimal(variance)],["Standard deviation",decimal(sd)],
    ["Corrected edge",String(boundary)],["Value used",String(corrected?boundary:obs)],["Standard score",decimal(score)],
    ["Normal area",fmt(test.p)],["Direct area",fmt(exact)],["Normal decision",test.decision],
    ["Direct decision",exact<=alpha?"Reject H₀":"Do not reject H₀"]];
  if(scale)rows.splice(2,0,["Expected failures",decimal(trials-mean)]);
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  return {...test,kind,title,formula,guide,tip,report,parameter,heading,detail,status,rows,columns:["Item","Value"],
    caption:"Normal approximation and direct comparison",showP:true,mean,variance,obs,lower,boundary,corrected,
    bars,exact,agree,trials,prop,poisson};
}

export type S2ApproximateCountsModel="s2ApproximateCountsScale"|"s2ApproximateCountsEdge"|"s2ApproximateCountsRate"|"s2ApproximateCountsTwo"|"s2ApproximateCountsCompare";
export function approxTrial(model:S2ApproximateCountsModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2ApproximateCountsScale")return approximate("scale",n,i,j);
  if(model==="s2ApproximateCountsEdge")return approximate("edge",n,i,j);
  if(model==="s2ApproximateCountsRate")return approximate("rate",n,i,j);
  if(model==="s2ApproximateCountsTwo")return approximate("change",n,i,j);
  return approximate("compare",n,i,j);
}

const lab=storyLabs(approxTrial,"Observed count or trial step");
export const s2ApproximateCountsLabs={
  s2ApproximateCountsScale:lab("s2ApproximateCountsScale","Inspect the expected counts","Use probability 0.1","Take a lower tail"),
  s2ApproximateCountsEdge:lab("s2ApproximateCountsEdge","Slide the boundary","Use a lower test","Omit correction"),
  s2ApproximateCountsRate:lab("s2ApproximateCountsRate","Estimate an event tail","Set mean to 100","Investigate a decrease"),
  s2ApproximateCountsTwo:lab("s2ApproximateCountsTwo","Reflect the second tail","Observe fewer successes","Test at 1%"),
  s2ApproximateCountsCompare:lab("s2ApproximateCountsCompare","Check a close result","Reduce mean to 49","Use a 1% test")
};
export const isS2ApproximateCountsModel=(key:string):key is S2ApproximateCountsModel=>Object.hasOwn(s2ApproximateCountsLabs,key);
