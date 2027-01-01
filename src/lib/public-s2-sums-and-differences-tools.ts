import {storyLabs} from "./public-fm-story";
const fmt=(v:number)=>String(Number(v.toFixed(4)));
function combine(kind:"weights"|"variance"|"copies"|"average"|"shared",n:number,i:number,j:number){
  const weights=kind==="weights",variance=kind==="variance",copies=kind==="copies",average=kind==="average";
  const size=n+1,a=weights?(i?2:1):variance?n-8:1,b=weights?(j?-1:1):variance?(i?-2:2):(n-8)/4;
  const choices=[1,5],partners=[2,6],probs=[n,16-n,16-n,n].map(v=>v/32);
  const values=probs.map((_,k)=>a*choices[Math.floor(k/2)]+b*partners[k%2]);
  const fixedMean=3*a+4*b;
  const weightedVar=values.reduce((s,v,k)=>s+probs[k]*(v-fixedMean)**2,0);
  const base=i?4:1;
  const parts=variance?[4*a*a,(j?9:1)*b*b]:
    [i?1+b*b:(1+b)**2,4,(j?9:1)*b*b];
  const total=parts.reduce((s,v)=>s+v,0);
  const measure=(v:number)=>j?Math.sqrt(v):v;
  const samples=Array.from({length:17},(_,h)=>h+1);
  const series=samples.map(m=>measure(average?base/m:base*m));
  const other=samples.map(m=>measure(average?base:base*m*m));
  const metric=j?"SD":"Variance";
  const summary=weights?"Mean "+fmt(fixedMean)+" · variance "+fmt(weightedVar):
    variance?"Mean "+fmt(fixedMean)+" · variance "+fmt(total):
    copies||average?metric+" · "+fmt(series[n])+" versus "+fmt(other[n]):"Variance = "+fmt(total);
  const title=weights?"Keep the margins fixed":variance?"Add variance contributions":copies?"Many draws or one draw?":
    average?"Average independent draws":"Spot the shared term";
  const formula=weights?"E(aX+bY)=aE(X)+bE(Y)":variance?"\\operatorname{Var}(aX+bY)=a^2\\sigma_X^2+b^2\\sigma_Y^2":
    copies?"\\operatorname{Var}(X_1+\\cdots+X_m)=m\\sigma^2":average?"\\operatorname{Var}(\\bar X)=\\sigma^2/m":
    i?"A=X+Y,\\quad B=W+Z":"A=X+Y,\\quad B=X+Z";
  const guide=weights?"Rows are X, columns are Y. Each cell shows the result and its probability. Change the probability of matching low or high outcomes. Each row and column still totals one half.":
    variance?"Independent X and Y have means 3 and 4, with SDs 2 and "+(j?3:1)+". Change the coefficient of X. Each block shows one contribution to the total variance.":
    copies||average?"Each draw has variance "+base+". The solid line uses m independent draws. The broken line uses the same draw m times. Change m and compare the "+metric.toLowerCase()+" values.":
    "Form A + cB. Distinct letters are independent. X and W have variance 1, Y has variance 4 and Z has variance "+(j?9:1)+". Compare sharing X with using a fresh W.";
  const tip=weights?"The mean depends on the separate distributions. Independence holds only when all four cells have probability 0.25.":
    variance?"A negative coefficient changes the mean contribution. Squaring the coefficient gives a non-negative variance contribution.":
    copies?"In mX, X is observed once. Its deviation is multiplied by m. Independent draws can offset one another.":
    average?"Dividing an independent sum by m divides its variance by m squared. Averaging the same value m times returns the original value.":
    "Collect the coefficients of a repeated variable before squaring. When c is −1, a shared X disappears.";
  const expression=weights?(i?"2X":"X")+(j?" − Y":" + Y"):variance?"a = "+a+", b = "+b:
    copies||average?"Draws = "+size:"c = "+b+(i?" · fresh W":" · shared X");
  const report=title+" · "+expression+". "+summary+".";
  const rows=weights?values.map((v,k)=>[choices[Math.floor(k/2)]+", "+partners[k%2],fmt(v),String(probs[k])]):
    copies||average?[...new Set([1,4,9,16,size])].sort((a,b)=>a-b).map(m=>[String(m),fmt(series[m-1]),fmt(other[m-1])]):
    parts.map((v,k)=>[variance?["X","Y"][k]:[i?"X and W":"X","Y","Z"][k],fmt(v)]).concat([["Total",fmt(total)]]);
  const columns=weights?["X, Y","Value","Probability"]:copies||average?["Draws","Independent","Repeated"]:["Source","Variance"];
  return {kind,title,guide,formula,report,rows,columns,caption:weights?"Joint distribution":copies||average?metric+" comparison":"Variance contributions",tip,
    expression,summary,probs,values,fixedMean,weightedVar,parts,total,series,other,metric,base,a,b,size};
}

export type S2IndependentCopiesModel="s2IndependentCopiesMargins"|"s2IndependentCopiesParts"|"s2IndependentCopiesCopies"|"s2IndependentCopiesAverage"|"s2IndependentCopiesOverlap";
export function copiesTrial(model:S2IndependentCopiesModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2IndependentCopiesMargins")return combine("weights",n,i,j);
  if(model==="s2IndependentCopiesParts")return combine("variance",n,i,j);
  if(model==="s2IndependentCopiesCopies")return combine("copies",n,i,j);
  if(model==="s2IndependentCopiesAverage")return combine("average",n,i,j);
  return combine("shared",n,i,j);
}

const lab=storyLabs(copiesTrial,"Experiment step");
export const s2IndependentCopiesLabs={
  s2IndependentCopiesMargins:lab("s2IndependentCopiesMargins","Change the pairing","Double X","Subtract Y"),
  s2IndependentCopiesParts:lab("s2IndependentCopiesParts","Build the variance","Use coefficient −2 for Y","Use SD 3 for Y"),
  s2IndependentCopiesCopies:lab("s2IndependentCopiesCopies","Compare sums","Use variance 4","Show standard deviation"),
  s2IndependentCopiesAverage:lab("s2IndependentCopiesAverage","Compare averages","Use variance 4","Show standard deviation"),
  s2IndependentCopiesOverlap:lab("s2IndependentCopiesOverlap","Combine two totals","Replace X in B with W","Use variance 9 for Z")
};
export const isS2IndependentCopiesModel=(key:string):key is S2IndependentCopiesModel=>Object.hasOwn(s2IndependentCopiesLabs,key);
