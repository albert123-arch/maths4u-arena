import type {ActivityProps} from "@/lib/public-activities";
import {workTrial,m1WorkByForcesLabs,type M1WorkByForcesModel} from "@/lib/public-m1-work-by-constant-forces-tools";
import {motionValue as f} from "@/lib/public-m1-motion";
import {Force,ForcePlane} from "./m1-force-plane";
import {copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1WorkByForcesLab({model,values,change}:ActivityProps<M1WorkByForcesModel>){
  const d=workTrial(model,values);
  const tick=(n:number)=>d.angle?15*n+"°":d.inverse?5*n+" N":d.route?d.length*n/12+" m":d.hill?f(n/15):n+" m";
  const k=d.inverse?2:d.sum?3:3.2;
  const end=220+k*d.along,top=193-k*d.force*Math.sin(Math.PI*d.theta/180);
  const dx=200*Math.sqrt(1-d.grade*d.grade),sy=155+10*d.height,ey=155-10*d.height;
  return <ForcePlane activity={m1WorkByForcesLabs[model]} trial={d} values={values} change={change} tick={tick} guide={d.guide}>
    {d.hill?<>
      <path d={"M80 "+sy+"h"+dx+"V"+ey} stroke={copper} strokeDasharray="6 4" strokeWidth="2" fill="none"/>
      <Force x={80} y={sy} length={200} angle={Math.asin(d.height/10)*180/Math.PI} label=""/>
      <circle cx="80" cy={sy} r="5" className={s.dot}/>
      <text x="113" y="48">Path = 10 m</text>
      <text x="335" y="48">{d.mass} kg</text>
      <text x="351" y="219">{10*d.mass} N</text>
      <Force x={351} y={91} length={20*d.mass} angle={-90} label="" colour={copper}/>
      <text x="220" y="272">Height change = {f(d.height)} m</text>
    </>:d.route?<>
      <text x="220" y="63">Outward · {d.length} m</text>
      <Force x={60} y={89} angle={0} length={320} label=""/>
      <path d="M380 89V155" className={s.axis} strokeDasharray="5 4"/>
      <Force x={380} y={155} angle={180} length={320*d.returning/d.length} label="" colour={copper}/>
      <circle cx={380-320*d.returning/d.length} cy="155" className={s.dot} r="5"/>
      <text x="220" y="195">Return · {d.returning} m</text>
      <text x="220" y="232">Displacement = {d.net} m · distance = {d.travel} m</text>
      <text x="220" y="270">Resistance = {d.R} N</text>
    </>:<>
      <text x="220" y="49">{d.force} N · {d.theta}° · travel {d.length} m</text>
      <path d="M38 193H402" className={s.axis}/>
      <path d={"M"+end+" "+top+"V215H220V193"} stroke={copper} strokeDasharray="5 4" strokeWidth="2" fill="none"/>
      <Force x={220} y={193} angle={d.theta} length={k*d.force} label=""/>
      <Force x={220} y={215} angle={d.along<0?180:0} length={k*Math.abs(d.along)} label="" colour={copper}/>
      <circle cx="220" cy="193" r="4" className={s.dot}/>
      <text x="220" y="251">Parallel component = {f(d.along)} N</text>
      {d.sum&&<text x="220" y="278">Pull {f(d.pull)} J · resistance {f(d.resist)} J</text>}
      {d.inverse&&<text x="220" y="278">Target = 100 J</text>}
    </>}
    <text x="220" y="315" data-sign={d.sign} fill={jade}>{d.sign} work = {f(d.W)} J</text>
  </ForcePlane>;
}
