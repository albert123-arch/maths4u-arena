import type {ActivityProps} from "@/lib/public-activities";
import {cobwebTrial,type P3CobwebsModel} from "@/lib/public-p3-iteration-diagrams-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3CobwebsLab({model,values,change}:ActivityProps<P3CobwebsModel>){
  const t=cobwebTrial(model,values),X=(x:number)=>111+218*x/t.top,Y=(y:number)=>260-218*y/t.top;
  const curve=Array.from({length:601},(_,n)=>t.top*n/600)
    .filter(x=>{const y=t.g(x);return y>=0&&y<=t.top})
    .map((x,n)=>(n?"L":"M")+X(x)+" "+Y(t.g(x))).join("");
  const ticks=Array.from({length:t.top+1},(_,n)=>n);
  const turn=(x:number,y:number,dx:number,dy:number)=>{
    const size=Math.hypot(dx,dy);
    if(size<17)return null;
    return <path fill={copper} transform={"translate("+(x+dx/2)+" "+(y+dy/2)+") rotate("+Math.atan2(dy,dx)*180/Math.PI+")"}
      d="M5 0L-4 4V-4Z"/>;
  };
  return <div className={s.lab}>
    <p><LessonFormula tex={"g(x)="+t.rule+",\\quad x_0="+t.start}/></p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption} lo={0} hi={6} probe={t.probe} move={n=>change(0,n)}>
      {ticks.map(n=><g key={n}>
        <path className={s.grid} d={"M111 "+Y(n)+"H329M"+X(n)+" 42V260"}/>
        <text x={X(n)} y="282">{n}</text>
      </g>)}
      <path className={s.axis} d="M111 40V260H335"/>
      <path className={s.guide} d="M111 260L329 42"/>
      <text x="79" y="51">{t.top}</text><text x="351" y="265">x</text>
      <text x="374" y="50">y = x</text>
      <path className={s.line} d={curve}/>
      {t.sequence.slice(1,t.probe+1).map((y,n)=>{
        const x=t.sequence[n],a=X(x),b=n?Y(x):260,u=X(y),v=Y(y);
        return <g key={n} data-turn={n+1}>
          <path d={"M"+a+" "+b+"V"+v+"H"+u} stroke={copper} strokeWidth="2.5" fill="none"/>
          {turn(a,b,0,v-b)}{turn(a,v,u-a,0)}
        </g>;
      })}
      <circle className={s.partner} cx={X(t.start)} cy="260" r="5"/>
      <circle className={s.point} cx={X(t.current)} cy={t.probe?Y(t.current):260} r="6"/>
      <text x="220" y="315">Step {t.probe} · Current = {t.fmt(t.current)}</text>
    </RailPlot>
    <p>Go vertically to the solid curve, then horizontally to the dashed diagonal. Each pair of moves gives one update. The gap is measured from the positive fixed point.</p>
    <div>
      <button type="button" onClick={()=>change(0,Math.min(6,t.probe+1))} disabled={t.probe===6}>Add step</button>
      <button type="button" onClick={()=>change(1,1-t.i)}>Switch rule</button>
      <button type="button" onClick={()=>change(2,1-t.j)}>Change start</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-web-report>{t.report} Fixed point ≈ {t.fmt(t.target)}. {t.loop?"The same pair repeats. ":""}Display rounded to at most six places.</p>}
  </div>;
}
