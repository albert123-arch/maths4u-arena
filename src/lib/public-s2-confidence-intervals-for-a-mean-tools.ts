import {storyLabs} from "./public-fm-story";
import {normalQuantile} from "./s1-normal-model";
const fmt=(v:number)=>String(Number(v.toFixed(4)));
const bounds=(centre:number,margin:number)=>({centre,left:centre-margin,right:centre+margin});
const covers=(item:ReturnType<typeof bounds>,target:number)=>item.left<=target&&target<=item.right;
const trialRows=(all:ReturnType<typeof bounds>[],target:number)=>all.map((t,k)=>[String(k+1),
  fmt(t.left)+" to "+fmt(t.right),covers(t,target)?"Yes":"No"]);
function meanCI(kind:"area"|"known"|"estimate"|"coverage"|"width",n:number,i:number,j:number){
  const area=kind==="area",known=kind==="known",estimate=kind==="estimate",coverage=kind==="coverage",width=kind==="width";
  const level=area?(i?83+n:60+2*n)/100:coverage?(i?.99:.9):j?.99:.95;
  const z=normalQuantile((1+level)/2);
  const size=width?(n+4)**2:estimate?(i?100:64):known&&i?36:16;
  const sigma=estimate?4+n/2:width?(i?12:8):8;
  const se=sigma/Math.sqrt(size),margin=z*se;
  const target=50;
  let seed=j?42528:7891;
  const trials=Array.from({length:17},()=>{
    seed=seed*16807%2147483647;
    return bounds(target+normalQuantile(seed/2147483647)*se,margin);
  });
  const intervals=coverage?trials:[bounds(known?46+n/2:50,margin)];
  const index=coverage?n:0,selected=intervals[index],hits=intervals.filter(t=>covers(t,target)).length;
  const minimum=Math.ceil((z*sigma/2)**2);
  const corrected=(size-1)*sigma**2;
  const title=area?"Find the critical value":known?"Slide the sample mean":estimate?"Estimate the spread":
    coverage?"Repeat the interval":"Control the width";
  const parameter=area?"Confidence "+fmt(100*level)+"%":known?"Mean "+fmt(selected.centre):
    estimate?"Sample SD "+sigma:coverage?"Sample "+(n+1):"Sample size "+size;
  const heading=area?"Central area "+fmt(level):coverage?fmt(100*level)+"% · "+hits+" of 17 cover 50":estimate?"Estimated SE "+fmt(se):"Margin "+fmt(margin);
  const detail=area?"Each tail "+fmt((1-level)/2):coverage?fmt(selected.left)+" to "+fmt(selected.right):
    width?fmt(level*100)+"% · width "+fmt(2*margin):"Confidence "+fmt(level*100)+"% · n = "+size;
  const status=area?"Critical z "+fmt(z):coverage?(covers(selected,target)?"Covers 50":"Misses 50"):width?
    (margin<=2?"Width at most 4":"Width exceeds 4"):estimate?"Corrected sum "+fmt(corrected):"Known SD 8";
  const formula=area?"\\Phi(z)="+fmt((1+level)/2):width?"W=2z\\sigma/\\sqrt n":
    estimate?"\\bar x\\pm z\\frac{s}{\\sqrt n}":"\\bar x\\pm z\\frac{\\sigma}{\\sqrt n}";
  const guide=area?"Adjust the central area. Split the rest equally and find the positive critical value. Switch to the tails or explore the higher confidence range.":
    known?"Readings are normal with known SD 8. Move the observed mean, change n or increase confidence. Compare what moves the interval with what changes its width.":
    estimate?"For a large sample with mean 50, change the sample SD s. Compare the corrected sum of squares with the resulting approximate interval. Use s squared equal to that sum divided by n − 1.":
    coverage?"Each horizontal segment comes from a simulated mean of 16 normal observations with population SD 8. The dashed line is the fixed true mean. Select a trial and check whether it covers 50.":
    "Use a known population SD of "+sigma+". Increase n, using square sample sizes on the slider. The goal is a total width at most 4. See the minimum unrestricted integer size in the table.";
  const tip=area?"The left area at the upper cut equals one minus half of the missing probability.":
    coverage?"Confidence describes long-run coverage. A small collection of intervals need not give that exact percentage.":
    estimate?"The population SD is unknown. Using an estimate of it makes this a large-sample approximation.":
    "The margin is half of the width. For fixed confidence and SD, quadrupling n halves the width.";
  const rows=coverage?trialRows(intervals,target):area?[["Central area",fmt(level)],["Each tail",fmt((1-level)/2)],
    ["Left area at z",fmt((1+level)/2)],["Positive z",fmt(z)]]:
    [["Sample size",String(size)],[estimate?"Sample SD":"Population SD",fmt(sigma)],["Critical z",fmt(z)],["SE",fmt(se)],
      ["Margin",fmt(margin)],["Width",fmt(2*margin)],["Lower bound",fmt(selected.left)],["Upper bound",fmt(selected.right)],
      ...(width?[["Minimum n",String(minimum)]]:[])];
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  return {kind,title,parameter,formula,guide,tip,report,rows,columns:coverage?["Trial","Interval","Covers 50"]:["Measure","Value"],
    caption:coverage?"Repeated samples at "+fmt(level*100)+"% confidence":"Interval calculation",heading,detail,status,
    z,level,outside:area&&!!j,intervals,index,from:coverage?34:width?40:estimate?44:40,to:coverage?66:width?60:estimate?56:60,
    target:coverage?target:undefined,size,sigma,se,margin,minimum,hits,corrected};
}

export type S2MeanIntervalsModel="s2MeanIntervalsArea"|"s2MeanIntervalsKnown"|"s2MeanIntervalsSpread"|"s2MeanIntervalsRepeat"|"s2MeanIntervalsWidth";
export function meanIntervalTrial(model:S2MeanIntervalsModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2MeanIntervalsArea")return meanCI("area",n,i,j);
  if(model==="s2MeanIntervalsKnown")return meanCI("known",n,i,j);
  if(model==="s2MeanIntervalsSpread")return meanCI("estimate",n,i,j);
  if(model==="s2MeanIntervalsRepeat")return meanCI("coverage",n,i,j);
  return meanCI("width",n,i,j);
}

const lab=storyLabs(meanIntervalTrial,"Confidence experiment");
export const s2MeanIntervalsLabs={
  s2MeanIntervalsArea:lab("s2MeanIntervalsArea","Convert confidence to z","Use the higher range","Show the two tails"),
  s2MeanIntervalsKnown:lab("s2MeanIntervalsKnown","Vary a known-SD interval","Use 36 observations","Raise confidence to 99%"),
  s2MeanIntervalsSpread:lab("s2MeanIntervalsSpread","Use an estimated SD","Use 100 observations","Switch to 99% confidence"),
  s2MeanIntervalsRepeat:lab("s2MeanIntervalsRepeat","Investigate coverage","Use 99% intervals","Simulate a new set"),
  s2MeanIntervalsWidth:lab("s2MeanIntervalsWidth","Choose a sample size","Use population SD 12","Increase confidence to 99%")
};
export const isS2MeanIntervalsModel=(key:string):key is S2MeanIntervalsModel=>Object.hasOwn(s2MeanIntervalsLabs,key);
