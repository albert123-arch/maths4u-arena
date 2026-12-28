import {useRef} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {band,p1RevolutionLabs,revolutionTrial,revolutionView,volumeLabel as f,type P1RevolutionModel} from "@/lib/public-p1-revolution-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof revolutionTrial>;
function Surface({t,rotate}:{t:Trial;rotate:(v:number)=>void}){
  const start=useRef<{id:number;x:number;turn:number}|null>(null);
  const {rings,screen,rim,path}=revolutionView(t);
  const {lo,end,cut,turn,outer,inner}=t;
  const spokes=Array.from({length:16},(_,i)=>i*Math.PI/8);
  const hollow=rings.some(z=>z.inner>0);
  const trace=(angle:number,inside=false)=>rings.map(r=>screen(r.z,inside?r.inner:r.outer,angle));
  return <g data-orbit={turn} onPointerDown={e=>{
    e.stopPropagation();
    if(!e.isPrimary||e.button!==0)return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current={id:e.pointerId,x:e.clientX,turn};
  }} onLostPointerCapture={()=>{start.current=null;}}
  onPointerMove={e=>{
    const p=start.current;
    if(!p||e.pointerId!==p.id)return;
    const w=e.currentTarget.ownerSVGElement!.getBoundingClientRect().width;
    rotate((p.turn+Math.round(12*(e.clientX-p.x)/w)%12+12)%12);
  }}>
    <rect x="16" y="57" width="408" height="195" fill="transparent"/>
    <path d={"M"+screen(lo,0,0)+"L"+screen(end,0,0)} className={s.guide}/>
    {spokes.map((angle,i)=><polygon key={i} points={[...trace(angle),...trace(angle+Math.PI/8).reverse()].join(" ")}
      fill={jade} fillOpacity={.1+.04*Math.cos(angle)} stroke={jade} strokeOpacity=".22" strokeWidth=".7"/>)}
    {rings.filter((_,i)=>i%4===0).map(({z,outer:r,inner:q},i)=><g key={i}>
      <polygon points={rim(z,r)} fill="none" stroke={jade} opacity={i===0||i===6?1:.45} strokeWidth={i===0||i===6?2:1}/>
      {q>0&&<polygon points={rim(z,q)} fill="none" stroke={copper} strokeDasharray="4 3" strokeWidth="1.3"/>}
    </g>)}
    {hollow&&spokes.filter((_,i)=>i%4===0).map((angle,i)=><polyline data-bore key={i}
      points={trace(angle,true).join(" ")} fill="none" stroke={copper} strokeWidth="1.3" strokeDasharray="4 3"/>)}
    <path d={path(cut,outer)+(inner?path(cut,inner):"")} fill={copper} fillOpacity=".38" fillRule="evenodd" stroke={copper} strokeWidth="2.5" data-cut/>
    {outer===0&&<path d={"M"+screen(cut,0,0)+"h.1"} stroke={copper} strokeWidth="8" strokeLinecap="round"/>}
  </g>;
}
function Section({t}:{t:Trial}){
  const max=Math.max(.1,...Array.from({length:25},(_,i)=>band(t.shape,t.lo+(t.hi-t.lo)*i/24).outer));
  const R=89*t.outer/max,r=89*t.inner/max;
  const circle=(x:number)=>"M"+(220-x)+" 154a"+x+","+x+" 0 1,0 "+2*x+",0a"+x+","+x+" 0 1,0 "+(-2*x)+",0Z";
  return <>
    {R>0&&<path d={circle(R)+(r?circle(r):"")} fill={jade} fillRule="evenodd" stroke={jade} strokeWidth="2.5" fillOpacity=".2" data-washer/>}
    <path d={"M220 154h"+R} stroke={jade} strokeWidth="3"/>
    {r>0&&<path d={"M220 154v-"+r} stroke={copper} strokeWidth="3" data-inner/>}
    <circle cx="220" cy="154" r="4" className={s.dot}/>
  </>;
}
function Profile({t}:{t:Trial}){
  const {lo,hi,end,vertical,shape,cut}=t;
  const input=(h:number)=>Array.from({length:97},(_,i)=>lo+(h-lo)*i/96);
  const all=input(hi),visible=input(end);
  const levels=[0,...all.map(shape.far),...all.map(shape.near)];
  const min=Math.min(...levels),max=Math.max(...levels);
  const xy=(z:number,u:number)=>{
    const a=(z-lo)/(hi-lo),b=(u-min)/(max-min);
    return [58+324*(vertical?b:a),239-167*(vertical?a:b)].join(",");
  };
  const edge=(xs:number[],fn:(x:number)=>number)=>xs.map(z=>xy(z,fn(z))).join(" ");
  return <>
    <polygon data-region points={edge(visible,shape.far)+" "+edge(visible.reverse(),shape.near)} fill={jade} opacity=".2"/>
    <path d={"M"+xy(lo,0)+"L"+xy(hi,0)} className={s.guide}/>
    {[shape.near,shape.far].map((fn,i)=><polyline key={i} points={edge(all,fn)} className={s.line}/>)}
    <path d={"M"+xy(cut,shape.near(cut))+"L"+xy(cut,shape.far(cut))} stroke={copper} strokeWidth="5" data-segment/>
  </>;
}
export default function P1RevolutionLab({model,values,change}:ActivityProps<P1RevolutionModel>){
  const t=revolutionTrial(model,values),{step,k,turn,style,view}=t;
  const last=p1RevolutionLabs[model].fields[1][2];
  const names=["3D solid","Profile","Section"];
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,names[style],t.caption,t.report].join(". ")}
      caption={t.caption} lo={0} hi={12} probe={step} move={z=>change(0,z)} formatTick={i=>i===0?t.lo:t.hi}>
      <text x="220" y="48">{names[style]} · {t.lo} ≤ {t.shape.axis} ≤ {f(t.end)}</text>
      {style===0?<Surface t={t} rotate={v=>change(2,v)}/>:style===1?<Profile t={t}/>:<Section t={t}/>}
      <text x="220" y="278">Outer {f(t.outer)} · inner {f(t.inner)}</text>
      <text x="220" y="311">Area/π {f(t.area)} · volume/π {f(t.volume)}</text>
    </RailPlot>
    <p>{style===0?"Drag the solid to turn it. Move the rail to change the highlighted section.":
      style===1?"Rotate the shaded region about the indicated axis. The highlighted strip is perpendicular to it.":
      "Look along the rotation axis. A hollow centre removes a disc from the section."} Values are rounded where needed.</p>
    <div>{names.map((name,i)=><button type="button" key={name} aria-pressed={style===i} onClick={()=>change(3,i)}>{name}</button>)}</div>
    <div>
      {style===0&&<button type="button" onClick={()=>change(2,(turn+11)%12)}>Turn left</button>}
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      {style===0&&<button type="button" onClick={()=>change(2,(turn+1)%12)}>Turn right</button>}
    </div>
    <Modes view={view} choose={v=>change(4,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-volume-report>{t.report}</p>
    </>}
  </div>;
}
