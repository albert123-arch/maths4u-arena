import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {cycleTrial,snapCycle,snapHeight,tangentCuts,waveTrace,waveNumber,type AmAmplitudePeriodModel} from "@/lib/public-am-amplitude-period-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof cycleTrial>;

function Graph({d}:{d:Data}){
  const X=(x:number)=>46+360*x/d.hi,Y=(y:number)=>180-100*y/d.limit;
  const draw=(a:number,b:number,c:number,guide:boolean)=>waveTrace(d.fn,a,b,c,d.lo,d.hi,d.limit).map((piece,i)=>
    <polyline key={i} className={guide?s.other:s.line} data-curve={guide?"original":"current"}
      points={piece.map(([x,y])=>X(x).toFixed(2)+","+Y(y).toFixed(2)).join(" ")}/>);
  const levels=d.range?[-10,-5,0,5,10]:d.pair?[-6,-3,0,3,6]:d.tan?[-7,0,7]:[-1,0,1];
  const vline=(x:number)=>"M"+X(x)+" 80V280",hline=(y:number)=>"M46 "+Y(y)+"H406";
  const topX=d.fn===0?90:0;
  return <g>
    {levels.map(y=><g key={y}>
      <path d={hline(y)} className={y===0?s.axis:s.grid}/>
      <text x="22" y={Y(y)+6}>{waveNumber(y)}</text>
    </g>)}
    {[0,1,2,3,4].map(i=>{
      const t=i*d.hi/4;
      return <g key={i}>
        <path d={vline(t)} className={i===0?s.axis:s.grid}/>
        <text x={X(t)} y="308">{d.angle(t)}</text>
      </g>;
    })}
    <text x="423" y="186">x</text>
    {d.tan&&tangentCuts(d.b,0,d.hi).map(x=><path key={x} d={vline(x)} className={s.other} data-pole={x}/>)}
    {d.pair&&draw(1,1,0,true)}
    {draw(d.a,d.b,d.c,false)}
    {d.probe&&[d.first,d.second].map((x,n)=><g key={n} data-probe={x}>
      <path d={vline(x)} className={s.guide}/>
      <circle cx={X(x)} cy={Y(n?d.y2:d.y1)} r="7" className={s.point}/>
    </g>)}
    {d.range?<g data-height={d.a}>
      <path className={s.guide} d={hline(d.c)}/>
      <path className={s.span} d={"M"+X(topX)+" "+Y(d.c)+"V"+Y(d.max)}/>
      <circle cx={X(topX)} cy={Y(d.max)} r="6" className={s.point}/>
      <circle cx={X(topX+180)} cy={Y(d.min)} r="6" className={s.point}/>
    </g>:<path className={s.span} d={"M"+X(d.first)+" 70V55H"+X(d.second)+"V70"} data-gap={d.gap}/>}
  </g>;
}

export default function AmAmplitudePeriodLab({model,values,change}:ActivityProps<AmAmplitudePeriodModel>){
  const d=cycleTrial(model,values),{probe,range,tan,pair,mode}=d;
  const movable=probe||range;
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    change(1,probe?snapCycle(p.x):snapHeight(p.y,d.c));
  }
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle" aria-label={d.header+". "+d.note+". "+(mode===2?d.report:d.prompt)}
      style={movable?{touchAction:"none",cursor:"grab"}:undefined}
      onPointerDown={movable?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={movable?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="29">{d.header}</text>
      <Graph d={d}/>
      <text x="220" y="348">{d.note}</text>
      <text x="220" y="384">{mode===2?d.summary:d.prompt}</text>
    </svg>
    <div>
      {!tan&&<button type="button" onClick={()=>change(0,1-d.fn)}>{d.fn?"Use sine":"Use cosine"}</button>}
      <button type="button" onClick={()=>change(values.length-2,Number(!d.rad))}>{d.rad?"Use degrees":"Use radians"}</button>
    </div>
    <div>
      {probe&&<button type="button" onClick={()=>change(2,values[2]%4+1)}>Next gap</button>}
      {range&&<button type="button" onClick={()=>change(2,0)}>Centre on zero</button>}
      {!range&&!probe&&<button type="button" onClick={()=>change(pair?2:1,d.card%6+1)}>Next multiplier</button>}
      {(range||pair||tan)&&<button type="button" onClick={()=>change(tan?0:1,d.a%6+1)}>Next vertical factor</button>}
    </div>
    <div>{["Explore","Explain","Check values"].map((l,i)=>
      <button key={l} type="button" aria-pressed={mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {mode===2&&<p data-cycle-result>{d.report}</p>}
  </div>;
}
