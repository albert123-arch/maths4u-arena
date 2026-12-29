import type {ActivityProps} from "@/lib/public-activities";
import {stageTrial,m1EnergyStagesLabs,type M1EnergyStagesModel} from "@/lib/public-m1-energy-in-stages-tools";
import {motionValue as f} from "@/lib/public-m1-motion";
import {ForcePlane} from "./m1-force-plane";
import {EnergyBars} from "./m1-energy-bars";
import {copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1EnergyStagesLab({model,values,change}:ActivityProps<M1EnergyStagesModel>){
  const d=stageTrial(model,values);
  const tick=(n:number)=>d.land||d.turn?n?"End":"Start":d.pair?n/4+" m":n+" m";
  const p=d.turn?(d.before-d.second)/d.top:(d.before+d.second)/12;
  const x=d.chute?125+260*p:44+352*p;
  const y=d.turn?141-58*p:131;
  const b=d.land?85+56*d.before/d.h:91+16*d.before;
  const a=d.land?65+26*(d.before+d.second):132-16*d.before;
  return <ForcePlane activity={m1EnergyStagesLabs[model]} trial={d} values={values} change={change} tick={tick} guide={d.guide}>
    <text x="220" y="52" data-stage={d.state}>{d.state} · {f(d.speed)} m/s</text>
    {d.land||d.pair?<>
      <circle cx={d.land?300:220} cy="80" r="12" fill="none" stroke={jade} strokeWidth="2"/>
      {d.land?<>
        <path d="M30 77H283M284 149H345" className={s.axis}/>
        <path d={"M"+a+" 68"+(d.second>0?"Q"+((a+300)/2)+" 84 300 68":"H300")+"A12 12 0 0 1 312 80V"+b}
          stroke={copper} fill="none" strokeWidth="2"/>
        <rect x={a-9} y="59" width="18" height="18" fill={jade}/>
        <text x={a} y="106">A</text>
        <text x="359" y={b+5}>B</text>
      </>:<>
        <path d={"M208 "+a+"V80A12 12 0 0 1 232 80V"+b} stroke={copper} fill="none" strokeWidth="2"/>
        <circle cx="208" cy={a} r="8" fill={jade}/>
        <text x="138" y={a+5}>A · {d.A} kg</text>
        <text x="306" y={b+5}>B · {d.B} kg</text>
      </>}
      <circle cx={d.land?312:232} cy={b} r="8" fill={jade}/>
    </>:<>
      <path d={d.turn?"M44 141L396 83":d.chute?"M38 74Q72 131 125 131H385":"M44 131H396"}
        stroke={jade} strokeWidth="3" fill="none"/>
      {d.patch&&<path d="M161.33 118V144M161.33 131H396" stroke={copper} strokeWidth="3"/>}
      {d.chute&&<path d="M125 119V144" stroke={copper} strokeWidth="3"/>}
      {!d.turn&&<text x="220" y="103">Join KE = {f(d.entry)} J</text>}
      <circle cx={x} cy={y} className={s.dot} r="7"/>
    </>}
    <EnergyBars rows={d.pair?[["B releases",d.B*10*d.before],["A gains in GPE",d.A*10*d.before],["Combined KE",d.K]]:
      d.land?[["Impact loss",d.discarded],["Resistance loss",d.loss],[d.after?"Box KE":"Combined KE",d.K]]:
      d.turn?[["Gain in GPE",-d.release],["Resistance loss",d.loss],["Current KE",d.K]]:
      [["Level entry",d.chute?d.entry:d.start],["Resistance loss",d.loss],["Current KE",d.K]]}/>
  </ForcePlane>;
}
