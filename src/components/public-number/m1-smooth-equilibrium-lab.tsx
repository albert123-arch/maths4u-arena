import type {ActivityProps} from "@/lib/public-activities";
import {smoothTrial,m1SmoothEquilibriumLabs,type M1SmoothEquilibriumModel} from "@/lib/public-m1-smooth-equilibrium-tools";
import {Force,ForcePlane} from "./m1-force-plane";
import {copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1SmoothEquilibriumLab({model,values,change}:ActivityProps<M1SmoothEquilibriumModel>){
  const t=smoothTrial(model,values);
  const tick=(n:number)=>t.level?10*n:(t.tilted?10*n:t.knot?15+5*n:10+5*n)+"°";
  const k=112/Math.max(t.W,t.R,t.load,t.left),a=t.a*Math.PI/180;
  const dx=k*t.downhill*Math.cos(a),dy=k*t.downhill*Math.sin(a);
  return <ForcePlane activity={m1SmoothEquilibriumLabs[model]} trial={t} values={values} change={change}
    guide={t.guide+" Arrows share one scale per diagram. Results use up to two decimal places."} tick={tick}>
    {t.knot?<path className={s.guide} d="M56 180H384"/>:<>
      <g transform={"translate(220 180) rotate("+(-t.a)+")"}>
        <path className={s.axis} d="M-162 10H162"/>
        {t.R>0&&<path className={s.axis} d="M-15 0V-15H0"/>}
      </g>
      {t.slope&&!!t.j&&<path data-weight-components className={s.guide}
        d={"M220 180l"+(-dx)+" "+dy+"L220 "+(180+k*t.W)+"l"+dx+" "+(-dy)+"Z"}/>}
      <Force angle={90+t.a} length={k*t.R} label="R"/>
    </>}
    <Force angle={-90} length={k*t.W} label="W" colour={copper}/>
    <Force angle={t.knot?180-t.a:180} length={k*t.left} label={t.knot?"L":"Q"}/>
    <Force angle={t.knot?t.b:t.a+t.b} length={k*t.load} label={t.level?"P":"T"}/>
    <circle className={s.dot} cx="220" cy="180" r="4"/>
  </ForcePlane>;
}
