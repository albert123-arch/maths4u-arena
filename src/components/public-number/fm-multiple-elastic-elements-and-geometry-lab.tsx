import type {ActivityProps} from "@/lib/public-activities";
import {systemTrial,fmElasticSystemsLabs,type FMElasticSystemsModel} from "@/lib/public-fm-multiple-elastic-elements-and-geometry-tools";
import {Investigation} from "./fm-investigation";
import {motionValue as f} from "@/lib/public-m1-motion";
import {VectorMark} from "./fm-wheel";
import {ElasticLink} from "./fm-elastic-link";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMElasticSystemsLab({model,values,change}:ActivityProps<FMElasticSystemsModel>){
  const d=systemTrial(model,values),{a,b}=d;
  const scale=d.rail?52:d.top?29:d.middle?21:35;
  const x=d.rail?64+a.L*scale:d.middle||d.top?220:220+(-4-a.x)*scale;
  const y=d.top?74+a.L*scale:d.middle?77+a.y*scale:222;
  const factor=51/Math.max(24,Math.abs(a.force),Math.abs(b.force));
  const widthA=a.L*84,widthB=b.L*84;
  return <Investigation title={d.title} label={d.label} notes={d} activity={fmElasticSystemsLabs[model]} values={values} change={change}
    ticks={n=>d.pair?(n?"20 N":"4 N"):d.rail||d.top?(n?"5 m":"1 m"):d.middle?(n?"8 m":"0 m"):(n?"+1 m":"−1 m")}
    extra={<button type="button" onClick={()=>change(0,d.pair?2:d.rail||d.top?4:d.middle?6:16)}>{d.pair?"Try 6 N":d.rail||d.top?"A just straight":d.middle?"Try 3 m sag":"Shift right"}</button>}>
    <text x="220" y="50">A = {f(a.force)} N · B = {f(b.force)} N</text>
    {d.pair?<g data-setup={d.parallel?"parallel":"series"}>
      <path className={s.axis} d="M48 98v118"/>
      <ElasticLink x={48} y={d.parallel?119:155} dx={widthA} dy={0} spring/>
      <ElasticLink x={d.parallel?48:48+widthA} y={d.parallel?193:155} dx={widthB} dy={0} spring stroke={copper}/>
      {d.parallel?<path d={"M"+(48+widthA)+" 106v100"} stroke="currentColor" strokeWidth="5"/>:
        <circle cx={48+widthA} cy="155" r="5" fill="currentColor"/>}
      <VectorMark x={48+widthA+(d.parallel?0:widthB)} y={155} dx={d.load*2.5} dy={0}/>
      <text x="220" y="246">Total extension = {f(d.deformation)} m</text>
    </g>:<>
      {[a,b].map((p,h)=>{
        const dx=p.x*scale,dy=-p.y*scale,colour=h?copper:jade;
        return <g key={h} data-pull={f(p.force)}>
          <ElasticLink x={x} y={y} dx={dx} dy={dy} rest={p.l*scale} spring={p.spring} stroke="currentColor"/>
          <circle cx={x+dx} cy={y+dy} r="5" fill="currentColor"/>
          <text x={x+dx+(d.top?27:h?20:-20)} y={y+dy+5}>{h?"B":"A"}</text>
          <VectorMark x={x} y={y} dx={p.Fx*factor} dy={-p.Fy*factor} colour={colour}/>
        </g>;
      })}
      {d.top&&<VectorMark x={x+18} y={y} dx={0} dy={d.weight*factor} colour="currentColor"/>}
      <circle cx={x} cy={y} r="6" stroke="currentColor" strokeWidth="3" fill={paper}/>
      <text x="220" y="289">Net ({f(d.rx)}, {f(d.ry)}) N</text>
    </>}
    <text x="220" y="316">{d.pair?"Stiffness = "+f(d.K)+" N/m":"Lengths "+f(a.L)+" and "+f(b.L)+" m"}</text>
  </Investigation>;
}
