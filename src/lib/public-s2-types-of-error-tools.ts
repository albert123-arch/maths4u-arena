import {storyLabs} from "./public-fm-story";
import {decimal,chanceText as fmt} from "./public-s2-normal-test";
import {binomialMasses} from "./public-s2-binomial";
import {poissonMasses,risk,inRegion} from "./public-s2-discrete-test";

function classify(kind:"grid"|"alarm"|"miss"|"quiet"|"policy",n:number,i:number,j:number){
  const grid=kind==="grid",alarm=kind==="alarm",miss=kind==="miss",quiet=kind==="quiet",policy=kind==="policy";
  const nullValue=quiet?6:.25;
  const other=quiet?2:miss&&i?.6:policy&&i?.4:.5;
  const right=quiet?Infinity:policy?n:8+(grid?j:alarm?i:miss?j:0);
  const left=quiet?1+j:-1;
  const dist=(v:number)=>quiet?poissonMasses(v):binomialMasses(16,v);
  const reference=dist(nullValue),alternative=dist(other);
  const alpha=risk(reference,left,right),beta=1-risk(alternative,left,right);
  const isNull=alarm||((quiet||grid)&&!i);
  const correct=alarm&&!!j;
  const bars=isNull?reference:alternative;
  const reject=inRegion(n,left,right);
  const error=isNull?reject?"Type I":"Correct":reject?"Correct":"Type II";
  const accept=isNull?correct:true;
  const area=isNull?correct?1-alpha:alpha:beta;
  const title=grid?"Match truth and decision":alarm?"Measure a false alarm":miss?"Find a missed increase":
    quiet?"Reverse the direction":"Balance two risks";
  const parameter=policy?"First rejecting count "+n:"Observed count "+n;
  const rule=quiet?"X ≤ "+left:"X ≥ "+right;
  const truth=(quiet?"λ":"p")+" = "+(isNull?nullValue:other);
  const heading=policy?"Reject for "+rule:truth+" · Reject for "+rule;
  const decision=reject?"Reject H₀":"Do not reject H₀";
  const detail=grid?"Observed X = "+n:policy?"p₀ = 0.25 · p₁ = "+other:
    (correct?"Correct area ":isNull?"Type I area ":"Type II area ")+fmt(area);
  const status=policy?(j?"Expected errors per 1000":"Conditional probabilities"):decision+" · "+error;
  const formula=quiet?"H_0:\\lambda=6,\\quad H_1:\\lambda<6":"H_0:p=0.25,\\quad H_1:p>0.25";
  const guide=grid?"Inspect 16 parcels. The null damage probability is 0.25. Move the damage count across the rejection boundary. Change the true probability while keeping the same observation. Follow the highlighted cell.":
    alarm?"The damage probability really is 0.25. Underlines mark false alarms, or their complement if selected. Move the observed count and compare the decision with the long-run risk.":
    miss?"The damage probability has risen. Underlines show counts that miss the increase. Move the observed count, then change the true probability or the rejection rule.":
    quiet?"A maintenance team tests for fewer breakdowns. The daily count is Poisson. Switch between a true mean of 6 and a reduced mean of 2. Underlines show the error event for the active model.":
    "Move the threshold for 16 independent parcels. Compare false alarms under the null and missed increases under the alternative. Switch to expected counts for two separate groups of 1000 inspections.";
  const tip=grid?"A rejection alone does not identify an error. Compare the decision with the assumed truth in that row.":
    policy?"The bars use different underlying probabilities. Their lengths need not add to one.":
    "The triangle marks one observation. The error probability sums all the relevant counts, including any beyond the plotted range.";
  const rows=[["Reject for",rule],["Null parameter",String(nullValue)],["Alternative used",String(other)],
    ["Type I probability",fmt(alpha)],["Type II probability",fmt(beta)]];
  const amounts=[alpha,beta].map(x=>j?decimal(1000*x):fmt(x));
  if(policy)rows.push(["Expected false alarms in 1000",decimal(1000*alpha)],["Expected misses in 1000",decimal(1000*beta)]);
  else rows.push(["True parameter",truth],["Observation",String(n)],["Decision",decision],["Outcome",error]);
  if(!grid&&!policy)rows.push(["Underlined area",fmt(area)]);
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  return {kind,title,formula,guide,tip,report,parameter,heading,detail,status,rows,columns:["Item","Value"],
    caption:"Decision and conditional probabilities",bars,left,right,obs:n,last:quiet?20:16,accept,
    alpha,beta,area,amounts,reject,isNull,error,reference,alternative,other,nullValue};
}

export type S2ErrorTypesModel="s2ErrorTypesGrid"|"s2ErrorTypesAlarm"|"s2ErrorTypesMiss"|"s2ErrorTypesRate"|"s2ErrorTypesBalance";
export function errorTypeTrial(model:S2ErrorTypesModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2ErrorTypesGrid")return classify("grid",n,i,j);
  if(model==="s2ErrorTypesAlarm")return classify("alarm",n,i,j);
  if(model==="s2ErrorTypesMiss")return classify("miss",n,i,j);
  if(model==="s2ErrorTypesRate")return classify("quiet",n,i,j);
  return classify("policy",n,i,j);
}

const lab=storyLabs(errorTypeTrial,"Count or threshold");
export const s2ErrorTypesLabs={
  s2ErrorTypesGrid:lab("s2ErrorTypesGrid","Follow a decision","Set true p to 0.5","Reject from nine"),
  s2ErrorTypesAlarm:lab("s2ErrorTypesAlarm","Identify false alarms","Raise the cutoff to nine","Mark correct decisions"),
  s2ErrorTypesMiss:lab("s2ErrorTypesMiss","Identify missed changes","Set true p to 0.6","Move the cutoff to nine"),
  s2ErrorTypesRate:lab("s2ErrorTypesRate","Inspect a lower rule","Reduce true mean to two","Reject through two"),
  s2ErrorTypesBalance:lab("s2ErrorTypesBalance","Compare error frequencies","Try true p of 0.4","Use 1000 per group")
};
export const isS2ErrorTypesModel=(key:string):key is S2ErrorTypesModel=>Object.hasOwn(s2ErrorTypesLabs,key);
