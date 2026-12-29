import type {ActivityProps} from "@/lib/public-activities";
import {inclineTrial,m1RoughInclineLabs,type M1RoughInclineModel} from "@/lib/public-m1-rough-incline-tools";
import {forceValue as f} from "@/lib/public-m1-static-friction";
import {Force,ForcePlane} from "./m1-force-plane";
import {copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1RoughInclineLab({model,values,change}:ActivityProps<M1RoughInclineModel>){
  const d=inclineTrial(model,values);
  const tick=(n:number)=>d.weight?n*5+"°":d.slide||d.turn?"μ = "+n/8:5*n+" N";
  const combine=d.pull&&d.down&&d.P>0,applied=d.P+(combine?d.friction:0);
  const k=91/Math.max(d.W,applied,d.R,Math.abs(d.friction)),y=155;
  const alpha=d.theta+Math.atan2(d.out,d.along)*180/Math.PI;
  const split=d.weight&&d.j;
  const row=d.weight?"Down: "+f(d.G)+" N · into plane: "+f(d.H)+" N":
    d.support?"R = "+f(d.R)+" N · signed f = "+f(d.friction)+" N":"Required R = "+f(d.R)+" N";
  return <ForcePlane activity={m1RoughInclineLabs[model]} trial={d} values={values} change={change} tick={tick} guide={d.guide}>
    <g transform={"translate(220 "+y+") rotate("+(-d.theta)+")"}>
      <path d="M-137 9H137" className={s.axis}/>
      <path d="M-137 0H137" className={s.grid}/>
    </g>
    {split?<>
      <Force y={y} angle={180+d.theta} length={k*d.G} label=""/>
      <Force y={y} angle={d.theta-90} length={k*d.H} label="" colour={copper}/>
      <path className={s.guide} d={"M"+(220-k*d.G*d.cos)+" "+(y+k*d.G*d.sin)+"L220 "+(y+k*d.W)+"L"+(220+k*d.H*d.sin)+" "+(y+k*d.H*d.cos)}/>
    </>:<Force y={y} angle={-90} length={k*d.W} label="W" colour={copper}/>}
    {d.support&&<Force y={y} angle={90+d.theta} length={k*d.R} label="R"/>}
    {d.P>0&&<Force y={y} angle={alpha} length={k*applied} label={combine?"P + f":"P"}/>}
    {!combine&&d.friction!==0&&<g data-friction={f(d.friction)}>
      <Force y={y} angle={d.theta+(d.friction<0?180:0)}
        length={k*Math.abs(d.friction)} label="f" colour={copper} offset={20}/>
    </g>}
    <circle cx="220" cy={y} r="5" className={s.dot}/>
    <text x="220" y="294">{row}</text>
    <text x="220" y="320">{d.a===null?"No contact solution":"a = "+f(d.a)+" m/s²"}</text>
  </ForcePlane>;
}
