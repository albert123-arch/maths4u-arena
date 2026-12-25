import type {ReactNode} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {lineCounts9,profile9,springReadings9,trendSets9,trip9,tripPoints9,widths9,type InterpretResults9Model,interpretResults9Labs} from "@/lib/public-s9-interpreting-and-discussing-results-tools";
import s from "./curve-plane.module.css";

function plot(xMax:number,yMax:number){
  const x=(n:number)=>51+348*n/xMax,y=(n:number)=>233-192*n/yMax;
  const point=(p:number[])=>x(p[0])+","+y(p[1]);
  const frame=(label:string,horizontal:string,vertical:string,dx:number,dy:number,children:ReactNode)=>
    <svg viewBox="0 0 440 303" role="img" aria-label={label}>
      <text x="51" y="22">{vertical}</text>
      {Array.from({length:1+Math.floor(xMax/dx)},(_,i)=><g key={i}>
        <path d={"M"+x(dx*i)+" 41V233"} className={s.grid}/>
        <text x={x(dx*i)} y="257" textAnchor="middle">{dx*i}</text>
      </g>)}
      {Array.from({length:Math.floor(yMax/dy)},(_,i)=><g key={i}>
        <path d={"M51 "+y(dy*(i+1))+"H399"} className={s.grid}/>
        <text x="42" y={y(dy*(i+1))+6} textAnchor="end">{dy*(i+1)}</text>
      </g>)}
      <path d="M51 41V233H399" className={s.axis}/>
      {children}
      <text x="225" y="292" textAnchor="middle">{horizontal}</text>
    </svg>;
  return {x,y,point,frame};
}
export default function InterpretResults9Lab({model,values:v,change}:ActivityProps<InterpretResults9Model>){
  const [a,b,c,d]=v;
  if(model==="s9PointCloud"){
    const row=trendSets9[a-1],{x,y,frame}=plot(9,12);
    return <div className={s.lab}>
      {frame("Set "+a+" with y-values "+row.slice(0,c).join(", ")+" for consecutive x from 1","x","y",1,2,
        <>{row.slice(0,c).map((z,i)=><circle key={i} cx={x(i+1)} cy={y(z)} r={i+1===b?8:6} className={i+1===b?s.point:s.dot}/>)}</>)}
      <p>{b<=c?"Selected pair ("+b+", "+row[b-1]+")":"The selected point is not yet plotted."}</p>
      <button type="button" onClick={()=>change(0,a%5+1)}>Next pattern</button>
      <button type="button" onClick={()=>change(2,c%8+1)}>Plot next</button>
      <button type="button" onClick={()=>change(2,8)}>Plot all</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Describe all eight</button>
      {!!d&&<p>{interpretResults9Labs.s9PointCloud.result(v)}</p>}
    </div>;
  }
  if(model==="s9TripGraph"){
    const r=trip9(v),{x,y,point,frame}=plot(100,b?24:12);
    return <div className={s.lab}>
      {frame("Time in minutes and distance from depot in km. "+tripPoints9.map(p=>p.join(", ")).join(". "),"Time (minutes)","Distance (km)",10,b?4:2,<>
        <polyline className={s.line} points={tripPoints9.map(point).join(" ")}/>
        {!!b&&<polyline className={s.other} points={[...tripPoints9.slice(0,4),[100,24]].map(point).join(" ")}/>}
        <path className={s.guide} d={"M"+x(a)+" 233V"+y(r.distance)+"H51"}/>
        <circle className={s.point} r="6" cx={x(a)} cy={y(r.distance)}/>
        {!!b&&<circle className={s.dot} r="5" cx={x(a)} cy={y(r.travelled)}/>}
      </>)}
      <p>Solid · {r.distance} km from depot</p>
      {!!b&&<p>Dashed · {r.travelled} km travelled</p>}
      <button type="button" onClick={()=>change(0,Math.min(100,a+10))} disabled={a===100}>Ten minutes later</button>
      <button type="button" aria-pressed={!!b} onClick={()=>change(1,1-b)}>Compare total</button>
    </div>;
  }
  if(model==="s9PictureScale"){
    return <div className={s.lab}>
      <p>Scale {c?"areas":"diameters"} with counts</p>
      <svg role="img" viewBox="0 0 440 225" aria-label={"Counts "+a+" and "+b+" shown using proportional "+(c?"areas":"diameters")}>
        {[a,b].map((n,i)=><g key={i} transform={"translate("+(110+220*i)+" 98)"}>
          <circle r={86*(n/Math.max(a,b))**(c ? .5 : 1)} stroke="currentColor" fill="var(--jade)" fillOpacity=".55"/>
          <text textAnchor="middle" y="112">{i?"Second":"First"} · {n}</text>
        </g>)}
      </svg>
      <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Scale by area</button>
      <p>{interpretResults9Labs.s9PictureScale.result(v)}</p>
    </div>;
  }
  if(model==="s9SpringLine"){
    const r=lineCounts9(v),{x,y,frame}=plot(10,30);
    return <div className={s.lab}>
      {frame("Spring lengths in cm for loads 1 to 8 N are "+springReadings9.join(", ")+". Slope "+a+", intercept "+b,"Load (N)","Length (cm)",1,5,<>
        <path d={"M"+x(0)+" "+y(b)+" L"+x(10)+" "+y(10*a+b)} className={s.line}/>
        {springReadings9.map((z,i)=><circle key={i} cx={x(i+1)} cy={y(z)} r="5" className={s.dot}/>)}
        {!!d&&<><path d={"M"+x(c)+" 233V"+y(r.prediction)+"H51"} className={s.other}/><circle className={s.point} r="7" cx={x(c)} cy={y(r.prediction)}/></>}
      </>)}
      <p>Length = {a} × load + {b} · {r.above} above, {r.below} below</p>
      <button type="button" onClick={()=>change(0,Math.min(2.5,a+.5))} disabled={a===2.5}>Steepen line</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Predict length</button>
      {!!d&&<p>{r.prediction} cm · {c<1||c>8?"outside":"inside"} the observed load range</p>}
    </div>;
  }
  if(model==="s9ResultProfiles"){
    const {x,y,point,frame}=plot(8,6),names="ABC";
    return <div className={s.lab}>
      {frame([a,b].map(i=>names[i-1]+" frequencies "+profile9(i).row.join(", ")).join(". "),"Score","Frequency",1,1,<>
        {[a,b].map((i,j)=><g key={j}>
          <polyline points={profile9(i).row.map((n,k)=>point([k,n])).join(" ")} className={j?s.other:s.line}/>
          {profile9(i).row.map((n,k)=>j?<rect key={k} x={x(k)-4} y={y(n)-4} width="8" height="8" className={s.point}/>:<circle key={k} cx={x(k)} cy={y(n)} r="6" className={s.partner}/>)}
        </g>)}
        <path className={s.guide} d={"M"+x(c)+" 41V233"}/>
      </>)}
      <p>Score {c} · solid {names[a-1]} has {profile9(a).row[c]} · dashed {names[b-1]} has {profile9(b).row[c]}</p>
      <button type="button" onClick={()=>change(1,b%3+1)}>Next comparison</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Show summaries</button>
      {!!d&&<p>{interpretResults9Labs.s9ResultProfiles.result(v)}</p>}
    </div>;
  }
  const r=widths9(v),{x,y,frame}=plot(8,b?6:24);
  return <div className={s.lab}>
    <p>{b?"Area represents frequency":"Trial chart · raw count heights distort areas"}</p>
    {frame("Intervals 0 to 2, 2 to 4, 4 to 8 minutes. Counts "+r.counts.join(", ")+". Heights show "+(b?"count per minute":"raw count"),"Time (minutes)",b?"Count per minute":"Raw count",2,b?1:4,
      <>{(b?r.density:r.counts).map((h,i)=><rect key={i} x={x(2*i)} width={x(r.widths[i])-x(0)} y={y(h)} height={y(0)-y(h)} stroke="currentColor" fill={c===i+1?"var(--copper)":"var(--jade)"} fillOpacity=".45"/>)}</>)}
    <button type="button" aria-pressed={!!b} onClick={()=>change(1,1-b)}>Use count per minute</button>
    <button type="button" onClick={()=>change(2,c%3+1)}>Next interval</button>
    <p>{interpretResults9Labs.s9ClassWidths.result(v)}</p>
  </div>;
}
