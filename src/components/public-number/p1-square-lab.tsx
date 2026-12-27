import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {p1SquareLabs,squareData,type P1SquareModel} from "@/lib/public-p1-square-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P1SquareLab({model,values,change}:ActivityProps<P1SquareModel>){
  const id=useId(),d=squareData(model,values);
  const {h,k,f,centre,step,left,right,mirror,repair,trace,cut,windowed,trial}=d;
  const [,lo,hi]=p1SquareLabs[model].fields[0];
  const samples=[0,k,d.c,k+4*d.a];
  if(repair)samples.push(trial,d.c+trial-k);
  else if(cut)samples.push(step);
  else samples.push(f(left),f(right));
  const bottom=2*Math.floor((Math.min(...samples)-1)/2),top=2*Math.ceil((Math.max(...samples)+1)/2);
  const X=(x:number)=>206+24*x,Y=(y:number)=>278-222*(y-bottom)/(top-bottom);
  const point=(x:number,y=f(x))=>X(x)+" "+Y(y);
  const curve=(l:number,r:number,dy=0)=>{
    const m=(l+r)/2,control=2*f(m)-(f(l)+f(r))/2;
    return "M"+point(l,f(l)+dy)+" Q"+point(m,control+dy)+" "+point(r,f(r)+dy);
  };
  const ticks=[bottom,(bottom+top)/2,top];
  const dots=cut?d.roots:repair?[0]:[...new Set([left,right,...(!mirror&&d.included?[h]:[])])];
  return <div className={s.lab}>
    <p><LessonFormula tex={"f(x)="+d.expanded}/></p>
    {repair&&<p>Trial <LessonFormula tex={"g(x)="+d.square(trial)}/></p>}
    <RailPlot title={p1SquareLabs[model].title} desc={d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={n=>change(0,n)}>
      <defs><clipPath id={id}><rect x="62" y="46" width="336" height="242"/></clipPath></defs>
      {[-6,-4,-2,0,2,4,6,8].map(x=><g key={x}>
        <path d={"M"+X(x)+" 56V278"} className={s.grid}/><text x={X(x)} y="311">{x}</text>
      </g>)}
      {ticks.map(y=><g key={y}>
        <path d={"M62 "+Y(y)+"H398"} className={s.grid}/><text x="53" textAnchor="end" y={Y(y)+6}>{y}</text>
      </g>)}
      <path className={s.axis} d={"M62 "+Y(0)+"H403l-7 -4m7 4l-7 4 M206 278V45l-5 7m5 -7l5 7"}/>
      <text x="418" y={Y(0)+6}>x</text><text x="224" y="48">y</text>
      <g clipPath={"url(#"+id+")"}>
        {windowed&&<rect x={X(left)} width={X(right)-X(left)} y="46" height="242" fill={copper} opacity=".12"/>}
        <path className={s.guide} d={"M"+X(centre)+" 46V288"} opacity=".65"/>
        <path className={s.line} d={curve(-6,8)} opacity={windowed?0.34:1}/>
        {windowed&&<path className={s.line} d={curve(left,right)}/>}
        {repair&&<path className={s.other} d={curve(-6,8,trial-k)}/>}
        {(mirror||trace)&&<path className={s.span} d={"M"+point(left)+" L"+point(right)}/>}
        {cut&&<path className={s.other} d={"M62 "+Y(step)+"H398"}/>}
        {dots.map(x=><circle key={x} r="6" cx={X(x)} cy={Y(f(x))} className={s.point}/>)}
        {repair&&<circle r="5" cx={X(0)} cy={Y(d.c+trial-k)} className={s.partner}/>}
        {cut&&<circle r="5" cx={X(h)} cy={Y(k)} className={s.partner}/>}
      </g>
    </RailPlot>
    <div>
      <button type="button" onClick={()=>change(1,d.card%d.count+1)}>Next curve</button>
      {cut&&<button type="button" onClick={()=>change(0,0)}>Find zeros</button>}
      {trace&&<button type="button" onClick={()=>change(0,0)}>Find vertex</button>}
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p>{d.hint}</p>}
    {d.view===2&&<>
      <p data-square-report>{d.report}</p>
      <p><LessonFormula tex={"f(x)="+d.square(k)}/></p>
      {windowed&&<p>Endpoint heights {f(left)} and {f(right)}. Vertex {d.included?"included":"outside"}.</p>}
    </>}
  </div>;
}
