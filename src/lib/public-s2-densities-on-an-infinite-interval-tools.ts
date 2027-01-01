import {storyLabs} from "./public-fm-story";
const fmt=(x:number)=>String(Number(x.toFixed(5)));
function infinite(kind:"limit"|"tails"|"percentile"|"moment"|"decay",n:number,i:number,j:number){
  const limit=kind==="limit",tails=kind==="tails",quantile=kind==="percentile",moment=kind==="moment",decay=kind==="decay";
  const from=decay?0:limit&&j?2:1;
  const power=moment?(i?2:3):limit?(i?2:1):tails?(i?3:2):i?2:1;
  const weight=moment?1+j:0,rate=i?2:1;
  const constant=power*from**power;
  const target=(10+5*n)/100;
  const cut=quantile?(1-target)**(-1/power):decay?n/4:from+n/4;
  const upper=cut+(j?2:1);
  const to=quantile?(i?4:11):tails?8:decay?5:from+5;
  const value=(x:number)=>decay?rate*Math.exp(-rate*x):constant/x**(power+1-weight);
  const tail=(x:number)=>decay?Math.exp(-rate*x):(from/x)**power;
  const left=1-tail(cut),right=tail(cut),interval=right-tail(upper);
  const exponent=power-weight;
  const partial=exponent===0?constant*Math.log(cut):constant*(1-cut**(-exponent))/exponent;
  const whole=exponent===0?null:constant/exponent;
  const focus=moment?partial:tails?interval:!limit&&j?right:left;
  const windows:[number,number][]=tails?[[cut,upper]]:!moment&&!limit&&j?[[cut,to]]:[[from,cut]];
  const title=limit?"Move the upper limit":tails?"Subtract two tails":quantile?"Place a percentile":
    moment?"Test a moment integral":"Explore exponential decay";
  const formula=decay?"f(x)="+(i?"2e^{-2x}":"e^{-x}")+"\\quad(x\\ge 0)":
    (moment?(j?"x^2":"x"):"")+"f(x)=\\frac{"+constant+"}{x"+(exponent?"^{"+(1+exponent)+"}":"")+"}\\quad(x\\ge "+from+")";
  const parameter=quantile?"Percentile "+Math.round(100*target):tails?"Lower cut "+fmt(cut):"Cut "+fmt(cut);
  const heading=limit?"Area so far "+fmt(left):tails?"Between "+fmt(cut)+" and "+fmt(upper):
    quantile?"Cut at "+fmt(cut):moment?(j?"Second moment":"Mean integral"):"Rate "+rate;
  const detail=limit?"Area left out "+fmt(right):tails?"Probability "+fmt(interval):
    quantile?(j?"Right tail ":"Left area ")+fmt(focus):moment?"Integral so far "+fmt(partial):
    (j?"Above cut ":"Below cut ")+fmt(focus);
  const status=moment?(whole===null?"No finite limit":"Limit "+fmt(whole)):
    tails?"Beyond upper cut "+fmt(tail(upper)):quantile&&j||decay&&j?"Tail extends past arrow":"Beyond arrow "+fmt(tail(to));
  const guide=limit?"Increase the cutoff and compare the two areas. Change the lower endpoint or the power. Only the limit captures all the probability.":
    tails?"Drag both boundaries together and change the width. Read the two tail areas from the table. Their difference is the shaded probability.":
    quantile?"Select a percentile. Find the cut that leaves the requested percentage below it. Show the complementary tail, including the part beyond the arrow.":
    moment?"Start with density "+(i?"2/x³":"3/x⁴")+" from 1 onwards. The plotted curve is weighted by x or x squared. Watch the partial moment as the upper bound grows.":
    "Move the time threshold on a density that starts at zero. Compare the probabilities above and below it. The reported upper tail includes the part past the arrow.";
  const tip=moment?"After weighting, a multiple of 1/x has a logarithmic integral with no finite upper limit. Higher inverse powers converge.":
    quantile?"For a left area p, solve for a right area of 1 − p.":
    tails?"The smaller tail beyond the upper boundary is already included in the larger one.":
    decay?"The rate multiplies both the height and the exponent, so each curve has total area one.":
    "The missing area is the lower endpoint divided by the cut, raised to the power in the tail formula.";
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  const rows=moment?[["Density",i?"2/x³":"3/x⁴"],["Upper bound",fmt(cut)],["Partial moment",fmt(partial)],
    ["Limit",whole===null?"No finite value":fmt(whole)]]:
    [["Cut",fmt(cut)],["Below cut",fmt(left)],["Above cut",fmt(right)],
      ...(tails?[["Above second cut",fmt(tail(upper))],["Between cuts",fmt(interval)]]:[["Beyond arrow",fmt(tail(to))]])];
  return {kind,title,formula,guide,tip,report,rows,columns:["Measure","Value"],caption:moment?"Weighted integral":"Areas on the half-line",
    from,to,value,windows,parameter,heading,detail,status,marker:cut,second:tails?upper:undefined,cut,upper,
    left,right,interval,focus,whole,partial,weight,power,target,rate,tail};
}

export type S2InfiniteIntervalModel="s2InfiniteIntervalLimit"|"s2InfiniteIntervalTails"|"s2InfiniteIntervalQuantile"|"s2InfiniteIntervalMoment"|"s2InfiniteIntervalDecay";
export function infiniteTrial(model:S2InfiniteIntervalModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2InfiniteIntervalLimit")return infinite("limit",n,i,j);
  if(model==="s2InfiniteIntervalTails")return infinite("tails",n,i,j);
  if(model==="s2InfiniteIntervalQuantile")return infinite("percentile",n,i,j);
  if(model==="s2InfiniteIntervalMoment")return infinite("moment",n,i,j);
  return infinite("decay",n,i,j);
}

const lab=storyLabs(infiniteTrial,"Experiment step");
export const s2InfiniteIntervalLabs={
  s2InfiniteIntervalLimit:lab("s2InfiniteIntervalLimit","Account for the missing area","Use inverse cubes","Start at 2"),
  s2InfiniteIntervalTails:lab("s2InfiniteIntervalTails","Find an interval by subtraction","Use inverse fourth powers","Double the width"),
  s2InfiniteIntervalQuantile:lab("s2InfiniteIntervalQuantile","Locate a percentile by area","Use inverse cubes","Shade the upper tail"),
  s2InfiniteIntervalMoment:lab("s2InfiniteIntervalMoment","Investigate finite moments","Use a heavier tail","Weight by x squared"),
  s2InfiniteIntervalDecay:lab("s2InfiniteIntervalDecay","Model a waiting time","Double the rate","Show the time above the cut")
};
export const isS2InfiniteIntervalModel=(key:string):key is S2InfiniteIntervalModel=>Object.hasOwn(s2InfiniteIntervalLabs,key);
