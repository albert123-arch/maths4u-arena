import type {ActivityProps} from "@/lib/public-activities";
import {frictionTrial,fmElasticFrictionLabs,type FMElasticFrictionModel} from "@/lib/public-fm-elastic-motion-with-friction-tools";
import {Investigation} from "./fm-investigation";
import {motionValue as f} from "@/lib/public-m1-motion";
import {VectorMark} from "./fm-wheel";
import {ElasticLink} from "./fm-elastic-link";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMElasticFrictionLab({model,values,change}:ActivityProps<FMElasticFrictionModel>){
  const d=frictionTrial(model,values),{p}=d;
  const X=d.hill?76:60,Y=d.hill?76:165,angle=Math.atan2(d.sn,d.cs)*180/Math.PI;
  const scale=d.hill?67:104,x=(2+p.x)*scale;
  return <Investigation title={d.title} notes={d} activity={fmElasticFrictionLabs[model]} values={values} change={change}
    label={d.hold?"Release extension = "+f(p.x)+" m":"Travel = "+f(p.s)+" m"}
    ticks={n=>d.hold?f(n/20)+" m":n?"Stop":"Release"}
    extra={<button type="button" onClick={()=>change(0,d.hold?Math.round(20*d.F/d.k):16)}>{d.hold?"At the limit":"Test the stop"}</button>}>
    <text x="220" y="48">{p.state}</text>
    <text x={X-27} y={Y+6}>A</text>
    <g transform={"translate("+X+" "+Y+") rotate("+angle+")"} data-static={String(p.staticOK)}>
      <path className={s.axis} d={"M0 14H"+(d.hill?259:339)}/>
      <ElasticLink x={0} y={0} dx={x} dy={0} rest={2*scale} stroke="currentColor"/>
      <circle r="4" fill="currentColor"/>
      <path className={s.guide} d={"M"+2*scale+" -19v42"}/>
      <VectorMark x={x} y={-10} dx={-p.T*3.5} dy={0} colour={jade}/>
      <VectorMark x={x} y={10} dx={p.friction*3.5} dy={0} colour={copper}/>
      <circle cx={x} r="7" fill={paper} stroke="currentColor" strokeWidth="3"/>
    </g>
    {d.hill&&<text x="339" y="98">x = {f(p.x)} m</text>}
    <text x="220" y="260">T = {f(p.T)} N · friction = {f(p.friction)} N</text>
    <text x="220" y="290">{d.hold?"Limit = "+f(d.F)+" N":"Speed = "+f(p.v)+" m/s"}</text>
    <text x="220" y="317">{d.hold?"Acceleration = "+f(p.a)+" m/s²":"Energy lost = "+f(p.loss)+" J"}</text>
  </Investigation>;
}
