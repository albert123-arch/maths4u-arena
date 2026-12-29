import type {ActivityProps} from "@/lib/public-activities";
import {rangeTrial,m1EquilibriumRangesLabs,type M1EquilibriumRangesModel} from "@/lib/public-m1-equilibrium-ranges-tools";
import {forceValue} from "@/lib/public-m1-static-friction";
import {FrictionScale} from "./m1-friction-scale";
import {ForcePlane} from "./m1-force-plane";
import {copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1EquilibriumRangesLab({model,values,change}:ActivityProps<M1EquilibriumRangesModel>){
  const t=rangeTrial(model,values);
  const tick=(n:number)=>t.angle?n*5+"°":t.least?n/10:n*t.W/5;
  const pos=(n:number)=>64+312*n/t.cap;
  const a=pos(t.lo),b=pos(t.hi??t.cap),x=pos(t.value);
  const label=t.least?"Coefficient":t.angle?"Slope angle in degrees":"Applied force in newtons";
  return <ForcePlane activity={m1EquilibriumRangesLabs[model]} trial={t} values={values} change={change}
    guide={t.guide+" The top band shows permitted values. Below it, compare the required friction with its limits. Values use up to three decimal places."} tick={tick}>
    <text x="220" y="58">{t.range}</text>
    <path className={s.axis} d="M64 122H376"/>
    <path stroke={jade} strokeWidth="7" d={"M"+a+" 122H"+b}/>
    <circle cx={a} cy="122" r="7" fill={jade}/>
    {t.hi===null?<path data-unbounded d="M391 122l-18 -10v20Z" fill={jade}/>:
      <circle cx={b} cy="122" r="7" fill={jade}/>}
    <path data-trial={t.test.possible?"allowed":"outside"} d={"M"+x+" 118l-10 -18h20Z"} fill={copper}/>
    <text x="64" y="153">0</text><text x="376" y="153">{forceValue(t.cap)}</text>
    <text x="220" y="183">{label}</text>
    <path className={s.grid} d="M40 200H400"/>
    {t.normal<0?<text x="220" y="273">No contact force is possible</text>:<>
      <text x="220" y="235">Required f = {forceValue(t.needed)} N</text>
      <FrictionScale limit={t.test.limit} required={t.needed}/>
    </>}
  </ForcePlane>;
}
