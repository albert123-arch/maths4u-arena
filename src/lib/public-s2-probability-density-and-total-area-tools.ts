import {storyLabs} from "./public-fm-story";
const fmt=(x:number)=>String(Number(x.toFixed(4)));
function density(kind:"uniform"|"rectangle"|"power"|"tilt"|"end",n:number,i:number,j:number){
  const uniform=kind==="uniform",rectangle=kind==="rectangle",power=kind==="power",tilt=kind==="tilt";
  const q=i?2:1;
  const from=uniform&&i?1:0;
  const width=uniform?(n+2)/8:rectangle?(i?.5:1):power||tilt?(j?2:1):(n+1)/4;
  const to=from+width;
  const slope=(n-8)/4*(i?-1:1);
  const k=uniform?1/width:rectangle?n/4:power?n/(j?8:4):tilt?1/width:(q+1)/(j?3:2)**(q+1);
  const value=(x:number)=>uniform||rectangle?k:tilt?k*(1+slope*(2*x/width-1)):k*x**q;
  const nonnegative=Math.min(value(from),value(to))>=0;
  const area=uniform||rectangle?k*width:tilt?1:k*width**(q+1)/(q+1);
  const valid=nonnegative&&Math.abs(area-1)<1e-10;
  const mid=from+width/2;
  const windows:[number,number][]=(uniform||rectangle)&&j?[[from,mid]]:[[from,to]];
  const status=!nonnegative?"Negative on part of the interval":valid?"Valid density":area<1?"Too little area":"Too much area";
  const parameter=uniform?"Width "+width:tilt?"Slope parameter "+slope:rectangle?"Height "+k:power?"Multiplier "+k:"Endpoint "+width;
  const title=uniform?"Keep unit area":rectangle?"Tune a rectangle":power?"Normalise a power":tilt?"Test the sign":"Find the right endpoint";
  const formula=uniform?"f(x)=1/w":rectangle?"\\int_0^w h\\,dx=hw":tilt?"f(x)=\\frac{1+r(2x/w-1)}{w}":
    "f(x)=kx^{"+q+"},\\quad A=\\frac{kw^{"+(q+1)+"}}{"+(q+1)+"}";
  const extent=uniform?from+2.5:kind==="end"?4.5:to;
  const top=uniform?4:rectangle?4:power?(j?2:4)*width**q:undefined;
  const heading=uniform?"Height "+fmt(k)+" · width "+width:tilt?"r = "+slope+" · width "+width:
    rectangle?"Width "+width+" · height "+k:"k = "+fmt(k)+" · width "+width;
  const detail=(uniform||rectangle)&&j?"Left half · area "+fmt(area/2):"Total integral = "+fmt(area);
  const guide=uniform?"Change the width w. The height adjusts to preserve total area one. Try a width below one, then shade only the left half.":
    rectangle?"Each candidate is constant over a width of "+width+". Move the height h to make the total area one. "+(j?"The vertical guide marks halfway across the interval.":"Predict the required height before moving it."):
    power?"On the interval from 0 to "+width+", vary k until the integral is one. Compare a straight line with a quadratic curve.":
    tilt?"Move r. The integral stays at one. Check both endpoints for negative heights before accepting a density. The horizontal axis marks zero.":
    "The curve has a fixed multiplier of "+(j?(i?"1/9":"2/9"):(i?"3/8":"1/2"))+". Move the right endpoint until the area reaches one. The vertical scale adjusts to the curve.";
  const tip=uniform?"Density measures concentration per unit. A height above one is possible over a short interval.":
    rectangle?"Width times height is the area. The left half contributes half of the total, whether or not the proposed density is valid.":
    power?"Integrate the power and divide by the new exponent. Use the full width when solving for k.":
    tilt?"An integral of one alone does not suffice. On this straight line both endpoint heights must be non-negative.":
    "Use the area equation with an unknown upper limit. Retain only a positive width.";
  const report=title+" · "+parameter+". Integral "+fmt(area)+". "+status+".";
  const rows=[["Left endpoint",fmt(from)],["Right endpoint",fmt(to)],["Left height",fmt(value(from))],
    ["Right height",fmt(value(to))],["Integral",fmt(area)],["Valid",valid?"Yes":"No"]];
  return {title,formula,guide,tip,report,rows,columns:["Quantity","Value"],caption:"Zero outside the interval",
    kind,parameter,area,valid,nonnegative,k,width,slope,q,from,to,value,windows,extent,top,heading,detail,status,
    marker:rectangle&&j?mid:undefined};
}

export type S2DensityAreaModel="s2DensityAreaHeight"|"s2DensityAreaRectangle"|"s2DensityAreaMultiplier"|"s2DensityAreaSign"|"s2DensityAreaEndpoint";
export function densityTrial(model:S2DensityAreaModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2DensityAreaHeight")return density("uniform",n,i,j);
  if(model==="s2DensityAreaRectangle")return density("rectangle",n,i,j);
  if(model==="s2DensityAreaMultiplier")return density("power",n,i,j);
  if(model==="s2DensityAreaSign")return density("tilt",n,i,j);
  return density("end",n,i,j);
}

const lab=storyLabs(densityTrial,"Curve setting");
export const s2DensityAreaLabs={
  s2DensityAreaHeight:lab("s2DensityAreaHeight","Vary the width","Start at 1","Shade the left half"),
  s2DensityAreaRectangle:lab("s2DensityAreaRectangle","Set the height","Use width 0.5","Mark the left half"),
  s2DensityAreaMultiplier:lab("s2DensityAreaMultiplier","Fit a power curve","Use a quadratic","Double the width"),
  s2DensityAreaSign:lab("s2DensityAreaSign","Check non-negativity","Reverse the tilt","Use width 2"),
  s2DensityAreaEndpoint:lab("s2DensityAreaEndpoint","Recover the endpoint","Use a quadratic","Use a smaller multiplier")
};
export const isS2DensityAreaModel=(key:string):key is S2DensityAreaModel=>Object.hasOwn(s2DensityAreaLabs,key);
