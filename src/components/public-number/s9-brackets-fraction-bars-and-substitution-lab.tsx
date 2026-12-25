import type {ActivityProps} from "@/lib/public-activities";
import {fractionScope9,scopes9,type BracketsBars9Model} from "@/lib/public-s9-brackets-fraction-bars-and-substitution-tools";
import s from "./curve-plane.module.css";

export default function BracketsBars9Lab({values:v,change}:ActivityProps<BracketsBars9Model>){
  const [x,a,b,c,k,show]=v,top=k===1||k===3,bot=k<=2;
  const wrap=(n:number)=>n<0?"("+n+")":String(n);
  const num=top?wrap(x)+" + "+wrap(a):wrap(a),den=bot?b+" − "+c:String(b);
  const left=top?"":wrap(x)+" + ",right=bot?"":" − "+c;
  const entry=left+(top?"("+num+")":num)+" ÷ "+(bot?"("+den+")":den)+right;
  return <div className={s.lab}>
    <svg viewBox="0 0 446 186" role="img" aria-label={entry}>
      <g textAnchor="middle">
        <text x="223" y="42" style={{fontSize:24}}>{num}</text>
        <path d="M119 74H327" className={s.line}/>
        <text x="223" y="116" style={{fontSize:24}}>{den}</text>
        <text x="61" y="81" style={{fontSize:22}}>{left}</text>
        <text x="385" y="81" style={{fontSize:22}}>{right}</text>
        <text x="223" y="167">{entry}</text>
      </g>
    </svg>
    {scopes9.map((label,i)=><button key={i} type="button" aria-pressed={i+1===k} onClick={()=>change(4,i+1)}>{label}</button>)}
    <button type="button" onClick={()=>change(3,b)}>Match lower numbers</button>
    <button type="button" onClick={()=>change(5,1-show)} aria-pressed={!!show}>Reveal answer</button>
    {!!show&&<p>{fractionScope9(v)}</p>}
  </div>;
}
