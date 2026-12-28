import type {ActivityProps} from "@/lib/public-activities";
import {compoundAnglesTrial,type P3CompoundAnglesModel} from "@/lib/public-p3-compound-angles-tools";
import {deg,trigRead as read,trigValues} from "@/lib/public-p3-reciprocal-functions-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof compoundAnglesTrial>;
function Directions({t}:{t:Trial}){
  if(t.tangent&&!t.available)return <g>
    <text x="220" y="135">Check the two inputs first.</text>
    <text x="220" y="184">Use sine and cosine instead.</text>
  </g>;
  const scale=t.turn?105:105/Math.hypot(t.u!,t.v!);
  const x=220+(t.turn?t.c.cos:t.u!)*scale,y=161-(t.turn?t.c.sin:t.v!)*scale;
  const arc=Array.from({length:31},(_,i)=>{
    const angle=deg(t.A+i*t.sign*t.B/30);
    return (i?"L":"M")+(220+67*Math.cos(angle))+" "+(161-67*Math.sin(angle));
  }).join("");
  return <g>
    <path className={s.axis} d="M82 161H358M220 39V283"/>
    <circle cx="220" cy="161" r="105" className={s.grid}/>
    {t.turn?<g>
      <path className={s.other} d={"M220 161L"+(220+105*t.a.cos)+" "+(161-105*t.a.sin)}/>
      <path className={s.span} d={arc}/>
    </g>:<path className={s.other} d={"M220 161H"+x+"V"+y}/>}
    <path className={s.line} d={"M220 161L"+x+" "+y}/>
    <circle cx={x} cy={y} r="6" className={s.partner}/>
    <text x="220" y="300">{t.turn?"Turn through "+(t.sign*t.B)+"°":"Run "+read(t.u)+" · rise "+read(t.v)}</text>
  </g>;
}
function Products({t}:{t:Trial}){
  const X=(q:number)=>220+165*q;
  return <g>
    {[-1,-.5,0,.5,1].map(v=><g key={v}>
      <path className={v?s.grid:s.axis} d={"M"+X(v)+" 65V248"}/>
      <text x={X(v)} y="272">{v}</text>
    </g>)}
    <text x="220" y="50">First term = {read(t.first)}</text>
    <path d="M55 100H385M55 220H385" className={s.grid}/>
    <path d={"M220 100H"+X(t.first)} className={s.line}/>
    <circle cx={X(t.first)} cy="100" r="6" className={s.partner}/>
    <path className={s.other} d={"M"+X(t.first)+" 100H"+X(t.value)+"V220"}/>
    <path d={"M220 220H"+X(t.value)} className={s.line}/>
    <circle cx={X(t.value)} cy="220" r="6" className={s.point}/>
    <text x="220" y="300">Signed change = {read(t.second)}</text>
  </g>;
}
function Waves({t}:{t:Trial}){
  const X=(a:number)=>60+a*.9,Y=(v:number)=>162-105*v;
  const curve=(b:number)=>Array.from({length:181},(_,i)=>(i?"L":"M")+X(2*i)+" "+Y(trigValues(i*2+b)[t.wave])).join("");
  return <g>
    {[-1,0,1].map(v=><g key={v}>
      <path className={v?s.grid:s.axis} d={"M60 "+Y(v)+"H384"}/>
      <text x="36" y={Y(v)+6}>{v}</text>
    </g>)}
    {[0,90,180,270,360].map(a=><g key={a}>
      <path className={s.grid} d={"M"+X(a)+" 57V267"}/>
      <text x={X(a)} y="295">{a}°</text>
    </g>)}
    <path className={s.other} d={curve(0)}/>
    <path className={s.line} d={curve(t.sign*t.B)}/>
    <circle cx={X(t.A)} cy={Y(t.value)} r="7" className={s.partner}/>
  </g>;
}
export default function P3CompoundAnglesLab({model,values,change}:ActivityProps<P3CompoundAnglesModel>){
  const t=compoundAnglesTrial(model,values);
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={0} hi={24} probe={t.probe} move={v=>change(0,v)}>
      {t.shift?<Waves t={t}/>:t.turn||t.tangent?<Directions t={t}/>:<Products t={t}/>}
      <text x="220" y="325">{t.label}</text>
    </RailPlot>
    <p>{t.turn?"The solid radius ends at the combined angle.":t.tangent?"The direction is drawn to scale using a common factor for rise and run.":
      t.shift?"Solid curve for the combined angle, dashed curve for A.":"Follow the signed products from the upper track to the lower one."}</p>
    <div>
      <button type="button" onClick={()=>change(1,(values[1]+1)%7)}>Next B</button>
      <button type="button" onClick={()=>change(2,1-t.minus)}>Reverse turn</button>
      {t.shift&&<button type="button" onClick={()=>change(3,1-values[3])}>Swap function</button>}
    </div>
    <Modes view={t.view} choose={v=>change(values.length-1,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {t.view===2&&<p data-turn-report>{t.report} Readings use up to four decimal places.</p>}
  </div>;
}
