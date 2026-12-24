import type {ActivityProps} from "@/lib/public-activities";
import {rateTable,resizeBites,type UnitRatesModel} from "@/lib/public-s7-using-direct-proportion-tools";
import s from "./curve-plane.module.css";

export default function UnitRatesLab({model,values:v,change}:ActivityProps<UnitRatesModel>){
  const [a,b,n,mode,shown]=v;
  if(model==="s7OatBites"){
    const items=resizeBites(a),row=items[b-1];
    return <div className={s.lab}>
      <p>{row.label} · {a} {a===1?"portion":"portions"}</p>
      <svg viewBox="0 0 370 137" role="img" aria-label={Math.floor(a/6)+" full trays and "+a%6+" extra portions of six"}>
        {Array.from({length:6},(_,i)=><g key={i} transform={"translate("+(5+122*(i%3))+" "+(5+66*Math.floor(i/3))+")"}>
          <rect width="114" height="56" rx="9" className={s.axis}/>
          {Array.from({length:6},(_,j)=><circle key={j} cx={20+37*(j%3)} cy={15+26*Math.floor(j/3)} r="10" className={s.axis} style={{fill:6*i+j<a?"var(--jade)":"none"}}/>)}
        </g>)}
      </svg>
      <table><caption>Oat bites · servings</caption><thead><tr><th>Item</th><th>6</th><th>1</th><th>{a}</th></tr></thead>
        <tbody>{items.map((r,i)=><tr key={r.label} style={{fontWeight:i===b-1?700:400}}><th scope="row">{r.label}</th><td>{r.original}</td><td>{n?r.one:"?"}</td><td>{mode?r.scaled:"?"}</td></tr>)}</tbody>
      </table>
      <button type="button" onClick={()=>change(1,b%5+1)}>Next ingredient</button>
      <button type="button" onClick={()=>change(2,1-n)}>{n?"Hide unit":"One serving"}</button>
      <button type="button" onClick={()=>change(3,1-mode)}>{mode?"Hide amounts":"Scale recipe"}</button>
    </div>;
  }
  const r=rateTable(v),w=316/Math.max(a,n);
  return <div className={s.lab}>
    <p>{r.batches} full batches · {r.extra} extra units</p>
    <svg viewBox="0 0 360 152" role="img" aria-label={"Compare "+a+" units giving "+b+" with "+n+" units at the same rate"}>
      {[a,n].map((k,i)=><g key={i} transform={"translate(22 "+(36+73*i)+")"}>
        <text y="-10">{k} {k===1?"unit":"units"} → {i?shown?r.target:"?":b}</text>
        <rect width={w*k} height="32" className={s.axis}/>
        {Array.from({length:k},(_,j)=><rect key={j} x={w*j+.7} y="1" width={w-1.4} height="30" fill={Math.floor(j/a)%2?"var(--copper)":"var(--jade)"}/>)}
      </g>)}
    </svg>
    <p>{mode?b+" ÷ "+a+" = "+r.one+" → × "+n:b+" × ("+r.factor+")"} = {shown?r.target:"?"}</p>
    <button type="button" onClick={()=>change(3,1-mode)}>{mode?"Use multiplier":"Go via one"}</button>
    <button type="button" onClick={()=>change(4,1-shown)}>{shown?"Hide result":"Complete table"}</button>
  </div>;
}
