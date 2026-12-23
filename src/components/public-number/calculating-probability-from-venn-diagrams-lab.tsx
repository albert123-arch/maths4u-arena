import type {ActivityProps} from "@/lib/public-activities";
import {regionNames} from "@/lib/public-events-tools";
import {pools,vennSelection,type VennProbabilityModel} from "@/lib/public-calculating-probability-from-venn-diagrams-tools";
import s from "./curve-plane.module.css";

const top="180 43.397",base="180 216.603";
const shapes=[
  "M"+top+" A100 100 0 1 0 "+base+" A100 100 0 0 1 "+top+"Z",
  "M"+top+" A100 100 0 0 0 "+base+" A100 100 0 0 0 "+top+"Z",
  "M"+top+" A100 100 0 1 1 "+base+" A100 100 0 0 0 "+top+"Z",
  "M6 6H354V270H6Z M"+top+" A100 100 0 1 0 "+base+" A100 100 0 1 0 "+top+"Z"
];
const centres=[[80,130],[180,130],[280,130],[180,245]];
export default function VennProbabilityLab({model,values:v,change}:ActivityProps<VennProbabilityModel>){
  const {counts,inside,hits,issue,valid}=vennSelection(model,v);
  const mask=v[4],description=counts.map((c,i)=>regionNames[i]+" "+c+(!inside[i]?" excluded":hits[i]?" selected":"")).join(", ");
  return <div className={s.lab}>
    <p>Choose regions</p>
    <div>{regionNames.map((name,i)=><button key={name} type="button" aria-pressed={!!(mask&(1<<i))} onClick={()=>change(4,mask^(1<<i))}>{name}</button>)}</div>
    <div>{[["Clear",0],["A",3],["B",6],["Union",7],["Exactly one",5],["Reverse",15-mask]].map(([name,k])=>
      <button key={name} type="button" onClick={()=>change(4,Number(k))}>{name}</button>)}</div>
    <svg viewBox="0 0 360 276" role="img" aria-label={valid?pools[v[5]]+". "+description:issue}>
      {shapes.map((d,i)=><path key={i} d={d} fillRule="evenodd" fill={inside[i]?"var(--jade)":"currentColor"} fillOpacity={!inside[i] ? .13 : hits[i] ? .3 : 0}/>)}
      <rect x="6" y="6" width="348" height="264" className={s.axis}/>
      <circle cx="130" cy="130" r="100" className={s.axis}/><circle cx="230" cy="130" r="100" className={s.axis}/>
      <text x="35" y="44">A</text><text x="311" y="44">B</text>
      {centres.map(([x,y],i)=><text x={x} y={y+6} textAnchor="middle" key={i}>{valid?counts[i]:"?"}{!inside[i]?" ×":hits[i]?" ✓":""}</text>)}
    </svg>
    <p>✓ success · × outside the pool</p>
    <div>{pools.map((name,i)=><button key={name} type="button" aria-pressed={v[5]===i} onClick={()=>change(5,i)}>{name}</button>)}</div>
    {valid&&<details><summary>Check the four regions</summary>
      <table><caption>Survey totals</caption>
        <thead><tr><th>Group</th><th>B</th><th>Outside B</th><th>Total</th></tr></thead>
        <tbody>{[["A",counts[1],counts[0]],["Outside A",counts[2],counts[3]],["Total",counts[1]+counts[2],counts[0]+counts[3]]].map(([name,b,c])=>
          <tr key={name}><th scope="row">{name}</th><td>{b}</td><td>{c}</td><td>{Number(b)+Number(c)}</td></tr>)}</tbody>
      </table>
    </details>}
  </div>;
}
