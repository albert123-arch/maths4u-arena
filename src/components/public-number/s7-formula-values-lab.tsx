import type {ActivityProps} from "@/lib/public-activities";
import {dollars,operations,shopTotal,signs,singleRule,type FormulaValuesModel} from "@/lib/public-s7-formula-values-tools";
import s from "./curve-plane.module.css";

export default function FormulaValuesLab({model,values:v,change}:ActivityProps<FormulaValuesModel>){
  const [a,b,k,h,convert]=v;
  if(model==="s7Grid"){
    const step=Math.min(300/a,222/b),w=step*a,height=step*b,left=(380-w)/2;
    return <div className={s.lab}>
      <p>Each cell has side 1 unit</p>
      <svg viewBox="0 0 380 292" role="img" aria-label={a+" columns and "+b+" rows. "+(k?"Boundary marked":"Area shaded")}>
        <g transform={"translate("+left+" 36)"}>
          <text x={w/2} y="-12" textAnchor="middle">{a}</text>
          <text x="-9" y={height/2+6} textAnchor="end">{b}</text>
          <rect width={w} height={height} fill="var(--jade)" fillOpacity={k?0:.19}/>
          {Array.from({length:a*b},(_,i)=><rect key={i} x={i%a*step} y={Math.floor(i/a)*step} width={step} height={step} className={s.grid}/>)}
          <rect width={w} height={height} className={k?s.span:s.axis}/>
        </g>
      </svg>
      <button type="button" onClick={()=>change(2,1-k)}>{k?"Shade cells":"Trace boundary"}</button>
    </div>;
  }
  if(model==="s7Formula"){
    const labels=["a","b","T"],values=[String(a),String(b),singleRule(v)].map((n,i)=>h===i+1?"?":n);
    return <div className={s.lab}>
      <p>T = a {signs[k]} b</p>
      <svg viewBox="0 0 360 205" role="img" aria-label={values[0]+" "+signs[k]+" "+values[1]+" gives "+values[2]}>
        <path d="M79 86V112H281V86M180 112V133l-7 -8m7 8 7-8" className={s.axis}/>
        <text x="180" y="61" textAnchor="middle" style={{fontSize:31}}>{signs[k]}</text>
        {values.map((num,i)=>{
          const x=[79,281,180][i],y=i===2?169:53;
          return <g key={i}>
            <rect x={x-65} y={y-31} width="130" height="62" rx="10" className={h===i+1?s.other:s.line}/>
            <text x={x} y={y+7} textAnchor="middle" style={{fontSize:20}}>{labels[i]} = {num}</text>
          </g>;
        })}
      </svg>
      <div>{operations.map((op,i)=><button type="button" key={op} onClick={()=>change(2,i)} aria-pressed={i===k}>{op}</button>)}</div>
      {["Show all","Hide a","Hide b","Hide T"].map((label,i)=><button type="button" key={label} onClick={()=>change(3,i)} aria-pressed={i===h}>{label}</button>)}
    </div>;
  }
  const {first,second,total}=shopTotal(v);
  const money=(n:number)=>convert?dollars(n):n+"¢";
  const lines=[k+" × "+money(a)+" = "+money(first),h+" × "+money(b)+" = "+money(second)];
  return <div className={s.lab}>
    <svg viewBox="0 0 360 215" role="img" aria-label={"Shopping basket. "+lines.join(". ")+". Total "+money(total)}>
      <rect x="5" y="6" width="350" height="202" rx="6" className={s.axis}/>
      <text x="180" y="35" textAnchor="middle">RECEIPT</text>
      {lines.map((line,i)=><text key={i} x="180" y={76+40*i} textAnchor="middle" style={{fontSize:20}}>{"pq"[i]} · {line}</text>)}
      <path d="M20 141H340" className={s.guide}/>
      <text x="180" y="181" textAnchor="middle" style={{fontSize:23}}>Total {money(total)}</text>
    </svg>
    <button type="button" onClick={()=>change(4,1-convert)}>{convert?"Show cents":"Show dollars"}</button>
  </div>;
}
