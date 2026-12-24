import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {type NthRules8Model,termRow,termText,membership,compared,commonRun} from "@/lib/public-s8-using-the-nth-term-tools";

export default function NthRules8Lab({model,values:v,change}:ActivityProps<NthRules8Model>){
  const [a,b,d,n,x,y]=v;
  if(model==="s8SharedRun"){
    const {terms}=commonRun(a,b),shared=terms.slice(0,d);
    return <div className={s.lab}>
      <p>A · {termText(a,b)} &nbsp; B · {termText(b,a)}</p>
      <svg viewBox="0 0 445 108" role="img" aria-label={"Common terms "+shared.join(", ")}>
        {shared.map((num,i)=><g key={i}>
          {i>0&&<path d={"M"+(i*88-25)+" 42h50"} className={s.guide}/>}
          <circle cx={44+i*88} cy="42" r="28" className={s.line}/>
          <text x={44+i*88} y="48" textAnchor="middle">{num}</text>
          <text x={44+i*88} y="98" textAnchor="middle">{n?[(num-b)/a,(num-a)/b].join(", "):"?"}</text>
        </g>)}
      </svg>
      <p>Positions in A, then B</p>
      <button type="button" onClick={()=>change(2,d%5+1)}>{d===5?"Start again":"Next common term"}</button>
      <button type="button" aria-pressed={!!n} onClick={()=>change(3,1-n)}>Show positions</button>
    </div>;
  }
  if(model==="s8TermMatch"){
    const {trial,goal,solution}=membership(v);
    return <div className={s.lab}>
      <p>Rule · {termText(a,b,d)}</p>
      <svg viewBox="0 0 424 153" role="img" aria-label={"Position "+x+" gives "+trial+". Target "+goal}>
        <text x="93" y="26" textAnchor="middle">n = {x}</text>
        <text x="331" y="26" textAnchor="middle">Target</text>
        {[trial,goal].map((t,i)=><g key={i}>
          <rect x={14+238*i} y="40" width="158" height="56" rx="8" className={i?s.span:s.line}/>
          <text x={93+i*238} y="75" textAnchor="middle">{t}</text>
        </g>)}
        <text x="212" y="76" textAnchor="middle">{trial===goal?"=":"≠"}</text>
        <text x="212" y="134" textAnchor="middle">{y?solution:"Try a positive whole position"}</text>
      </svg>
      <button type="button" onClick={()=>change(4,Math.max(1,x-1))} disabled={x===1}>One earlier</button>
      <button type="button" onClick={()=>change(4,Math.min(200,x+1))} disabled={x===200}>One later</button>
      <button type="button" aria-pressed={!!y} onClick={()=>change(5,1-y)}>Test membership</button>
    </div>;
  }
  const single=model==="s8NthTable",start=single?n:x,i=single?3:4;
  const {first,second,common}=compared(v);
  const rows=single?[termRow(v).map(t=>x?t:"?")]:[first.map(String),second.map(String)];
  return <div className={s.lab}>
    <p>{single?(x?"Find the rule from these values":termText(a,b,d)):"A · "+termText(a,b)+"    B · "+termText(d,n)}</p>
    <svg viewBox={"0 0 466 "+(single?113:174)} role="img" aria-label={"Starting at position "+start+". "+rows.map(row=>row.join(", ")).join(". ")}>
      {rows[0].map((_,j)=><text key={j} x={64+89*j} y="28" textAnchor="middle">n={start+j}</text>)}
      {rows.map((row,k)=><g key={k} transform={"translate(0 "+(42+61*k)+")"}>
        {!single&&<text x="1" y="33">{k?"B":"A"}</text>}
        {row.map((t,j)=><g key={j} transform={"translate("+(23+89*j)+" 0)"}>
          <rect x="0" width="82" height="52" rx="7" className={!single&&y&&common.includes(Number(t))?s.span:s.axis}/>
          <text x="41" y="33" textAnchor="middle" style={{fontSize:t.length>7?14:16}}>{t}</text>
        </g>)}
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(i,Math.max(1,start-1))} disabled={start===1}>Previous position</button>
    <button type="button" onClick={()=>change(i,Math.min(single?200:120,start+1))} disabled={start===(single?200:120)}>Next position</button>
    <button type="button" aria-pressed={!!v[i+1]} onClick={()=>change(i+1,1-v[i+1])}>{single?(x?"Show rule":"Show values"):"Highlight common values"}</button>
  </div>;
}
