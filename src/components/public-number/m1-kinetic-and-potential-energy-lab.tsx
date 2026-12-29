import type {ActivityProps} from "@/lib/public-activities";
import {kineticTrial,m1KineticPotentialLabs,type M1KineticPotentialModel} from "@/lib/public-m1-kinetic-and-potential-energy-tools";
import {motionValue as f} from "@/lib/public-m1-motion";
import {Force,ForcePlane} from "./m1-force-plane";
import {EnergyBars} from "./m1-energy-bars";
import {copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1KineticPotentialLab({model,values,change}:ActivityProps<M1KineticPotentialModel>){
  const d=kineticTrial(model,values);
  const tick=(n:number)=>d.reverse?12*n+" J":d.origin||d.system?n+" m":n+" m/s";
  const y=(z:number)=>145-6*z;
  return <ForcePlane activity={m1KineticPotentialLabs[model]} trial={d} values={values} change={change} tick={tick} guide={d.guide}>
    {d.system||d.origin?<>
      <text x="220" y="51">{d.m} kg · {d.origin?d.z0+" m to "+d.z+" m":"4 m/s at "+d.z+" m"}</text>
      <path d="M32 145H408" className={s.axis}/>
      <path data-datum={d.datum} d={"M32 "+y(d.datum)+"H408"} stroke={copper} strokeDasharray="7 5" strokeWidth="3"/>
      {d.origin&&<>
        <path d={"M97 "+y(d.z0)+"L338 "+y(d.z)} stroke={jade} strokeWidth="2"/>
        <circle cx="97" cy={y(d.z0)} r="5" fill={jade}/>
        <text x="69" y={y(d.z0)+5} stroke="var(--page)" strokeWidth="4" paintOrder="stroke">A</text>
      </>}
      <circle cx={d.origin?338:220} cy={y(d.z)} r="7" fill={jade}/>
      {d.origin&&<text x="365" y={y(d.z)+5} stroke="var(--page)" strokeWidth="4" paintOrder="stroke">B</text>}
      <EnergyBars rows={d.origin?[["Initial GPE",d.U0],["Final GPE",d.U],["Change",d.dU]]:
        [["Kinetic energy",d.K],["Potential energy",d.U],["Total energy",d.E]]}/>
    </>:<>
      <text x="220" y="53">{d.m} kg · velocity {f(d.velocity)} m/s</text>
      <path d="M40 100H400" className={s.axis}/>
      <Force x={220} y={100} length={14*d.v} angle={d.velocity<0?180:0} label=""/>
      <circle cx="220" cy="100" className={s.dot} r="5"/>
      <text x="220" y="142">{d.reverse?"KE = "+f(d.K)+" J":"Initial speed = "+d.initial+" m/s"}</text>
      {d.reverse?<EnergyBars unit="m/s" rows={[["Speed at 2 kg",Math.sqrt(d.input)],["Speed at 8 kg",Math.sqrt(d.input)/2],
        ["Selected velocity",d.velocity]]}/>:<EnergyBars rows={[["Initial KE",d.first],["Final KE",d.K],["Change",d.dK]]}/>}
    </>}
  </ForcePlane>;
}
