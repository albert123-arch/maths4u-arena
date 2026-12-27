import type {Activity} from "./public-activities";
import {normalCdf,normalQuantile} from "./s1-normal-model";

export type S1InverseModel="s1Percentile"|"s1MiddleBand"|"s1RawCut"|"s1RecoverMean"|"s1RecoverSpread"|"s1TwoQuantiles";
type Reading={z:number;x:number};
const scales=[[60,8],[42,5],[90,12],[36,2],[105,4]];
// The fitted cases use the stated scores as given, without rounding a probability twice.
const centres=[[62,8,1.5],[49,4,-1.5],[53,6,.5],[36,10,-.8],[56,5,0]];
const spreads=[[34,46,-1.5],[59,54,.5],[35.5,33,1.25],[54,66,-1.2],[58,52,2],[52,52,0]];
const pairs=[[36,-.5,52,1.5],[40,-1.5,55,1],[54,.5,64,1.75],[60,-1.25,72,1.75],[27,-1.5,43.5,0],[54,-1.2,70.5,.3]];
const tidy=(n:number)=>Number(n.toFixed(8));

export function inverseTrial(model:S1InverseModel,values:number[]){
  const [step,index,side]=values,view=values.at(-1)!;
  const location=model==="s1RecoverMean",spread=model==="s1RecoverSpread",pair=model==="s1TwoQuantiles";
  const centre=model==="s1MiddleBand",raw=model==="s1RawCut";
  const fit=location||spread||pair;
  const target:Reading[]=[];
  let mean=0,sd=1,count=0;
  if(location||spread){
    const cases=location?centres:spreads;
    const [x,known,z]=cases[index-1];
    mean=location?step:known;
    sd=location?known:step;
    count=cases.length;
    target.push({z,x});
  }else if(pair){
    const [x1,z1,x2,z2]=pairs[index-1];
    sd=step;
    mean=tidy(x1-sd*z1);
    target.push({z:z1,x:x1},{z:z2,x:x2});
    count=pairs.length;
  }else if(raw){
    [mean,sd]=scales[index-1];
    count=scales.length;
  }
  const right=raw?side===1:model==="s1Percentile"&&index===1;
  const area=step/20,left=fit?normalCdf(target.at(-1)!.z):centre?(1+area)/2:right?1-area:area;
  const z=fit?target.at(-1)!.z:normalQuantile(left);
  const x=mean+sd*z;
  const predicted=target.map(t=>tidy(mean+sd*t.z));
  const match=fit&&target.every((t,i)=>predicted[i]===t.x);
  const boundaries=fit?target.map(t=>t.z):centre?[-z,z]:[z];
  const spans=pair?[[...boundaries]]:centre?[[-z,z]]:right?[[z,Infinity]]:[[-Infinity,z]];
  const limits=location?[30,70]:fit?[1,12]:[1,19];
  const title=fit?(pair?"Keep the first cut fixed":"Move the "+(location?"mean":"standard deviation")):
    5*step+"% "+(centre?"in the middle":right?"to the right":"to the left");
  const caption=fit?"μ = "+mean+" · σ = "+sd:"Left area at "+(centre?"upper ":"")+"cut = "+left.toFixed(3);
  const report=fit?caption+". "+(match?"All marks fit.":"Predicted "+predicted.at(-1)+", target "+target.at(-1)!.x+"."):
    centre?"Cuts at ±"+z.toFixed(3)+". Each tail = "+(1-left).toFixed(3)+".":
    "Left area = "+left.toFixed(3)+". z ≈ "+z.toFixed(3)+"."+(raw?" Cut ≈ "+x.toFixed(2)+".":"");
  const hint={
    s1Percentile:"Convert the chosen area to a left area before using the inverse. A left area below 0.5 gives a negative score.",
    s1MiddleBand:"Share the unshaded probability equally between the tails. The upper cut includes the middle and the left tail.",
    s1RawCut:"Use the unrounded inverse in x = μ + σz. If you use a rounded score from a question, the last digit can differ.",
    s1RecoverMean:"The cut is z standard deviations from the mean. Subtract the signed distance from the observed cut.",
    s1RecoverSpread:z===0?"The target is the mean. Every positive spread fits because its score is zero.":"Divide the signed distance from the mean by z. Their signs should agree. The spread must be positive.",
    s1TwoQuantiles:"The first mark stays fixed as σ changes. Compare the predicted second mark with its target. The ratio of the two gaps gives σ."
  }[model];
  return {step,index,view,location,spread,pair,centre,raw,fit,right,target,mean,sd,count,left,z,x,predicted,match,
    boundaries,spans,limits,title,caption,report,hint};
}

const lab=(model:S1InverseModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity=>({
  title,fields:[...fields,["View",0,2,1]],guide,result:v=>inverseTrial(model,v).report
});
const area:Activity["fields"]=[["Blocks of 5%",1,19,1]];
export const s1InverseLabs:Record<S1InverseModel,Activity>={
  s1Percentile:lab("s1Percentile","Choose the tail",[...area,["Right tail",0,1,1]],[
    "Shade 15% on the left.","Keep the percentage and switch to the right.","Explain why the new score is the negative of the old one."
  ]),
  s1MiddleBand:lab("s1MiddleBand","Split the missing area",area,[
    "Mark a central region of 80%.","Increase it to 90% and track the upper cut.","Explain why the cumulative entry exceeds the middle area."
  ]),
  s1RawCut:lab("s1RawCut","Move to a measurement",[...area,["Scale",1,5,1],["Right tail",0,1,1]],[
    "Pick a tail and find its boundary.","Keep the probability and change the units.","Explain which score stays fixed when the scale changes."
  ]),
  s1RecoverMean:lab("s1RecoverMean","Fit the centre",[["Mean",30,70,1],["Case",1,centres.length,1]],[
    "Read the known spread, score and target.","Move the centre until the predicted value matches the target.","Explain how a negative score affects the position of the mean."
  ]),
  s1RecoverSpread:lab("s1RecoverSpread","Fit a positive spread",[["Standard deviation",1,12,1],["Case",1,spreads.length,1]],[
    "Mark the side of the mean containing the target.","Vary the spread and bring the predicted mark to its target.","Explain why a larger spread moves a negative score farther left."
  ]),
  s1TwoQuantiles:lab("s1TwoQuantiles","Match both quantiles",[["Standard deviation",1,12,1],["Case",1,pairs.length,1]],[
    "Observe the gap between the given scores.","Change the spread while the first measurement stays fixed.","Explain why the second target determines exactly one spread."
  ])
};
export const isS1InverseModel=(key:string):key is S1InverseModel=>Object.hasOwn(s1InverseLabs,key);
