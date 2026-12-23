import type {ActivityProps} from "@/lib/public-activities";
import {conditionalPaths,conditions,tableConditions,type ConditionalProbabilityModel} from "@/lib/public-conditional-probability-tools";
import {value} from "@/lib/public-fractions-tools";
import s from "./curve-plane.module.css";

export default function ConditionalProbabilityLab({model,values:v,change}:ActivityProps<ConditionalProbabilityModel>){
  const {paths,n,k,total,mask,pool}=conditionalPaths(model,v);
  const table=model==="cpTable",rules=table?tableConditions:conditions,last=v.length-1;
  const label=rules[pool]+". "+paths.map(p=>p.name+" "+(table?p.w:p.probability)+(!p.inside?" excluded":p.hit?" selected":"")).join(", ");
  const status=(i:number)=>!paths[i].inside?"×":paths[i].hit?"✓":"";
  return <div className={s.lab}>
    <p>{table?"Target cells":"Target paths"}</p>
    <div>{paths.map((p,i)=><button type="button" key={p.name} aria-pressed={p.chosen} onClick={()=>change(last-1,mask^(1<<i))}>{p.name}</button>)}
      <button type="button" onClick={()=>change(last-1,0)}>Clear</button></div>
    {table?<svg viewBox="0 0 340 196" role="img" aria-label={label}>
      <text x="110" y="24" textAnchor="middle">Y</text><text x="205" y="24" textAnchor="middle">N</text>
      <text x="294" y="24" textAnchor="middle">Total</text>
      {[0,1].map(i=><g key={i}>
        <text x="28" y={70+53*i} textAnchor="middle">{i?"B":"A"}</text>
        <text x="294" y={70+53*i} textAnchor="middle">{v[2*i]+v[2*i+1]}</text>
        <text x={110+95*i} y="175" textAnchor="middle">{v[i]+v[i+2]}</text>
      </g>)}
      {paths.map((p,i)=>{
        const x=110+95*(i%2),y=64+53*(i>>1);
        return <g key={p.name}>
          <rect x={x-46} y={y-25} width="92" height="50" stroke="currentColor" fill={p.hit?"var(--jade)":"currentColor"} fillOpacity={p.hit ? .33 : p.inside ? 0 : .14}/>
          <text x={x} y={y+6} textAnchor="middle">{p.w} {status(i)}</text>
        </g>;
      })}
      <text x="28" y="175" textAnchor="middle">Total</text><text x="294" y="175" textAnchor="middle">{total}</text>
    </svg>:<svg viewBox="0 0 432 250" role="img" aria-label={label}>
      {[0,1].map(i=>{
        const y=64+i*122,active=paths[2*i].inside||paths[2*i+1].inside;
        return <g key={i}>
          <line x1="6" y1="125" x2="55" y2={y} className={active?s.line:s.guide}/>
          <text x="62" y={y+6}>{i?"B":"R"} {paths[2*i].first}</text>
          {[0,1].map(j=>{
            const idx=i*2+j,p=paths[idx],Y=y+(j?30:-30);
            return <g key={p.name}>
              <line x1="135" y1={y} x2="184" y2={Y} className={!p.inside?s.guide:p.hit?s.span:s.axis}/>
              <text x="191" y={Y+6}>{j?"B":"R"} {p.second}</text>
              <text x="268" y={Y+6}>{p.name} {status(idx)}</text>
              <text x="429" y={Y+6} textAnchor="end">{p.probability}</text>
            </g>;
          })}
        </g>;
      })}
    </svg>}
    <p>✓ target within the condition · × excluded</p>
    <div>{rules.map((rule,i)=><button type="button" key={rule} aria-pressed={pool===i} onClick={()=>change(last,i)}>{rule}</button>)}</div>
    <details><summary>Why this denominator?</summary>
      {!n?<p>The condition has no possible outcomes.</p>:<>
        <p>Allowed {value(n,total)} · target within pool {value(k,total)}</p>
        <p>{value(k,total)} ÷ {value(n,total)} = {value(k,n)}</p>
        <table><caption>Probabilities before and after the condition</caption>
          <thead><tr><th>{table?"Cell":"Path"}</th><th>Before</th><th>After</th></tr></thead>
          <tbody>{paths.map(p=><tr key={p.name}><th scope="row">{p.name}</th><td>{p.probability}</td><td>{p.inside?value(p.w,n):"0"}</td></tr>)}</tbody>
        </table>
      </>}
    </details>
  </div>;
}
