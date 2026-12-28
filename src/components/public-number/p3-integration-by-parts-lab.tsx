import type {ActivityProps} from "@/lib/public-activities";
import {partsTrial,type P3PartsModel} from "@/lib/public-p3-integration-by-parts-tools";
import {slopeRead as read} from "@/lib/public-p3-elementary-derivatives-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3PartsLab({model,values,change}:ActivityProps<P3PartsModel>){
  const t=partsTrial(model,values);
  const bars=[t.product,t.remainder,t.integral],scale=174/Math.max(...bars.map(Math.abs),.001);
  return <div className={s.lab}>
    <p><LessonFormula tex={"u="+t.left+",\\qquad v'="+t.right}/></p>
    <p><LessonFormula tex={"v="+t.primitive+",\\quad a="+t.a+",\\quad b="+t.b}/></p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption}
      lo={0} hi={8} probe={t.probe} move={n=>change(0,n)} formatTick={n=>t.a+n/4}>
      <text x="48" y="53">−</text><text x="220" y="53">0</text><text x="392" y="53">+</text>
      {bars.map((value,n)=>{
        const y=105+82*n,len=scale*value;
        return <g key={n}>
          <text x="220" y={y-24}>{["Product change","Remainder","Difference"][n]} = {read(value)}</text>
          <path className={s.grid} d={"M42 "+y+"H398"}/>
          <rect x={Math.min(220,220+len)} y={y-11} width={Math.abs(len)} height="22" rx="3" fill={n===1?copper:jade}/>
          <path className={s.axis} d={"M220 "+(y-16)+"v32"}/>
          <circle className={s.point} cx={220+len} cy={y} r="4"/>
        </g>;
      })}
      <text x="220" y="315">Upper bound b = {t.b}</text>
    </RailPlot>
    <p>Drag the upper bound. All bars share one scale, adjusted to the longest bar. Subtract the middle value from the first.</p>
    <div>
      <button type="button" onClick={()=>change(1,1-t.i)}>Switch factor</button>
      <button type="button" onClick={()=>change(2,1-t.j)}>{t.j?"Remove extra 1":"Add 1 to v"}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={"\\int_a^b uv'\\,dx=[uv]_a^b-\\int_a^b u'v\\,dx"}/></p></>}
    {t.view===2&&<p data-parts-report>{t.report} Adding 1 to v adds the same change in u to both terms. Values are rounded to at most four decimal places.</p>}
  </div>;
}
