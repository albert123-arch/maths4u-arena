import {storyLabs} from "./public-fm-story";
const fmt=(x:number)=>String(Number(x.toFixed(4)));

function transform(kind:"shift"|"scale"|"spread"|"reverse"|"design",n:number,i:number,j:number){
  const shift=kind==="shift",scale=kind==="scale",spread=kind==="spread";
  const reverse=kind==="reverse",design=kind==="design";
  const a=shift?1:reverse?(i?-2:2):(n-8)/2;
  const b=shift||reverse?n-8:design?(i?20:10)-3*a:scale&&j?4:0;
  const centre=reverse?(14-b)/a:shift&&j?0:3;
  const width=reverse?(j?4:6)/Math.abs(a):spread?(i?2:1):!design&&i?4:2;
  const x=[centre-width,centre+width],y=x.map(v=>a*v+b);
  const mean=a*centre+b,sd=Math.abs(a)*width,variance=sd**2;
  const target=j?6:4;
  const series=Array.from({length:17},(_,k)=>{
    const u=Math.abs(k-8)*width/2;
    return spread&&!j?u*u:u;
  });
  const title=shift?"Slide both outcomes":scale?"Stretch or reflect":spread?"Distance or squared distance?":reverse?"Recover the inputs":"Choose a new scale";
  const formula=shift?"E(X+b)=E(X)+b":scale?"E(aX+b)=aE(X)+b":spread?
    (j?"\\sigma_Y=\\lvert a\\rvert\\sigma_X":"\\operatorname{Var}(Y)=a^2\\operatorname{Var}(X)"):
    reverse?"E(X)=\\frac{E(Y)-b}{a}":"b=E(Y)-aE(X)";
  const guide=shift?"Two equally likely outcomes are shown on each line. Move the offset b. Follow the centre marker and the gap between the outcomes.":
    scale?"Change a through zero. The connecting lines link each equally likely input to its output. See when their order reverses.":
    spread?"Slide a from −4 to 4. The starting SD is "+width+". Compare the variance graph with the SD graph. Look at opposite values of a.":
    reverse?"The outputs are equally likely with mean 14 and SD "+sd+". Change b and recover the two inputs. Reverse the scale to check their order.":
    "The inputs have mean 3 and SD 2. The offset is chosen to hold the output mean at "+mean+". Match the dashed target SD of "+target+" in two ways.";
  const tip=shift?"An offset moves every outcome and the mean equally. Deviations from the mean stay fixed.":
    scale?"A negative multiplier reverses order. At zero both inputs produce one constant output.":
    spread?"The multiplier acts on every deviation. Squaring it changes variance. Its magnitude changes standard deviation.":
    reverse?"Undo the offset before dividing by a. Divide the output SD by the magnitude of a.":
    "The target SD fixes the magnitude of a. An increasing scale requires a positive sign.";
  const rule="a = "+a+", b = "+b;
  const report=(shift?"Translation":scale?"Rescaling":spread?"Spread comparison":reverse?"Inverse map":"Calibration")+" · "+rule+
    ". Input mean "+centre+", SD "+width+". Output mean "+mean+", SD "+sd+", variance "+variance+"."+
    (design?" Target SD "+target+(sd===target?" reached.":" not reached."):"");
  const rows=[["Outcome A",fmt(x[0]),fmt(y[0])],["Outcome B",fmt(x[1]),fmt(y[1])],
    ["Mean",fmt(centre),fmt(mean)],["SD",fmt(width),fmt(sd)],["Variance",fmt(width**2),fmt(variance)]];
  return {title,formula,guide,tip,report,rows,columns:["Measure","X","Y"],caption:"Y = aX + b",
    kind,a,b,rule,x,y,mean,centre,width,sd,variance,target,series,metric:spread&&!j?"Variance":"SD"};
}

export type S2ShiftScaleModel="s2ShiftScaleOffset"|"s2ShiftScaleFactor"|"s2ShiftScaleSpread"|"s2ShiftScaleInverse"|"s2ShiftScaleCalibrate";
export function shiftTrial(model:S2ShiftScaleModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2ShiftScaleOffset")return transform("shift",n,i,j);
  if(model==="s2ShiftScaleFactor")return transform("scale",n,i,j);
  if(model==="s2ShiftScaleSpread")return transform("spread",n,i,j);
  if(model==="s2ShiftScaleInverse")return transform("reverse",n,i,j);
  return transform("design",n,i,j);
}

const lab=storyLabs(shiftTrial,"Transformation step");
export const s2ShiftScaleLabs={
  s2ShiftScaleOffset:lab("s2ShiftScaleOffset","Shift two outcomes","Double the input spread","Start at mean zero"),
  s2ShiftScaleFactor:lab("s2ShiftScaleFactor","Test a negative scale","Use input SD 4","Add 4 after scaling"),
  s2ShiftScaleSpread:lab("s2ShiftScaleSpread","Compare spread measures","Use input SD 2","Plot standard deviation"),
  s2ShiftScaleInverse:lab("s2ShiftScaleInverse","Undo a measurement","Use scale −2","Set output SD to 4"),
  s2ShiftScaleCalibrate:lab("s2ShiftScaleCalibrate","Design a new score","Set the mean to 20","Target SD 6")
};
export const isS2ShiftScaleModel=(key:string):key is S2ShiftScaleModel=>Object.hasOwn(s2ShiftScaleLabs,key);
