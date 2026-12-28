import type {ActivityProps} from "@/lib/public-activities";
import {histogramTrial,histLabel as f,s1HistogramsLabs,type S1HistogramsModel} from "@/lib/public-s1-histograms-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof histogramTrial>;
function Boundaries({t}:{t:Trial}){
  const X=(k:number)=>38+16.5*k;
  return <>
    <text x="220" y="69">Record {t.first} to {t.last} · step {t.unit}</text>
    <text x="220" y="113">Display {t.stored} · {t.inside?"inside":"outside"}</text>
    <path className={s.axis} d="M30 201H409"/>
    <path stroke={jade} strokeWidth="8" d={"M"+X(1)+" 201H"+X(1+2*t.c)}/>
    {Array.from({length:12},(_,i)=><path key={i} d={"M"+X(i*2)+" 191v20"} className={s.axis}/>)}
    {[1,1+2*t.c].map((p,i)=><g key={i}>
      <circle cx={X(p)} cy="201" r="7" stroke={jade} strokeWidth="3" fill={i?paper:jade}/>
      <text x={X(p)} y="247">{i?t.hi:t.lo}</text>
    </g>)}
    <path className={s.span} data-true-value d={"M"+X(t.step)+" 141v37l-7 -9m7 9l7 -9"}/>
    <text x="220" y="303">Class width · {f(t.hi-t.lo)}</text>
  </>;
}
function Printed({t}:{t:Trial}){
  const w=32*t.cmWidth,h=32*t.cmHeight;
  return <>
    <text x="249" y="53">Frequency density per second</text>
    <rect x="116" y={256-h} width={w} height={h} fill={jade} fillOpacity=".22" stroke={jade} strokeWidth="3" data-paper-bar/>
    {Array.from({length:7},(_,i)=><g key={i}>
      <path className={s.grid} d={"M116 "+(256-i*32)+"h192M"+(116+i*32)+" 64v192"}/>
      <text x="87" y={262-i*32}>{i*t.k}</text>
      <text x={116+i*32} y="280">{2*i}</text>
    </g>)}
    <path className={s.axis} d="M116 64V256H308"/>
    <text x="220" y="313">Time (s) · grid step 1 cm</text>
  </>;
}
function Histogram({t}:{t:Trial}){
  const X=(v:number)=>53+355*v/t.edges.at(-1)!,Y=(d:number)=>237-159*d/t.cap;
  const detail=t.stretch?"Middle frequency · "+t.bars[1].n:t.cut?"Shaded "+(t.c?"from ":"below ")+t.step+" s":
    t.stat+" · midpoints "+f(t.measure(t.midpoint))+" · actual "+f(t.measure(t.raw));
  return <>
    <text x="220" y="53">Frequency density per second</text>
    {[0,t.cap/2,t.cap].map(d=><g key={d}>
      <text x="28" y={Y(d)+6}>{d}</text><path className={s.grid} d={"M53 "+Y(d)+"H408"}/>
    </g>)}
    {t.bars.map((b,i)=><g key={i}>
      <rect data-bar x={X(b.a)} y={Y(b.d)} width={X(b.b)-X(b.a)} height={237-Y(b.d)} fill={jade}
        fillOpacity={t.stretch&&i===1 ? .5 : .15} stroke={jade} strokeWidth="2"/>
      {t.cut&&<rect data-share x={X(b.a+(t.c?b.used:0))} y={Y(b.d)} width={X(t.c?b.w-b.used:b.used)-X(0)} height={237-Y(b.d)} fill={copper} fillOpacity=".55"/>}
      {t.mean&&<>
        <path className={s.guide} d={"M"+X(b.m)+" 237V"+Y(b.d)}/>
        <circle cx={X(b.actual)} cy={Y(b.d/2)} r="6" className={s.point}/>
      </>}
    </g>)}
    <path className={s.axis} d="M53 75V237H408"/>
    {t.cut&&<path className={s.span} d={"M"+X(t.step)+" 70V237"}/>}
    {t.edges.map(z=><text key={z} x={X(z)} y="263">{z}</text>)}
    <text x="220" y="291">Time (s)</text>
    <text x="220" y="320">{detail}</text>
  </>;
}
export default function S1HistogramsLab({model,values,change}:ActivityProps<S1HistogramsModel>){
  const t=histogramTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1HistogramsLabs[model].fields;
  const note=t.round?"Ticks are recorded values. The arrow tracks the true value. Include the solid endpoint and exclude the open one. Ties round up.":
    t.scale?"The printed rectangle is "+c+" cm wide and "+step+" cm high. One vertical centimetre represents "+k+" density units.":
    "Frequencies from left to right · "+t.bars.map(b=>b.n).join(", ")+". "+(t.mean?"Dashed lines mark midpoints. Dots show a possible position for all observations in each class.":
      t.cut?"Assume uniform spread within each bar for partial counts.":"The shaded middle bar keeps its area when you change the width.");
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.round?<Boundaries t={t}/>:t.scale?<Printed t={t}/>:<Histogram t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>{t.round?"Change precision":t.scale?"Change scale":"Next sample"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.round?"Change count":t.stretch?"Change frequency":t.scale?"Change width":t.cut?"Swap sides":c?"Use mean":"Use SD"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-hist-report>{t.report}</p>
    </>}
  </div>;
}
