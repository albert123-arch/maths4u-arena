import type {ActivityProps} from "@/lib/public-activities";
import {combinedTrial,fmCombinedLabs,type FMCombinedModel} from "@/lib/public-fm-combined-mechanics-tools";
import {FMStory} from "./fm-story";
import {motionValue as f} from "@/lib/public-m1-motion";
import {jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMCombinedLab({model,values,change}:ActivityProps<FMCombinedModel>){
  const d=combinedTrial(model,values);
  const label=(frame:number)=>d.kind==="circle"?"Angle = "+f(d.at(frame).angle*180/Math.PI)+"°":"Time = "+f(d.at(frame).t)+" s";
  const title={arc:"Flight after the impact",circle:"Inside a vertical loop",spring:"Transfer to a spring",drag:"Speed against time"}[d.kind];
  return <FMStory key={model} title={title} activity={fmCombinedLabs[model]}
    notes={d} values={values} change={change} label={label}
    steps={[["After impact",0],["Halfway",8],["End",16]]}
    draw={frame=>{
      if(d.kind==="arc"){
        const p=d.at(frame);
        return <>
          <text x="220" y="50">{d.edge?"Horizontal launch":"Floor rebound"} · y up</text>
          <path d="M30 249H411" className={s.axis}/>
          {d.edge&&<path className={s.axis} d={"M16 "+d.at(0).Y+"H58V249"}/>}
          <polyline points={d.path} className={s.line}/>
          <path d={"M"+p.X+" "+p.Y+"V249"} className={s.guide}/>
          <circle cx={p.X} cy={p.Y} className={s.point} r="8"/>
          <text x="220" y="289">x = {f(p.x)} m · y = {f(p.y)} m</text>
          <text x="220" y="316">Velocity ({f(d.u)}, {f(p.vy)}) m/s</text>
        </>;
      }
      if(d.kind==="circle"){
        const p=d.at(frame),a=p.angle,len=62*p.N/d.at(0).N;
        return <>
          <text x="220" y="49">Radius dashed · reaction solid</text>
          <circle cx="220" cy="163" r="94" className={s.axis}/>
          <path d={"M220 257V163L"+p.x+" "+p.y} className={s.guide}/>
          <g transform={"translate("+p.x+" "+p.y+") rotate("+(-90-a*180/Math.PI)+")"}>
            {len>1&&<path d={"M0 0H"+len+"m-6 -4l6 4-6 4"} stroke={jade} strokeWidth="4" fill="none"/>}
            <circle className={s.point} r="7"/>
          </g>
          <text x="220" y="289">v = {f(Math.sqrt(p.v2))} m/s · N = {f(p.N)} N</text>
          <text x="220" y="316">{frame===16?d.status:"Height = "+f(p.h)+" m"}</text>
        </>;
      }
      if(d.kind==="spring"){
        const p=d.at(frame),end=124+p.x*110,fraction=p.E/(d.m*d.pair.V**2/2);
        const coil=Array.from({length:21},(_,i)=>(end+i*(396-end)/20)+","+(i===0||i===20?119:i%2?103:135)).join(" ");
        return <>
          <text x="220" y="50">Relaxed end dashed · B moves right</text>
          <path className={s.axis} d="M35 148H396V77"/>
          <path className={s.guide} d="M124 75V162"/>
          <polyline points={coil} className={s.line}/>
          <rect x={end-52} y="91" width="52" height="56" rx="5" fill={copper}/>
          <text x="220" y="196">Kinetic → elastic energy</text>
          <rect x="52" y="215" width="336" height="24" fill={jade}/>
          <rect x="52" y="215" width={336*(1-fraction)} height="24" fill={copper}/>
          <path className={s.axis} d={"M"+(52+336*(1-fraction))+" 209v36"}/>
          <text x="220" y="289">x = {f(p.x)} m · v = {f(p.v)} m/s</text>
          <text x="220" y="316">Kinetic {f(p.K)} J · elastic {f(p.E)} J</text>
        </>;
      }
      const p=d.at(frame);
      return <>
        <text x="220" y="50">Speed ↑ · area gives distance</text>
        <path d="M54 72V250H396" className={s.axis}/>
        <polygon fill={jade} opacity=".2" points={"54,250 "+Array.from({length:41},(_,i)=>{
          const a=d.at(i*frame/40);return a.X+","+a.Y;
        }).join(" ")+" "+p.X+",250"}/>
        <polyline points={d.path} className={s.line}/>
        <path className={s.guide} d={"M"+p.X+" "+p.Y+"V250"}/>
        <circle className={s.point} cx={p.X} cy={p.Y} r="7"/>
        <text x="35" y="85">9</text><text x="35" y="255">0</text><text x="392" y="270">4 s</text>
        <text x="220" y="293">Speed = {f(p.v)} m/s</text>
        <text x="220" y="319">Distance = {f(p.x)} m</text>
      </>;
    }}/>;
}
