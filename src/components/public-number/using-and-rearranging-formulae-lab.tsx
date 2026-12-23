import type {ActivityProps} from "@/lib/public-activities";
import {linear} from "@/lib/public-equations-tools";
import {disc,gather,type UsingFormulaeModel} from "@/lib/public-using-and-rearranging-formulae-tools";
import s from "./curve-plane.module.css";

export default function UsingFormulaeLab({model,values:v,change}:ActivityProps<UsingFormulaeModel>){
  const [a,b,c,d,collect]=v,toggle=(i:number,label:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{label}</button>;
  if(model==="ufDisc"){
    const r=25+80*Math.sqrt(a/250),{radius,unit,measurement}=disc(v);
    return <div className={s.lab}>
      <p>{b?"A = πr²":"C = 2πr"} · {measurement}</p>
      <svg role="img" aria-label={"Circle with radius "+radius+" "+unit+(b?", shaded area":", marked circumference")} viewBox="0 0 360 238">
        <circle cx="180" cy="119" r={r} stroke={b?"currentColor":"var(--jade)"} strokeWidth={b?2:6} fill="var(--jade)" fillOpacity={b ? .28 : 0}/>
        <line x1="180" y1="119" x2={180+r} y2="119" className={s.span}/>
        <circle cx="180" cy="119" r="5" className={s.dot}/>
        <text x={180+r/2} y="110" textAnchor="middle">r</text>
      </svg>
      <p>{b?"r = √(A / π)":"r = C / (2π)"} · {radius} {unit}</p>
      {toggle(1,"Use area")}{toggle(2,"Convert to metres")}
    </div>;
  }
  const {k,s:total}=gather(v),terms=collect?[linear(k,0),String(total)]:[linear(a,b),linear(c,d)];
  return <div className={s.lab}>
    <p>{linear(a,b)} = {linear(c,d)}</p>
    <svg viewBox="0 0 380 128" role="img" aria-label={terms.join(" equals ")}>
      {terms.map((t,i)=><g key={i} transform={"translate("+(12+i*206)+" 0)"}>
        <rect x="0" y="32" width="150" height="52" rx="8" fill={i?"var(--copper)":"var(--jade)"} fillOpacity=".18" stroke="currentColor"/>
        <text x="75" y="64" textAnchor="middle">{t}</text>
        <text x="75" y="112" textAnchor="middle">{collect?(i?"d − b":"(a − c)x"):(i?"cx + d":"ax + b")}</text>
      </g>)}
      <text x="190" y="64" textAnchor="middle">=</text>
    </svg>
    {toggle(4,"Collect terms")}<button type="button" onClick={()=>change(2,a)}>Match coefficients</button>
  </div>;
}
