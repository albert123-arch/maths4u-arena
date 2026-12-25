import type {ActivityProps} from "@/lib/public-activities";
import {monoShape9,sideValues9,parts9,type Monomials9Model} from "@/lib/public-s9-simplifying-algebraic-expressions-tools";
import s from "./curve-plane.module.css";
export default function Monomials9Lab({model,values:v,change}:ActivityProps<Monomials9Model>){
  const last=v.length-1,show=!!v[last];
  const check=<button type="button" aria-pressed={show} onClick={()=>change(last,1-v[last])}>Compare results</button>;
  if(model==="s9CompareSides"){
    const {left,right,report}=sideValues9(v);
    return <div className={s.lab}>
      <p>A = {v[0]}x<sup>{v[1]}</sup> · B = {v[2]}x<sup>{v[3]}</sup> · x = {v[4]}</p>
      <svg role="img" aria-label={show?report:left===right?"Equal lengths":left>right?"A is longer":"B is longer"} viewBox="0 0 386 148">
        {[left,right].map((n,i)=><g key={i} transform={"translate(0 "+(36+i*74)+")"}>
          <text x="9" y="6">{"AB"[i]}</text>
          <rect x="42" width={326*n/Math.max(left,right)} height="35" y="-17" className={i?s.span:s.line}/>
        </g>)}
      </svg>
      {check}
      {show&&<p>{report}</p>}
    </div>;
  }
  if(model==="s9ShapeTerms"){
    const {name,formula,base,top,h,report}=monoShape9(v);
    const shift=v[0]===2?base*.2:(base-top)*.4,scale=Math.min(312/Math.max(base,shift+top),224/h);
    const X=(u:number)=>46+u*scale,H=h*scale;
    return <div className={s.lab}>
      <p>{name} · {formula}</p>
      <svg role="img" viewBox="0 0 400 292" aria-label={name+" with "+formula}>
        <g transform="translate(0 34)">
          <polygon points={[[X(0),H],[X(shift),0],[X(shift+top),0],[X(base),H]].join(" ")} className={s.line}/>
          {!!v[3]&&<>
            <path d={"M"+X(shift)+" 0V"+H+"m0 -7h7v7"} className={s.guide}/>
            <text textAnchor="end" x={X(shift)-6} y={H/2+4}>{h}</text>
          </>}
          <text x={X(base/2)} textAnchor="middle" y={H+24}>{base}</text>
          {v[0]===4&&<text x={X(shift+top/2)} textAnchor="middle" y="-10">{top}</text>}
        </g>
      </svg>
      <button type="button" onClick={()=>change(0,v[0]%4+1)}>Next outline</button>
      <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Perpendicular height</button>
      {check}
      {show&&<p>{report}</p>}
    </div>;
  }
  const [a,p,q,b,u,w,d]=v,{terms,report}=parts9(v);
  const row=[[a,b],...terms];
  return <div className={s.lab}>
    <p>({a}x<sup>{p}</sup>y<sup>{q}</sup>) {d?"÷":"×"} ({b}x<sup>{u}</sup>y<sup>{w}</sup>)</p>
    <svg role="img" viewBox="0 0 382 182" aria-label={show?report:"Combine numbers, then combine indices of matching letters"}>
      {row.map(([m,n],i)=><g key={i} transform={"translate(0 "+(32+59*i)+")"}>
        <text x="10" y="6">{["Coefficient","Index of x","Index of y"][i]}</text>
        <rect x="150" y="-21" rx="6" width="68" height="42" className={s.line}/>
        <rect x="296" y="-21" rx="6" width="68" height="42" className={s.span}/>
        <text textAnchor="middle" x="184" y="6">{m}</text>
        <text textAnchor="middle" x="257" y="6">{i?(d?"−":"+"):d?"÷":"×"}</text>
        <text textAnchor="middle" x="330" y="6">{n}</text>
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(6,1-d)}>{d?"Multiply":"Divide"}</button>
    {check}
    {(show||!terms.length)&&<p>{report}</p>}
  </div>;
}
