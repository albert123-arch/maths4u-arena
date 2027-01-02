import {storyLabs} from "./public-fm-story";
import {normalTest,decimal,chanceText as fmt,tailName} from "./public-s2-normal-test";

function means(kind:"spread"|"fill"|"length"|"service"|"sample",n:number,i:number,j:number){
  const spread=kind==="spread",fill=kind==="fill",length=kind==="length",large=kind==="service",sample=kind==="sample";
  const total=spread?(n+2)**2:fill?36:length?16:large?(i?144:100):36+n;
  const sigma=spread&&i?18:length?4:large?10:12;
  const centre=length?40:large?30:250;
  const mean=spread?(j?247:253):fill?244+.5*n:length?38+.25*n:large?28+.5*n:253;
  const tail=fill?i?"upper":"lower":length?i?"upper":"two":spread&&j?"lower":sample&&i?"two":"upper";
  const se=sigma/Math.sqrt(total);
  const score=(mean-centre)/se;
  const alpha=j&&(sample||length)?.01:.05;
  const test=normalTest(tail,score,alpha);
  const showP=large?!!j:fill?!j:!sample;
  const low=centre-test.cut*se,high=centre+test.cut*se;
  const critical=tail==="two"?"≤ "+decimal(low)+" or ≥ "+decimal(high):
    (tail==="upper"?"≥ ":"≤ ")+decimal(tail==="upper"?high:low);
  const title=spread?"Shrink the standard error":fill?"Test the mean fill":length?"Inspect both limits":
    large?"Estimate the spread":"Find the sample size";
  const parameter=spread||sample?"Sample size "+total:"Sample mean "+decimal(mean);
  const unit=length?"cm":large?"s":"ml";
  const heading="Null mean "+centre+" "+unit+" · n = "+total;
  const detail=spread?"σ = "+sigma+" · SE "+decimal(se):sample?tailName(tail)+" · "+100*alpha+"%":
    "Mean "+decimal(mean)+" · z = "+decimal(score);
  const status=(large?"Approx ":"")+"p "+fmt(test.p)+" · "+test.decision;
  const formula="z=\\frac{"+decimal(mean)+"-"+centre+"}{"+sigma+"/\\sqrt{"+total+"}}";
  const guide=spread?"Compare independent samples from a normal population. Keep the difference from 250 ml at three millilitres. Change the sample size, then increase the population spread. Shading shows the one-sided p-value.":
    fill?"Fills are normal with known standard deviation 12 ml. Test against a fall, then compare with the opposite planned direction. Switch the shading from the p-value to the critical region.":
    length?"Test a normal mean against a change in length. The known standard deviation is 4 cm. Compare a two-sided test with an upper test on the same sample. Shading shows the p-value.":
    large?"Compare large independent samples of service times with a benchmark of 30 seconds. Use the unbiased variance estimate 100 for each sample. Compare the approximate rejection region with the p-value.":
    "Keep a normal sample mean at 253 ml with known population standard deviation 12 ml. Find when the marker enters the shaded rejection region. Compare planned test designs.";
  const tip="The horizontal axis is in "+unit+". The marker is the sample mean. "+
    (large?"The large-sample approximation assumes a finite population variance and adequate sample size for the shape of the distribution.":
    "Tick marks show the null mean and values two standard errors either side. Check the scale each time the standard error changes.");
  const labels:[string,string,string]=[decimal(centre-2*se),String(centre),decimal(centre+2*se)];
  const rows=[["Population mean under H₀",centre+" "+unit],["Alternative",tailName(tail)],["Sample size",String(total)],
    [large?"Estimated variance":"Known variance",String(sigma**2)],["Standard error",decimal(se)+" "+unit],
    ["Observed mean",decimal(mean)+" "+unit],["Score",decimal(score)],["Level",String(alpha)],
    ["Reject for sample mean",critical],[large?"Approximate p-value":"p-value",fmt(test.p)],["Decision",test.decision],
    ["Shaded area",showP?"p-value":"Rejection region"]];
  if(large)rows.splice(3,0,["Sum of squared deviations",String(sigma**2*(total-1))]);
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  return {...test,kind,title,formula,guide,tip,report,parameter,heading,detail,status,rows,columns:["Item","Value"],
    caption:large?"Large-sample normal approximation":"Sampling distribution of the mean",
    showP,labels,centre,sigma,mean,total,se,low,high};
}

export type S2MeanTestModel="s2MeanTestSpread"|"s2MeanTestFill"|"s2MeanTestLimits"|"s2MeanTestService"|"s2MeanTestSize";
export function meanTestTrial(model:S2MeanTestModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2MeanTestSpread")return means("spread",n,i,j);
  if(model==="s2MeanTestFill")return means("fill",n,i,j);
  if(model==="s2MeanTestLimits")return means("length",n,i,j);
  if(model==="s2MeanTestService")return means("service",n,i,j);
  return means("sample",n,i,j);
}

const lab=storyLabs(meanTestTrial,"Sample setting");
export const s2MeanTestLabs={
  s2MeanTestSpread:lab("s2MeanTestSpread","Vary the standard error","Raise SD to 18","Test a fall of 3"),
  s2MeanTestFill:lab("s2MeanTestFill","Investigate underfilling","Test for an increase","Shade critical region"),
  s2MeanTestLimits:lab("s2MeanTestLimits","Compare two limits","Use an upper test","Use a 1% level"),
  s2MeanTestService:lab("s2MeanTestService","Estimate the variance","Take 144 observations","Shade the p-value"),
  s2MeanTestSize:lab("s2MeanTestSize","Seek the first rejection","Allow a change either way","Reduce level to 1%")
};
export const isS2MeanTestModel=(key:string):key is S2MeanTestModel=>Object.hasOwn(s2MeanTestLabs,key);
