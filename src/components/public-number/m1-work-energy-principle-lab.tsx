import type {ActivityProps} from "@/lib/public-activities";
import {energyTrial,m1WorkEnergyLabs,type M1WorkEnergyModel} from "@/lib/public-m1-work-energy-principle-tools";
import {motionValue as f} from "@/lib/public-m1-motion";
import {ForcePlane} from "./m1-force-plane";
import {EnergyBars} from "./m1-energy-bars";
import {copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1WorkEnergyLab({model,values,change}:ActivityProps<M1WorkEnergyModel>){
  const d=energyTrial(model,values);
  const tick=(n:number)=>d.curve?f(n*100/12)+"%":d.rise?n/2+" m":n*(d.level?2:d.drive?3:d.j?2:1)+" N";
  const t=d.curve?d.progress:d.rise?d.distance/8:d.distance/d.desired;
  const y=d.level?110:d.rough||d.curve?78:144,dy=d.level?0:d.rough||d.curve?66:-66;
  const top=d.rough&&d.i?"μ = "+f(d.drag/40):d.level?"Travel = "+f(d.distance)+" m":"Δh = "+f(d.height)+" m";
  return <ForcePlane activity={m1WorkEnergyLabs[model]} trial={d} values={values} change={change} tick={tick} guide={d.guide}>
    <text x="220" y="52">{top} · speed {f(d.speed)} m/s</text>
    {d.curve?<>
      <path d="M48 78Q220 144 392 144" stroke={d.j?copper:jade} strokeWidth={d.j?1:3}
        strokeDasharray={d.j?"5 4":undefined} fill="none"/>
      <path d="M48 78L392 144" stroke={d.j?jade:copper} strokeWidth={d.j?3:1} strokeDasharray={d.j?undefined:"5 4"}/>
    </>:d.rise?<>
      <path d="M220 144V78" className={s.axis}/>
      <path d={"M137 "+(144-66*d.desired/8)+"h166"} stroke={copper} strokeDasharray="5 3" strokeWidth="2"/>
      <text x="79" y="115">{d.reached?"Reached":"Too high"}</text>
    </>:<path d={"M48 "+y+"l344 "+dy} stroke={jade} strokeWidth="3"/>}
    <circle data-motion={d.state} cx={d.rise?220:48+344*t} cy={y+dy*(d.curve?d.fraction(t):t)}
      r="7" className={s.dot}/>
    <EnergyBars rows={d.level&&d.j?[["Drive",d.work],["Resistance",-d.loss],["Net work",d.net]]:
      d.level?[["Initial KE",d.start],["Net work",d.net],["Final KE",d.K]]:
      d.rough?[["Initial KE + GPE fall",d.start-d.potential],["Dissipated",d.loss],["Final KE",d.K]]:
      d.drive?[["Initial KE + drive",d.start+d.work],["GPE change + loss",d.potential+d.loss],["Final KE",d.K]]:
      [["Initial KE",d.start],["GPE change",d.potential],["Final KE",d.K]]}/>
  </ForcePlane>;
}
