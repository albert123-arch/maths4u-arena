import type {ActivityProps} from "@/lib/public-activities";
import {connectionTrial,m1StraightConnectionsLabs,type M1StraightConnectionsModel} from "@/lib/public-m1-straight-line-connections-tools";
import {motionValue as f} from "@/lib/public-m1-motion";
import {Force,ForcePlane} from "./m1-force-plane";
import {copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1StraightConnectionsLab({model,values,change}:ActivityProps<M1StraightConnectionsModel>){
  const d=connectionTrial(model,values);
  const tick=(n:number)=>(d.tow?12+n:d.independent?3*n:2*n)+" N";
  const k=73/Math.max(10,Math.abs(d.F),Math.abs(d.G),Math.abs(d.T));
  return <ForcePlane activity={m1StraightConnectionsLabs[model]} trial={d} values={values} change={change} tick={tick} guide={d.guide}>
    <path className={s.axis} d="M35 92H405"/>
    <path data-link={d.state} d={d.loose?"M156 70Q220 101 284 70":"M156 70H284"}
      fill="none" stroke={copper} strokeWidth={d.rigid?6:2}/>
    <text x="220" y="128">External resultants</text>
    <text x="220" y="229">{d.state} · connection forces</text>
    {[0,1].map(n=>{
      const x=n?328:112,F=n?d.F:d.G,T=n?-d.T:d.T;
      return <g key={n}>
        <rect x={x-44} y="48" width="88" height="43" rx="4" fill={paper} stroke={jade} strokeWidth="2"/>
        <text x={x} y="76">{n?"A":"B"} · {n?d.front:d.rear} kg</text>
        <Force x={x} y={157} angle={F<0?180:0} length={k*Math.abs(F)} label=""/>
        <circle cx={x} cy="157" r="3" className={s.dot}/>
        <text x={x} y="190">{f(F)} N</text>
        <Force x={x} y={255} angle={T<0?180:0} length={k*Math.abs(T)} label="" colour={copper}/>
        <circle cx={x} cy="255" r="3" className={s.dot}/>
        <text data-connector={f(T)} x={x} y="283">{f(T)} N</text>
        <text x={x} y="315">a = {f(n?d.a:d.b)} m/s²</text>
      </g>;
    })}
  </ForcePlane>;
}
