import type {ActivityProps} from "@/lib/public-activities";
import {roughTrial,m1RoughEquilibriumLabs,type M1RoughEquilibriumModel} from "@/lib/public-m1-rough-equilibrium-tools";
import {FrictionScale} from "./m1-friction-scale";
import {Force,ForcePlane} from "./m1-force-plane";
import {copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1RoughEquilibriumLab({model,values,change}:ActivityProps<M1RoughEquilibriumModel>){
  const t=roughTrial(model,values);
  const tick=(n:number)=>t.grip?n*t.W/10:t.total?3*n:t.measure?5*(n+1):5*n;
  const k=84/Math.max(t.R,t.W,t.P),a=Math.atan2(t.vertical,t.along)*180/Math.PI;
  const y=t.measure?180:140;
  return <ForcePlane activity={m1RoughEquilibriumLabs[model]} trial={t} values={values} change={change} tick={tick} guide={t.guide}>
    {t.total?<>
      <Force y={242} angle={90} length={2.5*t.R} label="R"/>
      <Force y={242-2.5*t.R} angle={t.j?180:0} length={2.5*t.P} label="f" offset={27}/>
      {t.P>0&&<Force y={242} angle={90+(t.j?1:-1)*t.angle} length={2.5*t.C} label="C" colour={copper} offset={48}/>}
      <circle className={s.dot} cx="220" cy="242" r="4"/>
    </>:t.grip?<g>
      {[["P",t.P],["G",-t.W*3/5],["f",t.test?.possible?t.required:null]].map(([label,value],index)=>{
        const v=Number(value),row=67+67*index;
        return <g key={label}>
          <path d={"M88 "+row+"H352"} className={s.grid}/>
          <text x="55" y={row+6}>{label}</text>
          <Force angle={v<0?180:0} y={row} length={Math.abs(v)*100/t.W} label="" colour={index===2?copper:undefined}/>
          {value===null?<text x="220" y={row+6}>Unavailable</text>:v===0?<text x="220" y={row+6}>0 N</text>:
            <circle cx="220" cy={row} r="3" fill="currentColor"/>}
        </g>;
      })}
    </g>:<>
      <path className={s.axis} d={"M70 "+(y+12)+"H370"}/>
      <Force angle={90} y={y} length={k*t.R} label="R"/>
      <Force angle={-90} y={y} length={k*t.W} label="W" colour={copper}/>
      <Force angle={a} y={y} length={k*t.P} label="P"/>
      {(t.measure||t.test?.possible)&&<Force y={y} angle={t.required>0?0:180} length={k*Math.abs(t.required)} label="f" colour={copper}/>}
      <circle className={s.dot} cx="220" cy={y} r="4"/>
    </>}
    {t.test&&<FrictionScale limit={t.test.limit} required={t.required}/>}
  </ForcePlane>;
}
