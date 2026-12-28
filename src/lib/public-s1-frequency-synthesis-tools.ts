import type {Activity} from "./public-activities";
import {codeLabel as f,moments} from "./public-s1-coding-tools";

export type S1FrequencySynthesisModel="s1WeightSquares"|"s1AreaWeights"|"s1TailRank"|"s1HiddenClass"|"s1MissingRows";
const expand=(xs:number[],fs:number[])=>xs.flatMap((x,i)=>Array<number>(fs[i]).fill(x));
export function frequencySynthesisTrial(model:S1FrequencySynthesisModel,[step,k,c,view]:number[]){
  const exact=model==="s1WeightSquares",area=model==="s1AreaWeights",tail=model==="s1TailRank",
    hidden=model==="s1HiddenClass",missing=model==="s1MissingRows";
  const edges=[0,4,10,20],width=[4,6,10];
  const xs=exact?[2*k,2*k+3,2*k+6]:[2,7,15];
  const fs=exact?[2,step,2+c]:area?[4*k,2*step,4*c]:[[8,12,20],[4,24,12],[16,6,18]][k-1];
  const density=fs.map((x,i)=>x/width[i]);
  const totals=moments(expand(xs,fs)),cum=[0,fs[0],fs[0]+fs[1],totals.n];
  const rank=tail?(c?40-step:step):20;
  const i=rank<=cum[1]?0:rank<=cum[2]?1:2;
  const part=(rank-cum[i])/fs[i],value=edges[i]+part*width[i];
  const pairs=[k,4-k],centres=[4,12];
  const mid=moments(expand(centres,pairs.map(x=>2*x)));
  const shift=hidden?step:0;
  const actual=expand(centres,pairs).flatMap(m=>{
    const z=m+(m===4?1:-1)*(c===1?shift:-shift);
    return c?[z,z]:[m-shift,m+shift];
  });
  const raw=moments(actual);
  const trial=missing?step:0,mult=missing?c:1;
  const rows=(x:number)=>moments(expand([2,6,x,12-x],[3,3,mult,mult]));
  const target=rows(6-k),attempt=rows(trial),gap=attempt.squares-target.squares;
  const title=exact?"Weight each square":area?"From area to a weight":tail?"From a tail to a cutoff":
    hidden?"Move values inside their classes":"Recover two repeated readings";
  const caption=exact?"Middle frequency · "+step:area?"Middle frequency · "+2*step:
    tail?(c?"Count above · ":"Count below · ")+step:hidden?"Move by · "+step:"Smaller reading · "+step;
  const report=exact?"Sum "+totals.sum+". Square-sum "+totals.squares+". Variance ≈ "+f(totals.variance)+".":
    area?"Count "+totals.n+". Estimated mean ≈ "+f(totals.mean)+". Estimated variance ≈ "+f(totals.variance)+".":
    tail?"Cumulative count "+rank+". Estimated cutoff ≈ "+f(value)+".":hidden?
    "Midpoint variance "+mid.variance+". Actual variance "+raw.variance+".":
    "Trial pair "+trial+" and "+(12-trial)+". "+(gap===0?"Both totals agree.":"Square-sum "+Math.abs(gap)+(gap>0?" too high.":" too low."));
  const formula=exact||area?"\\sigma^2"+(area?"\\approx ":"=")+"\\frac{"+totals.squares+"}{"+totals.n+"}-\\left(\\frac{"+totals.sum+"}{"+totals.n+"}\\right)^2":
    tail?"\\hat{x}="+edges[i]+"+\\frac{"+rank+"-"+cum[i]+"}{"+fs[i]+"}\\times "+width[i]:
    hidden?"v_{raw}=\\frac{"+raw.squares+"}{8}-\\left(\\frac{"+raw.sum+"}{8}\\right)^2":
    "T=120+"+mult+"("+trial+"^2+"+(12-trial)+"^2)="+attempt.squares;
  const hint=exact?"Multiply each squared value by its count. Increasing the central count can lower the spread even when the square-sum rises.":
    area?"Read the frequency from width times density. Give each observation its class midpoint. The two moment totals then describe a model of the data.":
    tail?"For a count above the cutoff, subtract from 40 first. Read across to the line, then down. Between boundaries this assumes a uniform spread.":
    hidden?"Each pair starts at a midpoint. Move its members in opposite directions, or move each whole class towards or away from 8. The grouped table stays fixed.":
    "Three copies of 2 and three of 6 contribute 24 and 120. The two hidden readings occur equally often. Their sum is 12. Now test their squares.";
  return {exact,area,tail,hidden,missing,step,k,c,view,edges,width,xs,fs,density,totals,cum,rank,i,part,value,
    mid,actual,raw,trial,mult,target,attempt,gap,title,caption,report,formula,hint};
}
function lab(title:string,model:S1FrequencySynthesisModel,main:Activity["fields"][number],control:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[main,["Sample",1,3,1],control,["View",0,2,1]],guide,result:v=>frequencySynthesisTrial(model,v).report};
}
export const s1FrequencySynthesisLabs:Record<S1FrequencySynthesisModel,Activity>={
  s1WeightSquares:lab("Trace both totals","s1WeightSquares",["Middle count",0,12,1],["Extra high values",0,3,1],[
    "Remove the middle group.","Add central readings one by one.","Add a high reading and compare the change in centre and spread."
  ]),
  s1AreaWeights:lab("Weigh histogram bars","s1AreaWeights",["Middle pairs",1,10,1],["Last groups of four",1,5,1],[
    "Read the three widths and heights.","Recover the count in each bar.","Change the widest bar and predict the new mean."
  ]),
  s1TailRank:lab("Trace a tail count","s1TailRank",["Tail count",1,39,1],["Use upper tail",0,1,1],[
    "Set a count below the cutoff.","Change to the same count above.","Find the count for which both readings agree."
  ]),
  s1HiddenClass:lab("Test a midpoint estimate","s1HiddenClass",["Movement",0,3,1],["Pattern",0,2,1],[
    "Place every dot at its class midpoint.","Separate the two dots in each pair.","Move whole groups inwards and outwards without crossing a boundary."
  ]),
  s1MissingRows:lab("Fill a damaged table","s1MissingRows",["First value",0,6,1],["Copies per value",1,3,1],[
    "Check how many readings are missing.","Hold the sum fixed as you vary the smaller reading.","Match the square-sum as well."
  ])
};
export const isS1FrequencySynthesisModel=(key:string):key is S1FrequencySynthesisModel=>Object.hasOwn(s1FrequencySynthesisLabs,key);
