import type {Activity} from "./public-activities";
import {moments,codeLabel as f} from "./public-s1-coding-tools";

export type S1VariationModel="s1SameCentre"|"s1RangeEnds"|"s1OrderedHalves"|"s1SquaredDistances"|"s1BestReference";
const samples=[[1,2,3,4,5,6,7,8],[0,2,4,4,4,6,8],[2,4,6,8]];
function median(data:number[]){
  const n=data.length;
  return (data[Math.floor((n-1)/2)]+data[Math.floor(n/2)])/2;
}
export function variationTrial(model:S1VariationModel,[step,k,c,view]:number[]){
  const same=model==="s1SameCentre",ends=model==="s1RangeEnds",halves=model==="s1OrderedHalves",
    squared=model==="s1SquaredDistances",best=model==="s1BestReference";
  const original=samples[k-1],centre=k+6,index=c?original.length-1:0;
  const symmetric=(d:number)=>[centre-d,centre-d,centre+d,centre+d];
  const fixed=symmetric(c);
  const raw=same?symmetric(step):best?[...original]:original.map((x,i)=>i===index?step:x);
  const values=[...raw].sort((a,b)=>a-b),stats=moments(values);
  const {n,mean,variance,sd,sum,squares}=stats,h=Math.floor(n/2);
  const lower=values.slice(0,h),upper=values.slice(-h);
  const q1=median(lower),q2=median(values),q3=median(upper),iqr=q3-q1;
  const min=values[0],max=values[n-1],range=max-min;
  const distance=(a:number)=>values.reduce((s,x)=>s+(x-a)**2,0);
  const centred=distance(mean),trial=distance(step),penalty=n*(step-mean)**2;
  const title=same?"Two groups with the same mean":ends?"Move one extreme":halves?"Split the ordered readings":
    squared?"Square the distances":"Find the best reference";
  const caption=same?"Distance from centre · "+step:best?"Reference · "+step:"Replacement · "+step;
  const report=same?"Shared mean "+centre+". SD of A "+c+". SD of B "+step+".":
    ends?"Minimum "+min+". Maximum "+max+". Range "+range+". IQR "+iqr+".":
    halves?"Lower quartile "+q1+". Median "+q2+". Upper quartile "+q3+".":
    squared?"Centred total ≈ "+f(centred)+". Variance ≈ "+f(variance)+". SD ≈ "+f(sd)+".":
    "Total "+trial+". Minimum ≈ "+f(centred)+". Extra ≈ "+f(penalty)+".";
  const formula=same?"\\sigma_B=\\sqrt{\\frac{4("+step+")^2}{4}}="+step:
    ends?max+"-"+min+"="+range:halves?"Q_3-Q_1="+q3+"-"+q1+"="+iqr:
    squared?"\\sigma^2=\\frac{"+squares+"}{"+n+"}-\\left(\\frac{"+sum+"}{"+n+"}\\right)^2":
    c?"\\sum(x-"+step+")^2="+trial:
    "\\sum(x-\\bar x)^2="+squares+"-\\frac{"+sum+"^2}{"+n+"}";
  const hint=same?"Both pairs move the same distance either side of the mean. All four squared distances in each group are equal.":
    ends?"A moved reading can pass other values. Reorder before deciding which two now set the range.":
    halves?"Omit the middle position only when the count is odd. Keep the other copies of a repeated median.":
    squared?"The bars represent squared distances from the mean. Divide their total by the count, then take the square root for SD.":
    "The lowest point occurs at the exact mean. A slider restricted to integers may miss that point. The excess equals the count times the squared distance from the mean.";
  return {step,k,c,view,same,ends,halves,squared,best,fixed,centre,raw,values,stats,n,h,mean,variance,sd,sum,squares,
    lower,upper,q1,q2,q3,iqr,min,max,range,distance,centred,trial,penalty,title,caption,report,formula,hint};
}
function lab(title:string,model:S1VariationModel,main:Activity["fields"][number],control:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[main,["Sample",1,3,1],control,["View",0,2,1]],guide,result:v=>variationTrial(model,v).report};
}
export const s1VariationLabs:Record<S1VariationModel,Activity>={
  s1SameCentre:lab("Hold the mean fixed","s1SameCentre",["Distance B",0,6,1],["Distance A",0,5,1],[
    "Compare the two means.","Move B outwards in equal pairs.","Set the distance to zero and explain the SD."
  ]),
  s1RangeEnds:lab("Track the extremes","s1RangeEnds",["Reading",0,16,1],["Edit last",0,1,1],[
    "Change the last reading.","Find a change affecting only one of the two spans.","Switch ends and reorder the observations."
  ]),
  s1OrderedHalves:lab("Locate both quartiles","s1OrderedHalves",["Reading",0,16,1],["Edit last",0,1,1],[
    "Read every observation in order.","Compare even and odd sample sizes.","Move one value through the middle."
  ]),
  s1SquaredDistances:lab("Measure each contribution","s1SquaredDistances",["Reading",0,16,1],["Edit last",0,1,1],[
    "Estimate the centre of the readings.","Watch all the bars as one entry moves.","Compare the two methods of finding variance."
  ]),
  s1BestReference:lab("Choose a reference","s1BestReference",["Reference",0,16,1],["Trial formula",0,1,1],[
    "Trace the total about a trial reference.","Find two equally good integer references.","Compare with the total about the exact mean."
  ])
};
export const isS1VariationModel=(key:string):key is S1VariationModel=>Object.hasOwn(s1VariationLabs,key);
