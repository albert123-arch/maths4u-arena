import type {ActivityProps} from "@/lib/public-activities";
import {exactPairs9,type Pairs9Model} from "@/lib/public-s9-linear-functions-tools";
import s from "./curve-plane.module.css";

export default function Pairs9Lab({values:v,change}:ActivityProps<Pairs9Model>){
  const [x,a,b,c,mark,show]=v;
  const {list,rule,report,valid,index,left}=exactPairs9(v);
  const u=(i:number)=>50+268*i*a/c,w=(i:number)=>30+158*i*a/c;
  return <div className={s.lab}>
    <p>{a}x + {b}y = {c}</p>
    <svg role="img" aria-label={"Non-negative part of "+a+"x + "+b+"y = "+c+". Testing x = "+x+(mark?". "+list.length+" whole pairs.":"")} viewBox="0 0 360 242">
      <path d="M50 20V188H343" className={s.axis}/>
      <path d="M50 30L318 188" className={s.line}/>
      <text x="57" y="21">{Number((c/b).toFixed(2))}</text>
      <text x="337" y="209" textAnchor="end">{Number((c/a).toFixed(2))}</text>
      <text x="26" y="34">y</text><text x="335" y="176">x</text><text x="30" y="209">0</text>
      {!!mark&&list.map(i=><circle key={i} r={list.length>45?1.8:5} cx={u(i)} cy={w(i)} className={s.partner}/>)}
      {left>=0&&<><path className={s.guide} d={"M50 "+w(x)+"H"+u(x)+"V188"}/>
        <circle cx={u(x)} cy={w(x)} r="6" className={s.point}/></>}
      <text x="180" y="235" textAnchor="middle">{left<0?"Outside the budget":"Testing x = "+x}</text>
    </svg>
    <p>First allocation {a*x} · remaining {left}</p>
    <button type="button" aria-pressed={!!mark} onClick={()=>change(4,1-mark)}>Mark whole pairs</button>
    <button type="button" disabled={index===undefined} onClick={()=>change(0,index)}>Next valid x</button>
    <button type="button" aria-pressed={!!show} onClick={()=>change(5,1-show)}>Check the pair</button>
    {!!show&&<><p>{rule}</p><p>{report}</p>{!valid&&left>=0&&<p>A fractional count fails the whole-item condition.</p>}</>}
    {!!mark&&<p>Possible x values · {list.length?list.join(", "):"none"}</p>}
  </div>;
}
