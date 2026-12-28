import type {ActivityProps} from "@/lib/public-activities";
import {p3RFormLabs,rFormTrial,type P3RFormModel} from "@/lib/public-p3-r-form-tools";
import {deg,trigRead} from "@/lib/public-p3-reciprocal-functions-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof rFormTrial>;
function Coefficients({t}:{t:Trial}){
  const first=t.sine?t.a:t.b,second=t.sine?t.b:t.a;
  const X=(v:number)=>220+111*v/t.R,Y=(v:number)=>164-111*v/t.R;
  const phi=deg(t.sine?90-t.x:t.x),p=Math.cos(phi),q=Math.sin(phi);
  return <g>
    <circle cx="220" cy="164" r="111" className={s.grid}/>
    <path className={s.axis} d="M75 164H365M220 41V287"/>
    <path className={s.other} d={"M220 164H"+X(first)+"V"+Y(second)}/>
    <path className={s.line} d={"M220 164L"+X(first)+" "+Y(second)}/>
    <path className={s.guide} d={"M"+X(-p*t.R)+" "+Y(-q*t.R)+"L"+X(p*t.R)+" "+Y(q*t.R)}/>
    <path className={s.guide} d={"M"+X(first)+" "+Y(second)+"L"+X(p*t.y)+" "+Y(q*t.y)}/>
    <circle cx={X(first)} cy={Y(second)} r="7" className={s.partner}/>
    <circle cx={X(p*t.y)} cy={Y(q*t.y)} r="5" className={s.point}/>
    <text x="220" y="301">Horizontal {first} · vertical {second}</text>
  </g>;
}
function Wave({t}:{t:Trial}){
  const X=(v:number)=>67+v*312/360;
  const scale=t.level?1.6*t.R:t.R,Y=(y:number)=>164-103*(y-t.offset)/scale;
  const draw=(base:boolean)=>Array.from({length:181},(_,i)=>{
    const x=i*2,h=base?t.offset+t.R*(t.useCos?Math.cos(deg(x)):Math.sin(deg(x))):t.at(x);
    return (i?"L":"M")+X(x)+" "+Y(h);
  }).join("");
  return <g>
    {t.range&&<rect data-range={t.hi-t.lo} x={X(t.lo)} y="56" width={X(t.hi)-X(t.lo)} height="216" fill={jade} opacity=".15"/>}
    {[0,90,180,270,360].map(x=><g key={x}>
      <path className={x?s.grid:s.axis} d={"M"+X(x)+" 53V275"}/>
      <text x={X(x)} y="297">{x}°</text>
    </g>)}
    {[-t.R,0,t.R].map(v=><g key={v}>
      <path className={v?s.grid:s.guide} d={"M67 "+Y(t.offset+v)+"H379"}/>
      <text x="59" textAnchor="end" y={Y(t.offset+v)+6}>{Number((t.offset+v).toFixed(2))}</text>
    </g>)}
    {t.level&&<path className={s.other} d={"M67 "+Y(t.target)+"H379"}/>}
    {t.phase&&<path className={s.other} d={draw(true)}/>}
    <path className={s.line} d={draw(false)}/>
    {(t.range?[t.lo,t.hi]:t.hits).map(x=><circle key={x} data-mark cx={X(x)} cy={Y(t.at(x))} r="7" className={s.point}/>)}
    <path d={"M"+X(t.x)+" 53V275"} stroke={jade} strokeWidth="2" opacity=".55"/>
    <circle cx={X(t.x)} cy={Y(t.y)} r="5" className={s.partner}/>
    <text x="220" y="320">{t.range?t.lo+"° ≤ x ≤ "+t.hi+"°":t.level?"0° ≤ x < 360°":"Midline = "+t.offset}</text>
  </g>;
}
export default function P3RFormLab({model,values,change}:ActivityProps<P3RFormModel>){
  const t=rFormTrial(model,values),fields=p3RFormLabs[model].fields;
  const next=(i:number)=>change(i,values[i]===fields[i][2]?fields[i][1]:values[i]+1);
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={0} hi={24} probe={t.probe} move={v=>change(0,v)}>
      {t.sine||t.cosine?<Coefficients t={t}/>:<Wave t={t}/>}
      {(t.sine||t.cosine)&&<text x="220" y="325">{t.label}</text>}
    </RailPlot>
    <p>{t.sine||t.cosine?"The solid radius has length R. The smaller dot is its projection on the moving dashed line.":
      t.label+". "+(t.range?"Only the shaded interval counts.":t.level?"The dashed level marks the target.":"The dashed wave has zero phase shift.")}</p>
    <div>
      <button type="button" onClick={()=>next(1)}>Next pair</button>
      {fields.length>=4&&<button type="button" onClick={()=>next(2)}>{t.phase?"Swap form":t.level?"Next level":"Next interval"}</button>}
      {t.phase&&<button type="button" onClick={()=>next(3)}>Move midline</button>}
    </div>
    <Modes view={t.view} choose={v=>change(fields.length-1,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {t.view===2&&<p data-phase-report>{t.report} R form value = {trigRead(t.direct)}. Readings use up to four decimal places.</p>}
  </div>;
}
