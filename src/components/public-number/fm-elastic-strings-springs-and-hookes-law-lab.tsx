import type {ActivityProps} from "@/lib/public-activities";
import {hookeTrial,fmHookeModelsLabs,type FMHookeModelsModel} from "@/lib/public-fm-elastic-strings-springs-and-hookes-law-tools";
import {Investigation} from "./fm-investigation";
import {motionValue as f} from "@/lib/public-m1-motion";
import {VectorMark} from "./fm-wheel";
import {ElasticLink} from "./fm-elastic-link";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMHookeModelsLab({model,values,change}:ActivityProps<FMHookeModelsModel>){
  const d=hookeTrial(model,values),[n]=values;
  const scale=174/(d.kind==="measure"?3:2),peg=62,tip=peg+d.L*scale;
  const X=(n:number)=>68+n*19,Y=(n:number)=>247-d.read(n).force*1.32;
  const tick=(n:number)=>f(d.kind==="graph"?d.read(n).L:d.read(n).x);
  const pts=[0,4,16].map(q=>X(q)+","+Y(q)).join(" ");
  return <Investigation title={d.title} notes={d} activity={fmHookeModelsLabs[model]} values={values} change={change}
    label={"Separation = "+f(d.L)+" m"} ticks={n=>f(d.read(n).L)+" m"}
    extra={<button type="button" onClick={()=>change(0,4)}>Natural length</button>}>
    <text x="220" y="49">{d.state} · pull = {f(d.force)} N</text>
    <path className={s.guide} d={"M"+(peg+d.l*scale)+" 68v48"}/>
    <ElasticLink x={peg} y={96} dx={tip-peg} dy={0} rest={scale*d.l} spring={d.spring}/>
    <path d={"M"+peg+" 79v34"} stroke="currentColor" strokeWidth="5"/>
    <circle cx={tip} cy="96" r="7" fill={paper} stroke="currentColor" strokeWidth="3"/>
    <VectorMark x={tip} y={74} dx={-d.force*1.4} dy={0} colour={copper}/>
    <text x="220" y="144">Signed pull (N)</text>
    <path className={s.axis} d="M68 157V276 M68 247H384"/>
    <path className={s.guide} d={"M"+X(4)+" 157V276 M"+X(n)+" 247V"+Y(n)+"H68"}/>
    <text x="35" y="252">0</text>
    <text x="35" y="199">40</text>
    <path className={s.guide} d="M58 194.2H381"/>
    <polyline data-load={d.force} points={pts} stroke={jade} strokeWidth="3" fill="none"/>
    <circle cx={X(n)} cy={Y(n)} r="6" fill={copper}/>
    {[0,4,16].map(q=><text key={q} x={X(q)} y="294">{tick(q)}</text>)}
    <text x="220" y="320">{d.offset} (m)</text>
  </Investigation>;
}
