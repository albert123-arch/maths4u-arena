import type {ActivityProps} from "@/lib/public-activities";
import {coalescenceTrial,m1CoalescenceLabs,type M1CoalescenceModel} from "@/lib/public-m1-coalescence-tools";
import {motionValue as f} from "@/lib/public-m1-motion";
import {ImpactTrack} from "./m1-impact-track";
import s from "./curve-plane.module.css";

export default function M1CoalescenceLab({model,values,change}:ActivityProps<M1CoalescenceModel>){
  const d=coalescenceTrial(model,values),x=60+320*d.fraction;
  return <>
    <ImpactTrack key={model} activity={m1CoalescenceLabs[model]} trial={d} values={values} change={change}/>
    {(d.view>0||model==="m1JoinRatio")&&<div className={s.lab}>
      <svg viewBox="0 0 440 130" textAnchor="middle" role="img" data-mean={f(d.v)}
        aria-label={"Velocity scale in metres per second. B initially "+d.U+", A initially "+d.u+", common velocity "+f(d.v)+"."}>
        <text x="220" y="22">Velocity scale (m/s)</text>
        <path className={s.axis} d="M60 76H380M60 65V87M380 65V87"/>
        <path className={s.line} d={"M60 76H"+x}/>
        <circle className={s.point} cx={x} cy="76" r="7"/>
        <text x={x} y="56">v = {f(d.v)}</text>
        <text x="60" y="112">B · {d.U}</text>
        <text x="380" y="112">A · {d.u}</text>
      </svg>
      <p>The coloured fraction of the interval equals A’s share of the total mass, {d.m} out of {d.m+d.M} kg.</p>
    </div>}
  </>;
}
