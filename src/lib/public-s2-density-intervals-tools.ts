import {storyLabs} from "./public-fm-story";
const fmt=(v:number)=>String(Number(v.toFixed(5)));

function interval(kind:"clip"|"slide"|"outside"|"given"|"repeat",n:number,i:number,j:number){
  const clip=kind==="clip",slide=kind==="slide",outside=kind==="outside",given=kind==="given";
  const shape=outside?(i?"arch":"flat"):clip?(i?"fall":"flat"):i&&slide?"power":"rise";
  const formula={flat:"f(x)=1/2",rise:"f(x)=x/2",fall:"f(x)=1-x/2",power:"f(x)=3x^2/8",arch:"f(x)=3x(2-x)/4"}[shape];
  const value=(x:number)=>({flat:.5,rise:x/2,fall:1-x/2,power:3*x*x/8,arch:3*x*(2-x)/4})[shape];
  const primitive=(x:number)=>({flat:x/2,rise:x*x/4,fall:x-x*x/4,power:x**3/8,arch:(3*x*x-x**3)/4})[shape];
  const width=j?1:.5,cutoff=i?1:.5;
  const cut=clip?n/4-1:slide?(2-width)*n/16:outside?n/16:given?cutoff+(2-cutoff)*n/16:n/8;
  const from=0,to=2;
  const left=outside?1-cut:clip||slide?Math.max(0,Math.min(2,cut)):given?cutoff:0;
  const right=outside?1+cut:clip||slide?Math.max(0,Math.min(2,cut+width)):cut;
  const windows:[number,number][]=outside&&j?[[0,left],[right,2]]:given?[[left,right],[right,2]]:[[left,right]];
  const area=primitive(right)-primitive(left);
  const denominator=given?1-primitive(cutoff):1;
  const m=j?3:2;
  const result=outside&&j?1-area:given?(j?1-area/denominator:area/denominator):
    kind==="repeat"?(i?m*area*(1-area)**(m-1):area**m):area;
  const title=clip?"Clip to the support":slide?"Slide a fixed width":outside?"Inside or outside?":
    given?"Condition on a smaller region":"Repeat independent draws";
  const parameter=(clip||slide?"Start ":outside?"Radius ":"Cut ")+fmt(cut);
  const heading=clip||slide?fmt(cut)+" < X < "+fmt(cut+width):
    outside?"Distance from 1 "+(j?"> ":"< ")+fmt(cut):given?"Given X > "+cutoff:"P(X < cut) = "+fmt(area);
  const detail=given?(j?"Upper":"Lower")+" share = "+fmt(result):kind==="repeat"?
    (i?"Exactly one below":"All below")+" · "+fmt(result):"Probability = "+fmt(result);
  const status=clip?"Support from 0 to 2":slide?"Width "+width:outside?"Central area "+fmt(area):
    given?"Available area "+fmt(denominator):"Independent draws · "+m;
  const guide=clip?"The density is zero outside [0, 2]. Move the requested interval beyond either end. Only the overlap with the support can contribute.":
    slide?"The window stays within [0, 2]. Keep its width fixed and compare its area in different positions on the rising curve.":
    outside?"Move both boundaries equally far from 1. Switch from the central band to its two tails and check that the areas sum to one.":
    given?"Keep only X above "+cutoff+". The two shaded pieces together are the available area. Divide the selected piece by this amount. Switch between the piece below the cut and the one above.":
    "Choose a cut for one draw on [0, 2]. The shaded area gives its chance of falling below the cut. Use that probability for "+m+" independent draws.";
  const tip=clip?"Intersect with the support before integrating. Touching one endpoint alone gives area zero.":
    slide?"Equal widths give equal probabilities for a uniform density. A rising density puts more area near the right end.":
    outside?"The two tails are disjoint. Add their areas or subtract the central area from one.":
    given?"The conditioning area is the denominator. It stays fixed when you move only the cut.":
    "For exactly one below, choose its position and require every other observation to lie above the cut.";
  const report=title+" · "+parameter+". "+heading+". "+detail+".";
  const rows=given?[["Lower part",fmt(area)],["Upper part",fmt(denominator-area)],["Given area",fmt(denominator)],["Share",fmt(result)]]:
    kind==="repeat"?[["Single draw",fmt(area)],["Draws",String(m)],["Event",i?"Exactly one":"All below"],["Probability",fmt(result)]]:
    [["Left cut",fmt(left)],["Right cut",fmt(right)],["Between cuts",fmt(area)],["Answer",fmt(result)]];
  return {title,formula,guide,report,tip,rows,columns:["Quantity","Value"],caption:"Interval calculations",kind,shape,parameter,from,to,value,windows,
    heading,detail,status,marker:clip||slide?cut:left,second:clip||slide?cut+width:right,cut,left,right,area,denominator,result,m,
    start:clip?-1:0,end:clip?4:2};
}

export type S2DensityIntervalModel="s2DensityIntervalSupport"|"s2DensityIntervalBand"|"s2DensityIntervalComplement"|"s2DensityIntervalCondition"|"s2DensityIntervalRepetition";
export function intervalTrial(model:S2DensityIntervalModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2DensityIntervalSupport")return interval("clip",n,i,j);
  if(model==="s2DensityIntervalBand")return interval("slide",n,i,j);
  if(model==="s2DensityIntervalComplement")return interval("outside",n,i,j);
  if(model==="s2DensityIntervalCondition")return interval("given",n,i,j);
  return interval("repeat",n,i,j);
}

const lab=storyLabs(intervalTrial,"Interval setting");
export const s2DensityIntervalLabs={
  s2DensityIntervalSupport:lab("s2DensityIntervalSupport","Intersect intervals","Use a falling density","Set width to 1"),
  s2DensityIntervalBand:lab("s2DensityIntervalBand","Compare equal-width bands","Use a quadratic","Set width to 1"),
  s2DensityIntervalComplement:lab("s2DensityIntervalComplement","Combine two tails","Use an arch","Shade the outside"),
  s2DensityIntervalCondition:lab("s2DensityIntervalCondition","Compare conditional areas","Require X above 1","Use the upper part"),
  s2DensityIntervalRepetition:lab("s2DensityIntervalRepetition","Repeat the experiment","Exactly one below","Use three draws")
};
export const isS2DensityIntervalModel=(key:string):key is S2DensityIntervalModel=>Object.hasOwn(s2DensityIntervalLabs,key);
