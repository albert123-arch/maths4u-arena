import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {type SimpleFunctions8Model,arrowCards,machinePath,quotes} from "@/lib/public-s8-representing-simple-functions-tools";

export default function SimpleFunctions8Lab({model,values:v,change}:ActivityProps<SimpleFunctions8Model>){
  const [a,b,c,d,n,back]=v;
  if(model==="s8Arrows"){
    const {inputs,outputs,links}=arrowCards[a-1];
    const yi=(i:number)=>62+73*i,yo=(i:number)=>135+73*(i-(outputs.length-1)/2);
    const names=inputs.map((x,i)=>x+" → "+(links[i].map(k=>outputs[k]).join(", ")||"none"));
    return <div className={s.lab}>
      <svg viewBox="0 0 380 247" role="img" aria-label={"Mapping. "+names.join(". ")}>
        <text x="60" y="22" textAnchor="middle">Input</text>
        <text x="319" y="22" textAnchor="middle">Output</text>
        {inputs.map((num,i)=><g key={i}>
          <circle className={s.axis} cx="60" cy={yi(i)} r="24"/>
          <text x="60" y={yi(i)+6} textAnchor="middle">{num}</text>
          {links[i].map(j=>{
            const angle=Math.atan2(yo(j)-yi(i),198)*180/Math.PI;
            return <g key={j} opacity={b&&b!==i+1 ? .18 : 1}>
              <line x1="89" y1={yi(i)} x2="287" y2={yo(j)} className={i+1===b?s.span:s.line}/>
              <path className={i+1===b?s.span:s.line} d="M-12 -6L0 0L-12 6" transform={"translate(287 "+yo(j)+") rotate("+angle+")"}/>
            </g>;
          })}
        </g>)}
        {outputs.map((num,j)=><g key={j}>
          <circle className={s.axis} cx="319" cy={yo(j)} r="24"/>
          <text x="319" y={yo(j)+6} textAnchor="middle">{num}</text>
        </g>)}
      </svg>
      {c===1&&<table><caption>Mapping card {a}</caption><thead><tr><th>Input</th><th>Output values</th></tr></thead>
        <tbody>{inputs.map((x,i)=><tr key={i}><th scope="row">{x}</th><td>{links[i].map(j=>outputs[j]).join(", ")||"None"}</td></tr>)}</tbody></table>}
      <button type="button" onClick={()=>change(1,(b+1)%4)}>{b===3?"All inputs":"Follow one input"}</button>
      <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Show the table</button>
      <button type="button" onClick={()=>change(0,a%6+1)}>Next mapping</button>
    </div>;
  }
  if(model==="s8Fees"){
    const {first,second}=quotes(v),scale=330/Math.max(1,first,second);
    return <div className={s.lab}>
      <svg viewBox="0 0 436 197" role="img" aria-label={"For "+n+" items, A costs "+first+" including fee "+b+". B costs "+second+" including fee "+d}>
        {[first,second].map((cost,i)=>{
          const fee=i?d:b;
          return <g key={i} transform={"translate(28 "+(9+94*i)+")"}>
            <text x="0" y="22">{i?"B":"A"} · {fee} fixed + {cost-fee} for items</text>
            <rect y="35" width={fee*scale} height="31" fill="var(--copper)"/>
            <rect y="35" x={fee*scale} width={(cost-fee)*scale} height="31" fill="var(--jade)"/>
            <text x={cost*scale+8} y="57">{cost}</text>
          </g>;
        })}
      </svg>
      <button type="button" onClick={()=>change(4,n-1)} disabled={!n}>One fewer</button>
      <button type="button" onClick={()=>change(4,n+1)} disabled={n>=100}>One more</button>
    </div>;
  }
  const {start,first,middle,second,end}=machinePath(v);
  return <div className={s.lab}>
    <svg viewBox="0 0 424 254" role="img" aria-label={(back?"Work back. ":"Forward. ")+[start,first,middle,second,end].join(", ")}>
      {[start,middle,end].map((label,i)=><g key={i} transform={"translate(0 "+(i*97+8)+")"}>
        <text x="85" y="28" textAnchor="end">{i===1?"Middle":(i===0)===(back===0)?"Input":"Output"}</text>
        <rect x="95" width="168" height="42" rx="7" className={i===2?s.span:s.line}/>
        <text x="179" y="28" textAnchor="middle">{label}</text>
        {i<2&&<><path d="M179 43V92m-7 -8l7 8 7 -8" className={s.axis}/>
          <text x="194" y="75">{i?second:first}</text></>}
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(5,1-back)}>{back?"Run forwards":"Find the input"}</button>
  </div>;
}
