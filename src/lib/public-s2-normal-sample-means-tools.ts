import {storyLabs} from "./public-fm-story";
import {normalCdf,normalQuantile} from "./s1-normal-model";
import {sampleExperiment} from "./public-s2-sample-experiment";
const fmt=(x:number)=>String(Number(x.toFixed(4)));
const chanceLabel=(x:number)=>x<.00005?"<0.00005":x>.99995?">0.99995":fmt(x);
const experimentRows=(e:ReturnType<typeof sampleExperiment>)=>e.counts.map((v,k)=>{
  const low=k?fmt(e.mu+e.edges[k-1]):"",high=k<20?fmt(e.mu+e.edges[k]):"";
  return [k===0?"< "+high:k===20?"≥ "+low:low+" to "+high,String(v),fmt(e.compare[k])];
});

function normalMeans(kind:"repeat"|"tail"|"band"|"inverse"|"design",n:number,i:number,j:number){
  const repeat=kind==="repeat",tail=kind==="tail",band=kind==="band",inverse=kind==="inverse",design=kind==="design";
  const individual=tail&&!!i;
  const size=repeat||design?n+1:individual?1:tail?16:i?25:4;
  const mean=20,sigma=design&&i?6:4,sd=sigma/Math.sqrt(size);
  const exp=repeat?sampleExperiment("normal",size,j?39857:9831,mean,sigma,i?2:1):null;
  const level=(10+5*n)/100;
  const radius=band?(n+1)/4:design?2:0;
  const cut=tail?mean+(n-8)/2:inverse?mean+sd*normalQuantile(j?1-level:level):mean;
  const low=tail||inverse?j?cut:undefined:mean-radius;
  const high=tail||inverse?j?undefined:cut:mean+radius;
  const outside=band&&!!j;
  const a=low===undefined?0:normalCdf((low-mean)/sd);
  const b=high===undefined?1:normalCdf((high-mean)/sd);
  const probability=outside?a+1-b:b-a;
  const goal=j?.95:.9;
  const minSize=Math.ceil((normalQuantile((1+goal)/2)*sigma/2)**2);
  const title=repeat?"Simulate 600 averages":tail?"One reading or a mean?":band?"Move the two limits":inverse?"Recover the boundary":"Choose the sample size";
  const parameter=repeat||design?"Sample size "+size:band?"Half-width "+radius:tail?"Threshold "+cut:"Area "+fmt(level);
  const heading=exp?"Observed mean "+fmt(exp.empiricalMean):tail?(individual?"One reading":"Mean of 16"):
    band?"From "+fmt(mean-radius)+" to "+fmt(mean+radius):inverse?(j?"Right":"Left")+" area "+fmt(level):"Within 2 of 20";
  const detail=exp?"Observed SD "+fmt(exp.empiricalSD):inverse?"Cut "+fmt(cut):"Probability "+chanceLabel(probability);
  const status=exp?"Exact SE "+fmt(sd):design?"Goal "+goal+(probability>=goal?" met":" not met"):band&&outside?"Both outer tails":"SD "+fmt(sd);
  const formula=(individual?"X":"\\bar X")+"\\sim\\mathrm{N}\\left(20,"+(size===1?String(sigma**2):"\\frac{"+sigma**2+"}{"+size+"}")+"\\right)";
  const guide=repeat?"Each bar shows the fraction of 600 simulated means in one bin. Short lines show exact normal probabilities. Outer bins include the tails. Increase n or repeat with another run. The population has mean 20 and SD 4.":
    tail?"Compare a single reading with a mean of 16 independent normal readings. Use the same threshold. The axis rescales with SD. Switch tails to see the complement.":
    band?"Move the limits equally far from 20. The parent SD is 4. Compare samples of 4 and 25 at the same limits. Switch from the central interval to both tails.":
    inverse?"Choose the area first, then locate its boundary. Switch tails and compare the cutoffs for means of 4 or 25 independent readings from a normal population with SD 4.":
    "The aim is to keep a sample mean within 2 units of 20. Increase n until the shaded area reaches the goal. If the slider ends first, check the minimum size in the table.";
  const tip=repeat?"The observed bars fluctuate. The sample mean is exactly normal for every sample size because the independent readings are normal.":
    inverse?"Use the left area to get a standard normal quantile, then multiply it by the standard error and add 20.":
    design?"The two tails share the remaining probability equally. Use the upper cutoff to solve for n, then check the first whole number that works.":
    "Standardise a sample mean using the population SD divided by the square root of n. Read the second normal parameter as a variance.";
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  const rows=exp?experimentRows(exp):[["Sample size",String(size)],["Population SD",fmt(sigma)],["SD on plot",fmt(sd)],
    ...(low===undefined?[]:[["Lower limit",fmt(low)]]),...(high===undefined?[]:[["Upper limit",fmt(high)]]),
    ["Probability",chanceLabel(probability)],...(design?[["Minimum size",String(minSize)]]:[])];
  return {kind,title,parameter,formula,guide,tip,report,rows,columns:exp?["Bin","Count","Normal area"]:["Measure","Value"],
    caption:exp?"600 simulated means and exact probabilities":"Normal calculations",exp,heading,detail,status,mean,sd,low,high,outside,
    size,sigma,level,cut,probability,goal,minSize};
}

export type S2NormalMeansModel="s2NormalMeansRepeats"|"s2NormalMeansTail"|"s2NormalMeansLimits"|"s2NormalMeansInverse"|"s2NormalMeansDesign";
export function normalMeanTrial(model:S2NormalMeansModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2NormalMeansRepeats")return normalMeans("repeat",n,i,j);
  if(model==="s2NormalMeansTail")return normalMeans("tail",n,i,j);
  if(model==="s2NormalMeansLimits")return normalMeans("band",n,i,j);
  if(model==="s2NormalMeansInverse")return normalMeans("inverse",n,i,j);
  return normalMeans("design",n,i,j);
}

const lab=storyLabs(normalMeanTrial,"Normal experiment");
export const s2NormalMeansLabs={
  s2NormalMeansRepeats:lab("s2NormalMeansRepeats","Plot repeated sample means","Double the bin width","Use a second run"),
  s2NormalMeansTail:lab("s2NormalMeansTail","Compare one value and a mean","Use one observation","Shade the upper tail"),
  s2NormalMeansLimits:lab("s2NormalMeansLimits","Compare two-sided areas","Use 25 observations","Select both tails"),
  s2NormalMeansInverse:lab("s2NormalMeansInverse","Work from area to cutoff","Use a sample of 25","Set right-hand area"),
  s2NormalMeansDesign:lab("s2NormalMeansDesign","Choose n for a target","Increase SD to 6","Require 95 percent")
};
export const isS2NormalMeansModel=(key:string):key is S2NormalMeansModel=>Object.hasOwn(s2NormalMeansLabs,key);
