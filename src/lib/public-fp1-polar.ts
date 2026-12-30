export type XY=[number,number];
export type Radius=(theta:number)=>number;
export type PolarSketch={
  kind:"polar";unit:number;focus:XY;direction:number|null;
  // Positions are in mathematical units. The two axes always have the same scale.
  projections?:boolean;tracks?:XY[][];secondary?:XY[][];guides?:XY[][];
  marks?:XY[];holes?:XY[];regions?:XY[][];arc?:boolean;
};
export const pi=Math.PI;
export const tidy=(v:number)=>Math.abs(v)<1e-10?0:v;
export const fmt=(v:number,places=4)=>String(Number(v.toFixed(places)));
export const pair=([x,y]:XY)=>"("+fmt(x)+", "+fmt(y)+")";
export function cartesian(r:number,theta:number):XY{
  if(r< -1e-10)throw new RangeError("Use a non-negative radius");
  return [tidy(r*Math.cos(theta)),tidy(r*Math.sin(theta))];
}
export function bearing([x,y]:XY,positive=false){
  if(x===0&&y===0)return null;
  const a=Math.atan2(y,x);
  if(a===-pi)return pi;
  return positive&&a<0?a+2*pi:tidy(a);
}
export function angleText(n:number,d=12,tex=false){
  if(!n)return "0";
  const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
  const g=gcd(Math.abs(n),d),u=Math.abs(n)/g,v=d/g;
  const top=(u===1?"":u)+(tex?"\\pi":"π");
  return (n<0?"-":"")+(v===1?top:tex?"\\frac{"+top+"}{"+v+"}":top+"/"+v);
}
export function trace(f:Radius,lo=0,hi=2*pi,steps=240){
  return Array.from({length:steps+1},(_,n)=>{
    const theta=lo+(hi-lo)*n/steps;
    return cartesian(f(theta),theta);
  });
}
export function polarPlot(focus:XY,direction:number|null,features:Partial<Omit<PolarSketch,"kind"|"focus"|"direction">>={}):PolarSketch{
  return {kind:"polar",unit:1,focus,direction,...features};
}
