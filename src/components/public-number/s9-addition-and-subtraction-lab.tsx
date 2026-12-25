import type {ActivityProps} from "@/lib/public-activities";
import {paths9,type SumPaths9Model} from "@/lib/public-s9-addition-and-subtraction-tools";
import {value} from "@/lib/public-fractions-tools";
import s from "./curve-plane.module.css";

export default function SumPaths9Lab({values:v,change}:ActivityProps<SumPaths9Model>){
  const {left,take,last,mid,long,short,den,label,report}=paths9(v),both=!!v[6],reveal=!!v[7];
  const lo=Math.min(0,short),hi=Math.max(left,long,den),X=(x:number)=>32+346*(x-lo)/(hi-lo);
  const segments=[[left,mid,62],[mid,long,110],...(both?[[left,short,190]]:[])];
  return <div className={s.lab}>
    <p>A = {value(left,den)} · B = {value(take,den)} · C = {value(last,den)}</p>
    <svg viewBox="0 0 410 221" role="img" aria-label={"Move left by B then right by C"+(both?". Compare a single move left by B plus C.":"")}>
      <text x="205" y="23" textAnchor="middle">A − B + C</text>
      {both&&<text x="205" y="157" textAnchor="middle">A − (B + C)</text>}
      <line x1={X(0)} y1="38" x2={X(0)} y2={both?211:129} className={s.guide}/>
      <text x={X(0)} y={both?214:139} textAnchor="middle">0</text>
      {segments.map(([a,b,y],i)=><g key={i}>
        <path d={"M20 "+y+"H390"} className={s.grid}/>
        <circle cx={X(a)} cy={y} r="5" className={s.partner}/>
        <line x1={X(a)} y1={y} x2={X(b)} y2={y} className={i?s.span:s.line}/>
        {a!==b&&<path d={"M"+X(b)+" "+y+"l"+(Math.sign(a-b)*9)+" -6v12Z"} fill="currentColor"/>}
        <text x={(X(a)+X(b))/2} y={y-10} textAnchor="middle">{["−B","+C","−(B + C)"][i]}</text>
      </g>)}
    </svg>
    <button type="button" aria-pressed={both} onClick={()=>change(6,1-v[6])}>{both?"Single route":"Compare paths"}</button>
    <button type="button" aria-pressed={reveal} onClick={()=>change(7,1-v[7])}>{reveal?"Hide fractions":"Reveal fractions"}</button>
    {reveal&&<>
      <p>Common denominator {den}. The numerators are {left}, {take} and {last}.</p>
      <p>A − B + C = {label(long)}</p>
      {both&&<><p>A − (B + C) = {label(short)}</p><p>{report}</p></>}
    </>}
  </div>;
}
