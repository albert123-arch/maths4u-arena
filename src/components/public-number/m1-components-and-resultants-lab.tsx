import type {ActivityProps} from "@/lib/public-activities";
import {componentTrial,m1ForceComponentsLabs,type M1ForceComponentsModel} from "@/lib/public-m1-components-and-resultants-tools";
import {Force,ForcePlane} from "./m1-force-plane";
import {copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1ForceComponentsLab({model,values,change}:ActivityProps<M1ForceComponentsModel>){
  const t=componentTrial(model,values);
  const tick=(n:number)=>t.horiz?10*(n-4):n*(t.triangle?20:10)+"°";
  const k=2.25,u=220+k*t.x,v=180-k*t.y;
  const start=t.ref&&t.i?90:t.signs&&t.i?(t.j?-180:180):0;
  const trail=Array.from({length:31},(_,n)=>{
    const a=(start+(t.angle-start)*n/30)*Math.PI/180;
    return (220+32*Math.cos(a))+","+(180-32*Math.sin(a));
  });
  const lane=t.triangle&&t.y===0?56:0;
  return <ForcePlane activity={m1ForceComponentsLabs[model]} trial={t} values={values} change={change}
    guide={t.guide+" Right and up are positive. Results use up to two decimal places."} tick={tick}>
    {t.triangle?<g>
      <Force angle={0} label="P" length={90} x={165} y={180-lane}/>
      <Force angle={t.angle} label="Q" length={3*t.Q} x={255} y={180+lane}/>
      <Force angle={t.direction??0} label="R" length={3*t.magnitude} x={165} colour={copper} offset={52}/>
      {lane>0&&<path className={s.guide} d="M165 124V180M255 124V236"/>}
      <circle className={s.dot} cx="165" cy="180" r="4"/>
    </g>:<>
      <path d="M44 180H400M220 40V319" className={s.grid}/>
      <text x="412" y="186">H</text><text x="197" y="54">V</text>
      <path d={"M220 "+v+"H"+u+"V180"} className={s.guide}/>
      {!t.horiz&&<polyline points={trail.join(" ")} stroke={copper} strokeWidth="3" fill="none"/>}
      <Force angle={t.direction??0} length={t.magnitude*k} label={t.horiz?"R":"P"}/>
      {t.restore&&!!t.j&&<Force angle={t.direction!+180} length={t.magnitude*k} label="B" colour={copper}/>}
      <circle className={s.dot} cx="220" cy="180" r="4"/>
    </>}
  </ForcePlane>;
}
