import type {ActivityProps} from "@/lib/public-activities";
import {powerTrial,m1DrivingPowerLabs,type M1DrivingPowerModel} from "@/lib/public-m1-power-and-driving-force-tools";
import {motionValue as f} from "@/lib/public-m1-motion";
import {ForcePlane} from "./m1-force-plane";
import {EnergyBars} from "./m1-energy-bars";
import {copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1DrivingPowerLab({model,values,change}:ActivityProps<M1DrivingPowerModel>){
  const d=powerTrial(model,values);
  const tick=(n:number)=>d.interval?10+5*n+" s":d.steady?f((d.j?-1:1)*n/100):6+2*n+" m/s";
  const X=(v:number)=>81+12*(v-6),Y=(F:number)=>274-192*F/8000;
  const line=Array.from({length:97},(_,k)=>{
    const v=6+k/4;
    return (k?"L":"M")+X(v)+" "+Y(d.j?d.force:d.available/v);
  }).join(" ");
  return <ForcePlane activity={m1DrivingPowerLabs[model]} trial={d} values={values} change={change} tick={tick} guide={d.guide}>
    {d.interval?<>
      <text x="220" y="59">Useful work = {d.work} kJ</text>
      <text x="220" y="97">Running = {d.run} s · pause = {d.wait} s</text>
      <text x="220" y="135">Elapsed = {d.time} s</text>
      <EnergyBars unit="kW" rows={[["Running average",d.work/d.run],["Overall average",d.work/d.time],
        ["Difference",d.work/d.run-d.work/d.time]]}/>
    </>:d.curve?<>
      <text x="220" y="53">{f(d.force)} N · {f(d.power)} kW</text>
      <path className={s.axis} d="M81 73V274H382"/>
      {[0,4000,8000].map(n=><g key={n}>
        <text x="68" y={Y(n)+5} textAnchor="end">{n}</text>
        <path className={s.grid} d={"M81 "+Y(n)+"H369"}/>
      </g>)}
      {[6,12,18,24,30].map(n=><text key={n} x={X(n)} y="302">{n}</text>)}
      <path d={line} fill="none" stroke={jade} strokeWidth="3"/>
      <path d={"M81 "+Y(d.force)+"H"+X(d.speed)+"V274"} fill="none" stroke={copper} strokeDasharray="5 4" strokeWidth="2"/>
      <circle data-force-point={f(d.force)} cx={X(d.speed)} cy={Y(d.force)} r="6" className={s.dot}/>
    </>:<>
      <text x="220" y="51" data-drive={d.state}>{d.state} · {d.steady?d.speed+" m/s":"a = "+f(d.a)+" m/s²"}</text>
      <g transform={"translate(220 117) rotate("+(-d.grade*90)+")"}>
        <path className={s.axis} d="M-180 0H180"/>
        <path d="M-52 -8V-24L-32 -27L-19 -43H13L31 -26L54 -21V-8Z" stroke={jade} strokeWidth="3" fill={paper}/>
        {[-29,31].map(x=><circle key={x} cx={x} cy="-9" r="8" fill={copper}/>)}
      </g>
      {d.steady?<EnergyBars unit="kW" rows={[["Resistance cost",d.R*d.speed/1000],["GPE rate",d.weightPart*d.speed/1000],
        ["Required power",d.power]]}/>:<EnergyBars unit="N" rows={[["Drive",d.force],["Resistance + slope",d.need],["Resultant",d.net]]}/>}
    </>}
  </ForcePlane>;
}
