import {storyLabs} from "./public-fm-story";
import {binomialMasses} from "./public-s2-binomial";
const fmt=(x:number)=>String(Number(x.toFixed(3)));
const ids=Array.from({length:24},(_,k)=>k+1);
const average=(a:number[])=>a.reduce((s,v)=>s+v,0)/a.length;

function survey(kind:"coverage"|"response"|"tickets"|"pattern"|"precision",n:number,i:number,j:number){
  const frame=kind==="coverage",replies=kind==="response",tickets=kind==="tickets",pattern=kind==="pattern";
  const start=n%6,step=j?3:6;
  const ordered=i?[19,3,5,15,14,17,1,24,7,13,6,22,4,12,16,21,10,11,18,2,23,9,20,8]:ids;
  const values=frame?ids.map(x=>x>18?(j?2:22):10):
    replies?ids.map(x=>(x>12)!==Boolean(j)?24:12):
    pattern?ordered.map(x=>x%6===0?30:12):ids.slice(0,12).map(x=>x<=6?10:20);
  const labels=values.map(String),target=average(values);
  const order=i?ids.map((_,k)=>1+(k%2)*12+Math.floor(k/2)):ids;
  const copies=j?3:2;
  const rowsOfIds=ids.slice(0,12).flatMap(x=>Array<number>((x<=6)===Boolean(i)?copies:1).fill(x));
  const eligible=frame?(i?ids:ids.slice(0,18)):tickets?rowsOfIds:ids.slice(0,values.length);
  const listMean=average(eligible.map(x=>values[x-1]));
  const picks=frame?eligible.slice(0,n+2):replies?order.slice(0,n+8):
    tickets?rowsOfIds.slice(0,n+1):pattern?ids.filter(x=>(x-1)%step===start%step):[];
  const excluded=frame&&!i?ids.slice(18):replies?ids.filter(v=>!picks.includes(v)):[];
  const estimate=picks.length?average(picks.map(x=>values[x-1])):0;
  const p=i?(j?.75:.25):.5;
  const cases=Array.from({length:17},(_,k)=>{
    const size=k+1,masses=binomialMasses(size,p);
    const centre=masses.reduce((s,f,r)=>s+f*r/size,0);
    const spread=Math.sqrt(masses.reduce((s,f,r)=>s+f*(r/size-centre)**2,0));
    return {size,centre,spread};
  });
  const series=cases.map(r=>r.centre),other=cases.map(r=>r.spread);
  const title=frame?"Audit the list":replies?"Follow up replies":tickets?"Count repeated entries":
    pattern?"Spot a repeating pattern":"Bias and spread";
  const parameter=frame?"Read first "+picks.length:replies?"Replies "+picks.length:tickets?"Read "+picks.length+" rows":
    pattern?"First position "+(1+start%step):"Sample size "+(n+1);
  const heading=frame?"List mean "+fmt(listMean):replies?"Reply mean "+fmt(estimate):
    tickets?"Mean over all rows "+fmt(listMean):pattern?"Sample mean "+fmt(estimate):"Mean proportion "+fmt(series[n]);
  const detail=frame?"First items mean "+fmt(estimate):replies?"Missing "+excluded.length:
    tickets?"Total list rows "+rowsOfIds.length:pattern?"Every "+(j?"third":"sixth")+" item":"Spread "+fmt(other[n]);
  const status=kind==="precision"?"Target 0.5 · bias "+fmt(p-.5):"Population mean "+fmt(target);
  const formula=frame?"\\text{List mean}-\\mu="+fmt(listMean-target):replies?"\\text{Response fraction}="+picks.length+"/24":
    tickets?"P(\\text{unit 1})="+(i?copies:1)+"/"+rowsOfIds.length:pattern?"n=24/"+step:
    "P(\\text{yes on a draw})="+p;
  const guide=frame?"The 24 circles show true values. Read the list in order. Crossed units are absent. Compare the mean of the first items with the mean of the entire list and the population.":
    replies?"Invite all 24 people. Read replies in order. Crossed people have yet to reply. Change the response order and see how the reported mean changes as replies arrive.":
    tickets?"Each circle is one person. Scan the list in order. A double ring indicates more than one row for a person. Compare a random row with a random person using the table.":
    pattern?"Move the starting position, take equally spaced readings and compare the sample with the population. Try a shuffled order. Starts cycle when the spacing is reached.":
    "The target is 50% yes. Take independent draws with replacement. The solid line is the average sample proportion and the broken line its standard deviation over all outcomes. Switch to an unrepresentative list and vary the size.";
  const tip=frame?"A random draw from an incomplete list targets its list mean. Checking only the first items can introduce a second problem.":
    replies?"If response depends on the value being measured, even a random invitation list can produce an unrepresentative set of replies.":
    tickets?"Each row has the same chance on a single draw. People listed repeatedly have more chances than those listed once.":
    pattern?"A random start can still leave one sample far from the target when spacing matches a cycle.":
    "The spread can fall while the average remains on the wrong side of the target. Changing direction has an effect only with an unrepresentative list.";
  const rows=tickets?values.map((v,k)=>["Person "+(k+1),String(v),rowsOfIds.filter(x=>x===k+1).length+"/"+rowsOfIds.length]):
    kind==="precision"?[["Target","0.5"],["Chance on list",fmt(p)],["Sample size",String(n+1)],["Mean",fmt(series[n])],["SD",fmt(other[n])]]:
    [["Population mean",fmt(target)],["Observations",String(picks.length)],["Observed mean",fmt(estimate)],
      ["Difference",fmt(estimate-target)],...(frame?[["List mean",fmt(listMean)]]:[])];
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  return {kind,title,parameter,formula,guide,tip,report,rows,columns:tickets?["Unit","Value","Chance"]:["Measure","Value"],
    caption:tickets?"Chance on a single row draw":"Survey results",labels,picks,excluded,heading,detail,status,
    series,other,values,estimate,listMean,target,eligible,p};
}

export type S2SurveyBiasModel="s2SurveyBiasCoverage"|"s2SurveyBiasResponse"|"s2SurveyBiasTickets"|"s2SurveyBiasPattern"|"s2SurveyBiasPrecision";
export function surveyTrial(model:S2SurveyBiasModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2SurveyBiasCoverage")return survey("coverage",n,i,j);
  if(model==="s2SurveyBiasResponse")return survey("response",n,i,j);
  if(model==="s2SurveyBiasTickets")return survey("tickets",n,i,j);
  if(model==="s2SurveyBiasPattern")return survey("pattern",n,i,j);
  return survey("precision",n,i,j);
}

const lab=storyLabs(surveyTrial,"Investigation step");
export const s2SurveyBiasLabs={
  s2SurveyBiasCoverage:lab("s2SurveyBiasCoverage","Check who is left out","Restore the last six","Give missing units lower values"),
  s2SurveyBiasResponse:lab("s2SurveyBiasResponse","Check non-response","Alternate the groups","Reverse the two values"),
  s2SurveyBiasTickets:lab("s2SurveyBiasTickets","Compare people with rows","Repeat lower values","Use three copies"),
  s2SurveyBiasPattern:lab("s2SurveyBiasPattern","Try a regular interval","Shuffle the values","Take every third item"),
  s2SurveyBiasPrecision:lab("s2SurveyBiasPrecision","Check if size removes bias","Use a skewed list","Reverse the skew")
};
export const isS2SurveyBiasModel=(key:string):key is S2SurveyBiasModel=>Object.hasOwn(s2SurveyBiasLabs,key);
