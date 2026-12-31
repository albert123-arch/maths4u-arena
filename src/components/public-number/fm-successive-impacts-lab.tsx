import type {ActivityProps} from "@/lib/public-activities";
import {sequenceTrial,fmSuccessiveLabs,type FMSuccessiveModel} from "@/lib/public-fm-successive-impacts-tools";
import {FMStory} from "./fm-story";
import {motionValue as f} from "@/lib/public-m1-motion";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMSuccessiveLab({model,values,change}:ActivityProps<FMSuccessiveModel>){
  const d=sequenceTrial(model,values),{X,Y}=d;
  const label=(frame:number)=>{
    const p=d.at(frame);
    return p.name+" · t = "+f(p.t)+" s";
  };
  return <FMStory key={model} title="Position →   ·   Time ↑" activity={fmSuccessiveLabs[model]}
    notes={d} values={values} change={change} label={label}
    steps={[["Initial",0],...d.stages.slice(1).map((_,i)=>["Event "+(i+1),4*(i+1)] as const),["End",16]]}
    draw={frame=>{
      const p=d.at(frame),r=d.r?X(d.r)-X(0):6;
      return <>
        <text x="220" y="49">A solid · B dashed and ringed</text>
        <path className={s.grid} d="M38 85H401M38 125H401M38 265H401"/>
        {d.wall!==undefined&&<path d={"M"+X(d.wall)+" 59V265"} stroke="currentColor" strokeWidth="5"/>}
        <path d={"M38 "+Y(p.t)+"H401"} className={s.guide} opacity=".4"/>
        {(["x","y"] as const).map((field,i)=>{
          const colour=i?copper:jade,x=X(p[field]);
          return <g key={field}>
            <polyline points={d.pts.map(a=>X(a[field])+","+Y(a.t)).join(" ")} className={i?s.other:s.line}/>
            <path d={"M"+x+" 85V"+Y(p.t)} stroke={colour} strokeDasharray="4 4" opacity=".5"/>
            <circle cx={x} cy={Y(p.t)} r={i?5:8} fill={colour} stroke={paper}/>
            <circle cx={x} cy={85} r={i===0&&!d.r?9:r} fill={colour} stroke={paper}/>
            {i===1&&<circle cx={x} cy={85} r={r*.46} fill="none" stroke={paper} strokeWidth="1.6"/>}
          </g>;
        })}
        <text x="220" y="293">A at {f(p.x)} m · B at {f(p.y)} m</text>
        <text x="220" y="319">Clear gap = {f(Math.max(0,p.y-p.x-2*d.r))} m</text>
      </>;
    }}/>;
}
