import {storyLabs} from "./public-fm-story";
import {poisson,probabilityLabel as fmt} from "./public-s2-poisson";

// A single event from the repeated source contributes two to the recorded count.
function pairMass(single:number,paired:number,k:number){
  let p=0;
  for(let h=0;2*h<=k;h++)p+=poisson(paired,h)*poisson(single,k-2*h);
  return p;
}
function pool(kind:"total"|"duration"|"given"|"double"|"overlap",n:number,i:number,j:number){
  const total=kind==="total",duration=kind==="duration",given=kind==="given",double=kind==="double",overlap=kind==="overlap";
  const source=i?4:2,shared=overlap?source*n/16:0,k=i?6:4;
  const A=total?(n+1)/4:duration?source/2:given?(n+1)/4:double?(n+1)/8:source;
  const B=total?1+i:duration?(j?6:3)*n/16:given?4.5-A:double?j:source;
  const paired=double?(i?0:A):overlap&&!j?shared:0;
  const single=double?(i?2*A+B:B):overlap?A+B-2*shared+(j?shared:0):A+B;
  const mean=single+2*paired,variance=single+4*paired;
  const ids=Array.from({length:given?k+1:17},(_,r)=>r);
  const bars=ids.map(r=>given?poisson(A,r)*poisson(B,k-r)/poisson(A+B,k):pairMass(single,paired,r));
  const compare=overlap||double?ids.map(r=>poisson(mean,r)):undefined;
  const selected=given?[j?2:0]:total?(j?[0,1,2,3]:[3]):double?[1]:[0];
  const probability=selected.reduce((s,h)=>s+bars[h],0);
  const formula=total?"T=X+Y\\sim\\mathrm{Po}(\\lambda_X+\\lambda_Y)":
    duration?"P(T=0)=e^{-(r_A t_A+r_B t_B)}":
    given?"P(X=r\\mid T=k)=\\frac{P(X=r)P(Y=k-r)}{P(T=k)}":
    double?(i?"T=X_1+X_2":"T=2X")+(j?"+Y":""):j?"T=L+C+R":"T=L+2C+R";
  const title=total?"Pool independent sources":duration?"Use different durations":given?"Split a known total":
    double?"Copy or count twice?":"Count a shared region";
  const guide=total?"X and Y are independent Poisson counts. Change the first mean. Identify the possible contributions to the highlighted total.":
    duration?"Two independent Poisson streams run at "+source+" and "+(j?6:3)+" per hour. Watch A for half an hour and move the duration for B. Each filled length represents an expected count.":
    given?"X and Y are independent Poisson counts with means adding to 4.5. Keep the total count at "+k+". The horizontal axis is X. Adjust its mean to see how this changes the likely split.":
    double?"Change the mean of X. Compare two copies of the same count with two independent counts of that mean. The optional Y is independent with mean 1. Outlines show a Poisson model of matching mean.":
    "Two windows each have mean "+source+". L, C and R are independent Poisson counts for left only, common and right only. Increase the shared fraction. Compare recording C twice with counting it once. Outlines match the mean.";
  const tip=total?"Independence allows you to add Poisson parameters. Different sources can contribute to the same total.":
    duration?"A zero total requires zero from each source. Multiplying their zero probabilities adds the exponents.":
    given?"Each possible split has a joint probability. Divide by the probability of the known total so the bars sum to one.":
    double?"Twice one count has only even values before adding Y. Two independent counts can give an odd sum.":
    "A double count adds four times the common variance. In the union every event contributes once.";
  const event=given?"X = "+selected[0]+" given T = "+k:total&&j?"T ≤ 3":"T = "+selected[0];
  const summary=given?"Means "+A+" and "+B:"Mean "+mean+" · variance "+variance;
  const report=title+" · "+summary+". "+event+". Probability "+fmt(probability)+".";
  const rows=given?bars.map((v,r)=>[String(r),String(k-r),fmt(v)]):
    [[overlap?"Left window":"Mean X",String(A)],[overlap?"Right window":"Mean Y",String(B)],
      ...(overlap?[["Common mean",String(shared)]]:[]),["Total mean",String(mean)],["Variance",String(variance)],[event,fmt(probability)]];
  return {kind,title,guide,formula,tip,report,rows,columns:given?["X","Y","Probability"]:["Measure","Value"],
    caption:given?"Conditional split":"Total count model",A,B,k,shared,paired,single,mean,variance,probability,
    bars,compare,selected,event,summary,minutes:n*60/16};
}

export type S2PoissonTotalsModel="s2PoissonTotalsPool"|"s2PoissonTotalsTime"|"s2PoissonTotalsSplit"|"s2PoissonTotalsPair"|"s2PoissonTotalsCommon";
export function poolTrial(model:S2PoissonTotalsModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2PoissonTotalsPool")return pool("total",n,i,j);
  if(model==="s2PoissonTotalsTime")return pool("duration",n,i,j);
  if(model==="s2PoissonTotalsSplit")return pool("given",n,i,j);
  if(model==="s2PoissonTotalsPair")return pool("double",n,i,j);
  return pool("overlap",n,i,j);
}

const lab=storyLabs(poolTrial,"Source setting");
export const s2PoissonTotalsLabs={
  s2PoissonTotalsPool:lab("s2PoissonTotalsPool","Merge streams","Use mean 2 for Y","Include smaller totals"),
  s2PoissonTotalsTime:lab("s2PoissonTotalsTime","Combine durations","Set A to 4 per hour","Set B to 6 per hour"),
  s2PoissonTotalsSplit:lab("s2PoissonTotalsSplit","Condition on a total","Fix the total at 6","Select two from X"),
  s2PoissonTotalsPair:lab("s2PoissonTotalsPair","Distinguish repeated counts","Use independent copies","Add a third stream"),
  s2PoissonTotalsCommon:lab("s2PoissonTotalsCommon","Check for double counting","Double both window means","Count the union")
};
export const isS2PoissonTotalsModel=(key:string):key is S2PoissonTotalsModel=>Object.hasOwn(s2PoissonTotalsLabs,key);
