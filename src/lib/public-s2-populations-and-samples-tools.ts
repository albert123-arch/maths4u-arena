import {storyLabs} from "./public-fm-story";
const numbers=(count:number)=>Array.from({length:count},(_,i)=>i+1);
const fmt=(x:number)=>String(Number(x.toFixed(3)));
function shuffle(count:number,seed:number){
  const out=numbers(count);
  let state=seed;
  for(let k=count-1;k>0;k--){
    state=state*16807%2147483647;
    const h=Math.floor((k+1)*state/2147483647);
    [out[k],out[h]]=[out[h],out[k]];
  }
  return out;
}
function sampling(kind:"size"|"stream"|"frame"|"mean"|"pairs",n:number,i:number,j:number){
  const size=kind==="size",stream=kind==="stream",frame=kind==="frame",mean=kind==="mean",pairs=kind==="pairs";
  const N=pairs?8:stream&&i||size&&i?18:24;
  const ids=numbers(N);
  const excluded=frame&&i?ids.slice(18):[];
  const M=N-excluded.length;
  const digits=[7,31,7,19,0,3,16,23,29,2,3,11,5,24,9,18,30];
  const selected:number[]=[];
  let reason="";
  for(const x of digits.slice(0,n+1)){
    reason=x<1||x>N?"Outside range":!j&&selected.includes(x)?"Repeat skipped":"Accepted";
    if(reason==="Accepted")selected.push(x);
  }
  const readings=ids.map(x=>j?(x%4===0?40:16):10+x);
  const m=size?n+1:frame?(j?8:4):mean?(i?12:4):2;
  const seed=74371+(size?(j?29:1):n*451);
  const h=n%4;
  const picks=stream?selected:pairs&&i?(j?[2*h+1,2*h+2]:[h+1,h+5]):pairs&&j?shuffle(M,seed+97).slice(0,m):shuffle(M,seed).slice(0,m);
  const labels=(mean?readings:ids).map(x=>String(x));
  const average=(arr:number[])=>arr.reduce((s,k)=>s+readings[k-1],0)/arr.length;
  const pop=average(ids),estimate=average(picks);
  const title=size?"Build a sample":stream?"Read random labels":frame?"Check the list":mean?"Repeat a survey":"Which pairs can occur?";
  const parameter=size?"Sample size "+m:stream?"Stream step "+(n+1)+"":"Trial "+(n+1);
  const pairable=!i||Boolean(j);
  const heading=size?"Population "+N+" · sample "+m:stream?"Label "+String(digits[n]).padStart(2,"0")+" · "+reason:
    frame?"Listed "+M+" of "+N:mean?"Sample mean "+fmt(estimate):"Pair "+picks.join(" and ");
  const detail=size?"Fraction "+fmt(m/N):stream?"Draws kept "+picks.length:frame?"Listed chance "+fmt(m/M):
    mean?"Population mean "+fmt(pop):"Possible pairs "+(i?4:28);
  const status=size?"Outside sample "+(N-m):stream?"Distinct units "+new Set(picks).size:frame?"Unit 24 chance "+fmt(i?0:m/N):
    mean?"Difference "+fmt(estimate-pop):"Chance of pair 1, 2 "+(!i?"1/28":j?"1/4":"0");
  const formula=size?"n/N":stream?"01\\text{ to }"+N:frame?"P(\\text{included if listed})="+m+"/"+M:
    mean?"\\bar x=\\frac{\\sum x}{"+m+"}":"P(\\text{unit 1 selected})=2/8";
  const guide=size?"Reveal the first n labels in a shuffled list. Each ring represents one population member. Shading marks those selected. Compare with a different shuffle.":
    stream?"Read the fixed two-digit stream one label at a time. Reject labels outside the displayed range. With replacement, a double ring means a label has been used again.":
    frame?"Draw from the list of available labels. Crossed units are missing from the list. Change the sample size and compare the chances of unit 1 and unit 24.":
    mean?"Each circle shows a reading. Compare different simulated random samples without replacement from the same population. Switch the population shape and the sample size.":
    "Draw two of eight labels. Compare a shuffle with drawing one of four fixed pairs. Fixed pairs are (1,5), (2,6), (3,7), (4,8), or neighbouring pairs if switched. Trials cycle through the fixed pairs.";
  const tip=size?"The population stays the same as you reveal more of the sample.":
    stream?"Without replacement, ignore repeats of accepted labels. With replacement, count them again.":
    frame?"Increasing the sample size cannot give a missing unit a chance of selection.":
    mean?"The population mean stays fixed for a given population. The sample mean can vary.":
    "Both designs give each unit chance 1/4. A simple random sample of two must also give every pair the same chance.";
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  const rows=stream?digits.slice(0,n+1).map((v,k)=>[String(k+1),String(v).padStart(2,"0"),
    v<1||v>N?"Outside range":!j&&digits.indexOf(v)<k?"Repeat":"Keep"]):
    mean?picks.map(v=>["Unit "+v,labels[v-1]]):pairs?[["Pairs possible",i?"4":"28"],["Unit 1 chance","1/4"],
      ["Pair 1, 2 chance",i?(j?"1/4":"0"):"1/28"]]:
    [["Population",String(N)],["List",String(M)],["Sample size",String(m)],["Unit 1 chance",fmt(m/M)],
      ["Last unit chance",fmt(excluded.length?0:m/N)]];
  return {kind,title,parameter,formula,guide,tip,report,rows,columns:stream?["Step","Label","Decision"]:["Item","Value"],
    caption:stream?"Reading the number stream":"Survey details",labels,picks,excluded,heading,detail,status,
    N,M,estimate,pop,readings,digits,pairable};
}

export type S2PopulationsModel="s2PopulationsSample"|"s2PopulationsLabels"|"s2PopulationsFrame"|"s2PopulationsRepeat"|"s2PopulationsPairs";
export function populationTrial(model:S2PopulationsModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2PopulationsSample")return sampling("size",n,i,j);
  if(model==="s2PopulationsLabels")return sampling("stream",n,i,j);
  if(model==="s2PopulationsFrame")return sampling("frame",n,i,j);
  if(model==="s2PopulationsRepeat")return sampling("mean",n,i,j);
  return sampling("pairs",n,i,j);
}

const lab=storyLabs(populationTrial,"Survey step");
export const s2PopulationsLabs={
  s2PopulationsSample:lab("s2PopulationsSample","Reveal a sample","Use 18 units","Shuffle again"),
  s2PopulationsLabels:lab("s2PopulationsLabels","Process a random stream","Use labels 01 to 18","Allow replacement"),
  s2PopulationsFrame:lab("s2PopulationsFrame","Check the sampling frame","Omit the last six","Select eight units"),
  s2PopulationsRepeat:lab("s2PopulationsRepeat","Compare sample means","Select twelve readings","Use two reading values"),
  s2PopulationsPairs:lab("s2PopulationsPairs","Compare selection rules","Draw one fixed pair","Switch pair layout or shuffle")
};
export const isS2PopulationsModel=(key:string):key is S2PopulationsModel=>Object.hasOwn(s2PopulationsLabs,key);
