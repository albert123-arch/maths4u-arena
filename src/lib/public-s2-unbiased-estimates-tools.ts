import {storyLabs} from "./public-fm-story";
const fmt=(x:number)=>String(Number(x.toFixed(4)));
const sum=(values:number[])=>values.reduce((a,b)=>a+b,0);
const squares=(values:number[])=>sum(values.map(x=>x*x));

function estimates(kind:"mean"|"variance"|"match"|"coding"|"repeat",n:number,i:number,j:number){
  const mean=kind==="mean",spread=kind==="variance",match=kind==="match",coding=kind==="coding",repeat=kind==="repeat";
  const factor=i?3:1,offset=j?100:20,high=i?6:4;
  const coded=[-3,-1,0,2,n-8];
  const samples=Array.from({length:16},(_,idx)=>Array.from({length:4},(_,k)=>idx&(1<<k)?high:0));
  const raw=mean?[3,5,7,9,n]:spread?[2,4,6,8,n]:match?[1,4,5,6,n]:coding?coded.map(y=>offset+factor*y):samples[n%16];
  const x=mean&&i?raw.map(v=>v+5):spread&&i?raw.map(v=>v*2):match&&i?[...raw,7]:raw;
  const size=x.length,total=sum(x),ss=squares(x),centre=total/size;
  const dev=x.map(v=>v-centre),corrected=squares(dev);
  const unbiased=corrected/(size-1),uncorrected=corrected/size;
  const divisor=mean||coding||!j?size-1:size;
  const shown=corrected/divisor;
  const averages=samples.map(a=>sum(a)/4);
  const variances=samples.map((a,k)=>squares(a.map(v=>v-averages[k]))/divisor);
  const expected=sum(variances)/16;
  const title=mean?"Move one observation":spread?"Measure deviations":match?"Match the summary":
    coding?"Decode the sample":"Average the estimates";
  const parameter=repeat?"Sample "+(1+n%16)+" of 16":coding?"Last code "+(n-8):"Last value "+x[size-1];
  const heading=repeat?"Readings "+x.join(", "):coding?"x = "+offset+" + "+factor+"y":match?"n = "+size+" · sum "+total:
    "Mean "+fmt(centre);
  const detail=mean?"Total "+total:spread?"Squared deviations "+fmt(corrected):match?"Sum of x² = "+ss:
    coding?"Mean of y = "+fmt(sum(coded)/size):"Estimate "+fmt(shown);
  const status=mean?(j?"Median "+[...x].sort((a,b)=>a-b)[2]:"Signed distances sum to 0"):
    spread?"Divide by "+divisor+" → "+fmt(shown):match?(j?"Biased rule":"Unbiased rule"):
    coding?"Variance estimate "+fmt(unbiased):"Average "+fmt(expected)+" · true "+high**2/4;
  const formula=mean?"\\bar x=\\frac{\\sum x}{n}":coding?"s_x^2="+factor**2+"s_y^2":
    repeat?"E(\\widehat{V})="+fmt(expected):"\\widehat{V}=\\frac{\\sum x^2-(\\sum x)^2/n}{"+divisor+"}";
  const guide=mean?"Move one value. The dashed line follows the mean and the dots show individual observations. Shift the whole sample by 5 or compare with the median.":
    spread?"Each bar is a squared distance from the sample mean. Move the final observation, double all values and change the divisor. Compare the estimates.":
    match?"Use the summaries to predict the unbiased variance. Match your result with the displayed card, then change its divisor. Reveal the raw values in Check values.":
    coding?"The five codes are −3, −1, 0, 2 and your slider value. The dots show decoded readings with their mean dashed. Change the scale or shift and track the variance.":
    "Each of four independent draws gives zero or "+high+" with equal chance. Each bar shows the variance estimate for one of 16 equally likely samples. The line is the population variance. Switch the divisor and compare the average of all bars.";
  const tip=mean?"A constant added to every observation moves the mean by that constant and leaves every deviation unchanged.":
    coding?"Decode the mean with both scale and shift. Decode variance using only the square of the scale.":
    repeat?"Unbiased means correct on average across samples. A particular sample can still give an estimate of zero.":
    "The corrected sum of squares divides by n − 1 for the unbiased estimate of the population variance.";
  const rows=repeat?samples.map((a,k)=>[a.join(", "),fmt(variances[k])]):
    x.map((v,k)=>[String(v),coding?String(coded[k]):fmt(dev[k]),fmt(dev[k]**2)]);
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  return {kind,title,formula,parameter,guide,tip,report,rows,columns:repeat?["Readings","Estimate"]:["Value",coding?"Code":"Deviation","Squared deviation"],
    caption:repeat?"All ordered samples":"Values and squared deviations",heading,detail,status,x,size,total,ss,centre,
    dev,corrected,unbiased,uncorrected,divisor,shown,variances,expected,coded,factor,offset,high,index:n%16};
}

export type S2UnbiasedModel="s2UnbiasedMove"|"s2UnbiasedSquares"|"s2UnbiasedCards"|"s2UnbiasedCoding"|"s2UnbiasedAll";
export function estimateTrial(model:S2UnbiasedModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2UnbiasedMove")return estimates("mean",n,i,j);
  if(model==="s2UnbiasedSquares")return estimates("variance",n,i,j);
  if(model==="s2UnbiasedCards")return estimates("match",n,i,j);
  if(model==="s2UnbiasedCoding")return estimates("coding",n,i,j);
  return estimates("repeat",n,i,j);
}

const lab=storyLabs(estimateTrial,"Sample step");
export const s2UnbiasedLabs={
  s2UnbiasedMove:lab("s2UnbiasedMove","Move a sample point","Add 5 to all values","Compare the median"),
  s2UnbiasedSquares:lab("s2UnbiasedSquares","Plot squared deviations","Double all readings","Divide by n"),
  s2UnbiasedCards:lab("s2UnbiasedCards","Match a summary card","Include a sixth value","Use the biased rule"),
  s2UnbiasedCoding:lab("s2UnbiasedCoding","Change the coding","Triple the scale","Raise the offset to 100"),
  s2UnbiasedAll:lab("s2UnbiasedAll","Compare all ordered samples","Set the higher value to 6","Use divisor 4")
};
export const isS2UnbiasedModel=(key:string):key is S2UnbiasedModel=>Object.hasOwn(s2UnbiasedLabs,key);
