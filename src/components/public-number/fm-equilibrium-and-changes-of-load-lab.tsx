import type {ActivityProps} from "@/lib/public-activities";
import {loadTrial,fmLoadBalanceLabs,type FMLoadBalanceModel} from "@/lib/public-fm-equilibrium-and-changes-of-load-tools";
import {Investigation} from "./fm-investigation";
import {motionValue as f} from "@/lib/public-m1-motion";
import {VectorMark} from "./fm-wheel";
import {ElasticLink} from "./fm-elastic-link";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMLoadBalanceLab({model,values,change}:ActivityProps<FMLoadBalanceModel>){
  const d=loadTrial(model,values),{sn,cs}=d;
  const length=d.L*(d.slope?79:d.stand?91:46),px=d.slope?274:149,py=d.stand?247:d.slope?93:80;
  const dx=-length*cs,dy=(d.stand?-1:1)*length*sn,x=px+dx,y=py+dy;
  return <Investigation title={d.title} notes={d} activity={fmLoadBalanceLabs[model]} values={values} change={change}
    label={(d.stand?"Compression":"Extension")+" = "+f(d.x)+" m"} ticks={n=>f(n/20)+" m"}
    extra={<>
      {(d.release||d.change)&&<button type="button" onClick={()=>change(0,Math.round(d.previous*20))}>Old position</button>}
      <button type="button" onClick={()=>change(0,Math.round(d.eq*20))}>Find balance</button>
    </>}>
    <text x="220" y="49">Length = {f(d.L)} m</text>
    {d.slope?<path className={s.axis} d={"M"+(px+12*sn)+" "+(py+12*cs)+"l"+(-190*cs)+" "+190*sn}/>:
      <path className={s.axis} d={"M"+(px-42)+" "+py+"h84"}/>}
    <ElasticLink x={px} y={py} dx={dx} dy={dy} spring={d.spring} stroke="currentColor"/>
    <circle cx={px} cy={py} r="4" fill="currentColor"/>
    <g data-resultant={f(d.net)}>
      <VectorMark x={x} y={y} dx={0} dy={d.weight*1.8} colour={copper}/>
      <VectorMark x={x} y={y} dx={1.8*d.E*cs} dy={-1.8*d.E*sn} colour={jade}/>
      <VectorMark x={x} y={y} dx={-d.R*sn*1.8} dy={-d.R*cs*1.8} colour="currentColor"/>
      <VectorMark x={x} y={y} dx={d.h*1.8} dy={0} colour={copper}/>
      <circle cx={x} cy={y} r="6" fill={paper} stroke="currentColor" strokeWidth="3"/>
    </g>
    <text x="348" y="133">Weight</text>
    <text x="348" y="157">{f(d.weight)} N</text>
    <text x="348" y="200">{d.stand?"Thrust":"Tension"}</text>
    <text x="348" y="224">{f(d.E)} N</text>
    <text x="220" y="285">{d.slope?"Net downhill":"Net down"} = {f(d.net)} N</text>
    <text x="220" y="311">{d.net===0?"Balanced forces":"Acceleration = "+f(d.acc)+" m/s²"}</text>
  </Investigation>;
}
