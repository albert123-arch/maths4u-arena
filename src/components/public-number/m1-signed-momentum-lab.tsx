import type {ActivityProps} from "@/lib/public-activities";
import {momentumTrial,m1SignedMomentumLabs,type M1SignedMomentumModel} from "@/lib/public-m1-signed-momentum-tools";
import {motionValue as f} from "@/lib/public-m1-motion";
import {ForcePlane} from "./m1-force-plane";
import {Arrow,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1SignedMomentumLab({model,values,change}:ActivityProps<M1SignedMomentumModel>){
  const d=momentumTrial(model,values);
  const tick=(n:number)=>d.grams?250*(n+1)+" g":d.fixed?n+1+" kg":(d.cancel?n/2:n-6)+" m/s";
  const rows=d.pair?[
    ["A",d.p,d.m+" kg × "+f(d.v)+" m/s",24],
    ["B",d.q,d.massB+" kg × "+f(d.velB)+" m/s",24],
    ["Total",d.total,"Signed sum",24]
  ] as const:[
    ["Mass",d.m,"In kilograms",d.fixed?13:4],
    ["Velocity",d.v,"Metres per second",d.fixed?24:6],
    ["Momentum",d.p,"Kilogram metres per second",24]
  ] as const;
  return <ForcePlane activity={m1SignedMomentumLabs[model]} trial={d} values={values} change={change} guide={d.guide} tick={tick}>
    {rows.map(([name,value,label,limit],n)=>{
      const y=102+98*n,h=(178-y)/24,x=d.direction*value*6.4/limit;
      return <g key={name} data-quantity={name} data-value={f(value)}>
        <text x="220" y={y-47}>{name} = {f(value)} {d.pair?"kg m/s":""}</text>
        <text x="220" y={y-22}>{label}</text>
        {name==="Mass"?<>
          <rect x="64" y={y-5} width="312" height="10" rx="3" fill="currentColor" opacity=".12"/>
          <rect x="64" y={y-5} width={312*value/limit} height="10" rx="3" fill={copper}/>
        </>:<>
          <path className={s.grid} d={"M64 "+y+"H376"}/>
          <path className={s.axis} d={"M220 "+(y-10)+"v20"}/>
          <Arrow start={[0,h]} end={[x,h]} colour={n===1?copper:jade} bold={n===2}/>
        </>}
      </g>;
    })}
  </ForcePlane>;
}
