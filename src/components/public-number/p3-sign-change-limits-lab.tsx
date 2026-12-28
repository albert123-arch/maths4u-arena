import type {ActivityProps} from "@/lib/public-activities";
import {signLimitTrial,type P3SignLimitsModel} from "@/lib/public-p3-sign-change-limits-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3SignLimitsLab({model,values,change}:ActivityProps<P3SignLimitsModel>){
  const t=signLimitTrial(model,values),lo=Math.min(-1.5,t.a-.25),hi=Math.max(1.5,t.b+.25);
  const xs=Array.from({length:80*(hi-lo)+1},(_,n)=>lo+n/80);
  const ys=xs.map(x=>t.f(x)??0),min=t.pole?-6:Math.min(-.75,...ys),max=t.pole?6:Math.max(.75,...ys);
  const X=(x:number)=>50+340*(x-lo)/(hi-lo),Y=(y:number)=>229-165*(y-min)/(max-min);
  const branch=(left:boolean)=>xs.filter(x=>left?x<0:x>0).filter(x=>{
    const y=t.f(x);return y!==null&&y>=min&&y<=max;
  }).map((x,n)=>(n?"L":"M")+X(x)+" "+Y(t.f(x)!)).join("");
  return <div className={s.lab}>
    <p><LessonFormula tex={"f(x)="+t.expr+(t.excluded?",\\quad x\\ne 0":"")}/></p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption}
      lo={0} hi={8} probe={t.probe} move={n=>change(0,n)} formatTick={n=>(1+n)/4}>
      <text x="220" y="48">Interval from {t.a} to {t.b}</text>
      <rect x={X(t.a)} y="61" width={X(t.b)-X(t.a)} height="172" fill={jade} opacity=".13"/>
      <path className={s.axis} d={"M45 "+Y(0)+"H395"}/>
      <path className={t.pole?s.other:s.axis} d={"M"+X(0)+" 60V233"}/>
      <text x="412" y={Y(0)+4}>x</text>
      {t.excluded?[true,false].map(left=><path key={String(left)} className={s.line} data-branch={left?"left":"right"} d={branch(left)}/>):
        <path className={s.line} d={xs.map((x,n)=>(n?"L":"M")+X(x)+" "+Y(ys[n])).join("")}/>}
      {[t.a,t.b].map(x=>{
        const y=t.f(x);
        return <g key={x}>
          <path className={s.guide} d={"M"+X(x)+" 61V233"}/>
          {y!==null&&<circle className={s.point} r="6" cx={X(x)} cy={Y(y)}/>}
        </g>;
      })}
      {t.hole&&<circle data-hole="0" cx={X(0)} cy={Y(-t.i)} fill={paper} stroke={copper} strokeWidth="3" r="7"/>}
      {Array.from({length:Math.floor(hi)-Math.ceil(lo)+1},(_,n)=>Math.ceil(lo)+n).map(x=>
        <g key={x}><path className={s.axis} d={"M"+X(x)+" "+Y(0)+"v5"}/><text x={X(x)} y="255">{x}</text></g>)}
      <text x="110" y="283">f({t.a})</text><text x="330" y="283">f({t.b})</text>
      <text x="110" y="311">{t.value(t.fa)}</text><text x="330" y="311">{t.value(t.fb)}</text>
    </RailPlot>
    <p>Drag to change the radius of the shaded interval. Compare both signs with the shape between them. The axes rescale to fit the graph.</p>
    <div>
      <button type="button" onClick={()=>change(1,1-t.i)}>Switch rule</button>
      <button type="button" onClick={()=>change(2,1-t.j)}>Centre on {1-t.j}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-limits-report>{t.report} {t.endpoint?"There is also a root at an endpoint. ":""}Heights are rounded to at most four decimal places.</p>}
  </div>;
}
