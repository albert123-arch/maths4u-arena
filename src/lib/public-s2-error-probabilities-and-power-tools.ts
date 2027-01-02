import {storyLabs} from "./public-fm-story";
import {normalCdf,normalQuantile} from "./s1-normal-model";
import {decimal,chanceText as fmt} from "./public-s2-normal-test";
import {binomialMasses} from "./public-s2-binomial";
import {poissonMasses,risk} from "./public-s2-discrete-test";

function counts(kind:"seeds"|"faults",n:number,i:number,j:number){
  const seeds=kind==="seeds";
  const base=seeds?.75:4,trueValue=seeds?(30+2*n)/100:5+.5*n;
  const left=seeds?5+i:-1,right=seeds?13:9-i;
  const masses=(v:number)=>seeds?binomialMasses(12,v):poissonMasses(v);
  const reference=masses(base),alternative=masses(trueValue);
  const alpha=risk(reference,left,right),beta=1-risk(alternative,left,right);
  const bars=j?reference:alternative;
  const title=seeds?"Test seed viability":"Monitor a fault rate";
  const parameter=(seeds?"True p = ":"True mean ")+trueValue;
  const reject=seeds?"X ≤ "+left:"X ≥ "+right;
  const miss=seeds?"X ≥ "+(left+1):"X ≤ "+(right-1);
  const heading=(seeds?"B(12, ":"Po(")+(j?base:trueValue)+") · Reject for "+reject;
  const detail=(j?"False alarm · "+reject:"Miss · "+miss);
  const status=j?"Type I probability "+fmt(alpha):"Type II probability "+fmt(beta);
  const formula=seeds?"H_0:p=0.75,\\quad H_1:p<0.75":"H_0:\\lambda=4,\\quad H_1:\\lambda>4";
  const guide=seeds?"Twelve seeds are tested independently. Move the true germination probability below the benchmark. Switch to the null distribution and change the last rejecting count.":
    "Test for an increase in faults per roll. Change the true mean. Compare the two upper rejection rules under the null and the changed process.";
  const tip="Underlines identify the counts used in the displayed error probability. "+
    (seeds?"A fall is missed when enough seeds still germinate.":"An increase is missed when few faults are recorded. All counts beyond the arrow are included in the upper sum.");
  const rows=[["Null value",String(base)],["Changed value",String(trueValue)],["Reject for",reject],["Miss for",miss],
    ["Type I probability",fmt(alpha)],["Type II probability",fmt(beta)],["Displayed model",j?"Null":"Changed"]];
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  return {kind,title,formula,guide,tip,report,parameter,heading,detail,status,rows,columns:["Item","Value"],
    caption:"Exact error probabilities",bars,left,right,accept:!j,obs:-1,last:seeds?12:26,
    alpha,beta,reference,alternative,trueValue,base};
}

function averages(kind:"one"|"both"|"size",n:number,i:number,j:number){
  const size=kind==="size",both=kind==="both",lower=!both&&!size&&!!i;
  const total=size?(n+4)**2:25;
  const se=10/Math.sqrt(total);
  const base=50,trueValue=size?52:50+(i?-1:1)*(.5+n/2);
  const cut=size?normalQuantile(i?.99:.95):2;
  const low=both||lower?base-cut*se:-Infinity;
  const high=lower?Infinity:base+cut*se;
  const cdf=(value:number,mean:number)=>Number.isFinite(value)?normalCdf((value-mean)/se):value<0?0:1;
  const alpha=(both?2:1)*normalCdf(-cut);
  const beta=cdf(high,trueValue)-cdf(low,trueValue);
  const showNull=!size&&!!j,detect=size&&!!j;
  const centre=showNull?base:trueValue;
  const title=size?"Change sample size":both?"Hold both limits fixed":"Keep the same boundary";
  const parameter=size?"Sample size "+total:"True mean "+trueValue;
  const rule=both?"≤ 46 or ≥ 54":lower?"≤ 46":"≥ "+decimal(high);
  const heading="Reject for mean "+rule;
  const detail="Centre "+centre+" · SE "+decimal(se);
  const status=showNull?"Type I area "+fmt(alpha):detect?"Detection area "+fmt(1-beta):"Type II area "+fmt(beta);
  const formula="\\bar X\\sim\\mathrm N("+centre+",10^2/"+total+")";
  const guide=size?"The normal population has known standard deviation 10. Test 50 against an increase when the true mean is 52. Compare planned sample sizes at a fixed level of 5% or 1%. The optional detection view shades the complement of a miss.":
    both?"Sample 25 values from a normal population of known standard deviation 10. Keep both limits at 46 and 54. Move the true mean and compare the central miss area with the two null rejection tails.":
    "Test a mean of 50 using 25 independent normal observations with known standard deviation 10. Move the true mean away from 50. Reverse the direction or view the false alarm area under the null.";
  const tip="The dashed curve shows the null model. The solid curve is the changed model. Vertical lines mark the rejection boundaries. Use the shaded area under the distribution named above the graph.";
  const rows=[["Null mean","50"],["Changed mean",String(trueValue)],["Sample size",String(total)],
    ["Standard error",decimal(se)],["Reject for mean",rule],["Type I probability",fmt(alpha)],
    ["Type II probability",fmt(beta)],["Area shown",showNull?"False alarm":detect?"Detection":"Miss"]];
  if(size)rows.push(["Optional · power",fmt(1-beta)]);
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  return {kind,title,formula,guide,tip,report,parameter,heading,detail,status,rows,columns:["Item","Value"],
    caption:"Same decision rule under two means",base,trueValue,centre,low,high,alpha,beta,se,total,showNull,detect};
}

export type S2ErrorProbabilitiesModel="s2ErrorProbabilitiesMean"|"s2ErrorProbabilitiesLimits"|"s2ErrorProbabilitiesSeeds"|"s2ErrorProbabilitiesFaults"|"s2ErrorProbabilitiesSize";
export function errorProbabilityTrial(model:S2ErrorProbabilitiesModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2ErrorProbabilitiesMean")return averages("one",n,i,j);
  if(model==="s2ErrorProbabilitiesLimits")return averages("both",n,i,j);
  if(model==="s2ErrorProbabilitiesSeeds")return counts("seeds",n,i,j);
  if(model==="s2ErrorProbabilitiesFaults")return counts("faults",n,i,j);
  return averages("size",n,i,j);
}

const lab=storyLabs(errorProbabilityTrial,"Alternative or sample size");
export const s2ErrorProbabilitiesLabs={
  s2ErrorProbabilitiesMean:lab("s2ErrorProbabilitiesMean","Compare the two means","Test a decrease","Shade Type I error"),
  s2ErrorProbabilitiesLimits:lab("s2ErrorProbabilitiesLimits","Explore a central miss","Shift downwards","Shade the null tails"),
  s2ErrorProbabilitiesSeeds:lab("s2ErrorProbabilitiesSeeds","Compare germination rules","Reject through six","Show the null model"),
  s2ErrorProbabilitiesFaults:lab("s2ErrorProbabilitiesFaults","Test for more faults","Reject from eight","Show the null rate"),
  s2ErrorProbabilitiesSize:lab("s2ErrorProbabilitiesSize","Compare planned samples","Use a 1% test","Show correct detection")
};
export const isS2ErrorProbabilitiesModel=(key:string):key is S2ErrorProbabilitiesModel=>Object.hasOwn(s2ErrorProbabilitiesLabs,key);
