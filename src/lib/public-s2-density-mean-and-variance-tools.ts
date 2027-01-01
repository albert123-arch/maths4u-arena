import {storyLabs} from "./public-fm-story";
const fmt=(x:number)=>String(Number(x.toFixed(5)));
function moments(kind:"balance"|"power"|"loss"|"scale"|"tilt",n:number,i:number,j:number){
  const balance=kind==="balance",power=kind==="power",loss=kind==="loss",scale=kind==="scale",tilt=kind==="tilt";
  const width=power?(n+2)/4:loss&&j?2:1;
  const from=tilt?-1:0,to=width;
  const a=(n-8)/2,b=j?3:0,r=(n-8)/8,degree=i?3:1;
  const c=n*width/16;
  const baseMean=i?.5:2/3,baseVariance=i?1/12:1/18;
  const mean=balance?(i?1/3:2/3):power?width*(i?3/4:1/2):loss?width/2:tilt?r/(degree+2):a*baseMean+b;
  const secondMoment=balance?(i?1/6:1/2):power?width**2*(i?3/5:1/3):loss?width**2*(i?3/10:1/3):
    tilt?1/3:a*a*baseVariance+mean**2;
  const variance=secondMoment-mean**2;
  const density=(x:number)=>balance?(i?2*(1-x):2*x):power?(i?3*x*x/width**3:1/width):
    loss?(i?6*x*(width-x)/width**3:1/width):tilt?(1+r*x**degree)/2:i?1:2*x;
  const value=(x:number)=>density(x)*(balance?(j?Math.abs(x-c):1):power?(j?x*x:x):loss?(x-c)**2:tilt&&j?x:1);
  const left=balance?(i?c*c-c**3/3:c**3/3):0;
  const right=balance?mean-c+left:0;
  const mse=variance+(c-mean)**2;
  const windows:[number,number][]=balance||loss?[[0,c],[c,to]]:tilt?[[-1,0],[0,1]]:[[0,to]];
  const series=Array.from({length:17},(_,k)=>baseMean*(k-8)/2+b);
  const other=series.map((_,k)=>((k-8)/2)**2*baseVariance);
  const formula=balance?(j?"g(x)=\\lvert x-c\\rvert f(x)":i?"f(x)=2(1-x)":"f(x)=2x"):
    power?(i?"f(x)=3x^2/w^3":"f(x)=1/w"):loss?"g(x)=(x-c)^2 f(x)":
    tilt?(i?"f(x)=(1+rx^3)/2":"f(x)=(1+rx)/2"):"Y=aX+b";
  const title=balance?"Balance a density":power?"Weight the heights":loss?"Minimise squared distance":
    scale?"Rescale a variable":"Track signed contributions";
  const parameter=power?"Width "+width:tilt?"Tilt "+r:scale?"Multiplier "+a:"Trial centre "+fmt(c);
  const heading=balance?"Left "+fmt(left)+" · right "+fmt(right):
    power?(j?"Area for E(X²)":"Area for E(X)"):loss?"Squared loss "+fmt(mse):
    scale?"a = "+a+" · b = "+b:j?"Signed area "+fmt(mean):"Tilt r = "+r;
  const detail=balance?(j?"Distance × density":"Density · split at trial centre"):
    power?"Integral "+fmt(j?secondMoment:mean):loss?"Minimum "+fmt(variance):
    scale?"Mean "+fmt(mean)+" · variance "+fmt(variance):"Mean "+fmt(mean)+" · E(X²) = 1/3";
  const status=balance?"Mean "+fmt(mean):power?"Upper endpoint "+width:loss?"Mean "+fmt(mean):
    tilt?"Variance "+fmt(variance):"Solid mean · broken variance";
  const guide=balance?"Move the trial centre c. Each side contributes its area weighted by distance from c. Switch to the weighted graph to see these contributions as areas.":
    power?"Change the endpoint w on [0, w]. The shaded curve is the density multiplied by "+(j?"x squared":"x")+". Compare the two moment integrals at the same width.":
    loss?"The input density is "+(i?"a symmetric arch":"uniform")+" on [0, "+width+"]. Move c. The total shaded area is the expected squared distance from c. Where is it smallest?":
    scale?"X has "+(i?"uniform density":"density 2x")+" on [0, 1]. Vary a from −4 to 4. Compare the solid mean with the broken variance for Y. Check zero and both signs.":
    "On [−1, 1], vary the tilt r. Switch from the density to x times the density. Compare the signed contributions on opposite sides of zero.";
  const tip=balance?"Equal weighted distances locate the mean. The two unweighted probabilities need not be equal there.":
    power?"The integral of x squared times the density is the second moment. Subtract the square of the mean for the variance.":
    loss?"The squared loss about c equals the variance plus the squared distance from c to the mean.":
    scale?"An offset moves only the mean. A negative slope still multiplies the variance by its square.":
    "The term added to x squared times the density is odd, so its integral over this symmetric interval vanishes.";
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  const rows=[["Mean",fmt(mean)],["Second moment",fmt(secondMoment)],["Variance",fmt(variance)],
    ...(balance?[["Left weight",fmt(left)],["Right weight",fmt(right)]]:loss?[["Squared loss",fmt(mse)]]:[])];
  return {kind,title,formula,guide,tip,report,rows,columns:["Measure","Value"],caption:"Moments and spread",
    from,to,value,density,windows,parameter,heading,detail,status,mean,secondMoment,variance,c,mse,a,b,left,right,
    marker:balance||loss?c:tilt?0:undefined,series,other};
}

export type S2DensityMomentsModel="s2DensityMomentsBalance"|"s2DensityMomentsMoment"|"s2DensityMomentsVariance"|"s2DensityMomentsScaling"|"s2DensityMomentsSigned";
export function momentTrial(model:S2DensityMomentsModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2DensityMomentsBalance")return moments("balance",n,i,j);
  if(model==="s2DensityMomentsMoment")return moments("power",n,i,j);
  if(model==="s2DensityMomentsVariance")return moments("loss",n,i,j);
  if(model==="s2DensityMomentsScaling")return moments("scale",n,i,j);
  return moments("tilt",n,i,j);
}

const lab=storyLabs(momentTrial,"Moment setting");
export const s2DensityMomentsLabs={
  s2DensityMomentsBalance:lab("s2DensityMomentsBalance","Find a balance point","Use a falling density","Show weighted areas"),
  s2DensityMomentsMoment:lab("s2DensityMomentsMoment","Compute a raw moment","Use a quadratic density","Weight by x squared"),
  s2DensityMomentsVariance:lab("s2DensityMomentsVariance","Explore squared loss","Use a symmetric arch","Double the interval"),
  s2DensityMomentsScaling:lab("s2DensityMomentsScaling","Transform the moments","Use a uniform input","Add 3 after scaling"),
  s2DensityMomentsSigned:lab("s2DensityMomentsSigned","Combine signed areas","Use a cubic tilt","Plot x times the density")
};
export const isS2DensityMomentsModel=(key:string):key is S2DensityMomentsModel=>Object.hasOwn(s2DensityMomentsLabs,key);
