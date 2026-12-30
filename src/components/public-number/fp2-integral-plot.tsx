import {useId} from "react";
import type {IntegralPlot} from "@/lib/public-fp2-integral-plot";
import type {Point} from "@/lib/public-fp1-rational";
import {copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const tick=(x:number)=>Number(x.toFixed(2));
export function IntegralGraph({p}:{p:IntegralPlot}){
  const id="int"+useId().replace(/[^a-zA-Z0-9]/g,"");
  const {lo,hi,a,b,curve,slice}=p;
  const X=(x:number)=>74+324*(x-lo)/(hi-lo);
  const top=Math.max(.01,...curve.map(([,y])=>Math.abs(y)));
  const scale=Math.ceil(top*10)/10;
  const bottom=curve.some(([,y])=>y<0)?-scale:0;
  const Y=(y:number)=>276-216*(y-bottom)/(scale-bottom);
  const points=(pts:Point[])=>pts.map(([x,y])=>tick(X(x))+","+tick(Y(y))).join(" ");
  const area=points([[a,0],...slice,[b,0]]);
  return <>
    <defs>
      <clipPath id={id+"up"}><rect x="74" y="60" width="324" height={Y(0)-60}/></clipPath>
      <clipPath id={id+"down"}><rect x="74" y={Y(0)} width="324" height={276-Y(0)}/></clipPath>
    </defs>
    {Array.from({length:5},(_,i)=><g key={i}>
      <path d={"M74 "+(60+i*54)+"h324M"+(74+i*81)+" 60v216"} className={s.grid}/>
      {i%2===0&&<text x={74+i*81} y="305">{tick(lo+i*(hi-lo)/4)}</text>}
    </g>)}
    <path d={"M74 "+Y(0)+"H398"} className={s.axis}/>
    {lo<=0&&hi>=0&&<path d={"M"+X(0)+" 60V276"} className={s.axis}/>}
    <text x="38" y="66">{scale}</text><text x="38" y={Y(0)+6}>0</text>
    {bottom<0&&<text x="38" y="282">{bottom}</text>}
    <text x="422" y="305">{p.variable}</text><text x="38" y="39">{p.variable==="u"?"g":"f"}</text>
    <polygon data-integral="positive" points={area} clipPath={"url(#"+id+"up)"} fill="var(--jade)" opacity=".28"/>
    {bottom<0&&<polygon data-integral="negative" points={area} clipPath={"url(#"+id+"down)"} fill={copper} opacity=".36"/>}
    <polyline data-integrand points={points(curve)} className={s.line}/>
    {[a,b].map((x,i)=><g key={i}>
      <path d={"M"+X(x)+" 60V276"} className={s.guide}/>
      <circle data-limit={i?"b":"a"} cx={X(x)} cy={Y(slice[i?slice.length-1:0][1])} r="5" className={s.partner}/>
    </g>)}
  </>;
}
