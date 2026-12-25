import type {ActivityProps} from "@/lib/public-activities";
import {newsBars9,newsPoll9,newsSeries9,carShares9,newsFmt9,type GraphNews9Model} from "@/lib/public-s9-interpreting-graphs-and-fake-news-tools";
import s from "./curve-plane.module.css";

function Bars({values,base=0,pct=false}:{values:number[];base?:number;pct?:boolean}){
  const top=pct?100:Math.max(...values,1),axis=(x:number)=>221-(x-base)*158/(top-base);
  return <svg role="img" aria-label={"Bars A and B from baseline "+base+" to "+values.join(" and ")+(pct?" percent":"")} viewBox="0 0 456 270">
    {[0,1,2,3,4].map(i=>{
      const y=base+i*(top-base)/4;
      return <g key={i}>
        <path className={s.grid} d={"M76 "+axis(y)+"H444"}/>
        <text textAnchor="end" x="68" y={axis(y)+5}>{newsFmt9(y)}</text>
      </g>;
    })}
    <path className={s.axis} d="M76 50V221H444"/>
    {values.map((n,i)=><g key={i} transform={"translate("+(172+174*i)+" 0)"}>
      <rect x="-54" width="108" y={axis(n)} height={221-axis(n)} fill={i?"var(--copper)":"var(--jade)"} fillOpacity=".73"/>
      <text y={axis(n)-10} textAnchor="middle">{n}{pct?"%":""}</text>
      <text y="249" textAnchor="middle">{"AB"[i]}</text>
    </g>)}
  </svg>;
}
export default function GraphNews9Lab({model,values:v,change}:ActivityProps<GraphNews9Model>){
  const [a,b,c,d,e,f]=v;
  if(model==="s9NewsBars"){
    const p=newsBars9(v);
    return <div className={s.lab}>
      <p>Counts · baseline {p.origin}</p>
      <Bars values={[a,b]} base={p.origin}/>
      <button type="button" onClick={()=>change(2,0)}>Start at zero</button>
      <button type="button" onClick={()=>change(2,Math.max(0,Math.min(a,b)-10))}>Clip axis</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Compare ratios</button>
      {!!d&&<p>Visible B ÷ A {p.ratio} · actual B ÷ A {newsFmt9(b/a)} · change {p.change}%</p>}
    </div>;
  }
  if(model==="s9NewsPoll"){
    const p=newsPoll9(v);
    return <div className={s.lab}>
      <p>{e?"Yes as a percentage of each group":"Number saying yes"}</p>
      <Bars values={p.rows.map(r=>e?r.pct:r.yes)} pct={!!e}/>
      <button type="button" aria-pressed={!!e} onClick={()=>change(4,1-e)}>Use percentages</button>
      <button type="button" aria-pressed={!!f} onClick={()=>change(5,1-f)}>Combine replies</button>
      <table><caption>Survey responses</caption>
        <thead><tr><th>Group</th><th>Yes</th><th>Other</th><th>Total</th></tr></thead>
        <tbody>{p.rows.map((r,i)=><tr key={i}><th scope="row">{"AB"[i]}</th><td>{r.yes}</td><td>{r.no}</td><td>{r.n}</td></tr>)}</tbody>
      </table>
      {!!f&&<p>All responses · {p.pooled}% yes</p>}
    </div>;
  }
  if(model==="s9NewsSeries"){
    const t=newsSeries9(v),xs=t.spec.data,low=Math.min(...xs)-2,high=Math.max(...xs)+2;
    const pt=(x:number,i:number)=>[60+i*70,190-142*(x-low)/(high-low)];
    return <div className={s.lab}>
      <p>{t.spec.name} · positions {t.a} to {t.b}</p>
      <svg role="img" viewBox="0 0 470 242" aria-label={t.spec.name+". Values "+xs.join(", ")+". Selected "+t.values.join(", ")}>
        <rect x={60+(t.a-1)*70-21} width={42+(t.b-t.a)*70} y="19" height="181" fill="var(--jade)" fillOpacity=".13"/>
        {a<3&&<polyline className={s.axis} points={xs.map((x,i)=>pt(x,i).join(",")).join(" ")}/>}
        {xs.map((x,i)=>{
          const [u,w]=pt(x,i);
          return <g key={i} textAnchor="middle">
            <text x={u} y={w-14}>{x}</text>
            <circle cx={u} cy={w} r="7" className={t.a<=i+1&&i+1<=t.b?s.point:s.partner}/>
            <text x={u} y="226">{i+1}</text>
          </g>;
        })}
      </svg>
      <button type="button" onClick={()=>change(2,c%6+1)}>Move second marker</button>
      <button type="button" onClick={()=>change(0,a%3+1)}>Next data set</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Check summary</button>
      {!!d&&<p>Mean {t.mean} · last minus first {t.change}</p>}
    </div>;
  }
  const groups=carShares9(v);
  return <div className={s.lab}>
    <p>Newer share · A {a}% · B {b}%</p>
    <svg role="img" viewBox="0 0 460 150" aria-label={"Fleet composition. Newer cars "+a+" percent and "+b+" percent"}>
      {groups.map((r,i)=><g key={i} transform={"translate(48 "+(16+i*69)+")"}>
        <text x="-29" y="26">{"AB"[i]}</text>
        <rect width={4*r.n} height="39" fill="var(--jade)" fillOpacity=".63"/>
        <rect x={4*r.n} width={400-4*r.n} height="39" fill="var(--copper)" fillOpacity=".52"/>
        <path d={"M"+4*r.n+" 0v39"} className={s.axis}/>
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(1,a)}>Match B to A</button>
    <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Show combined rates</button>
    <table><caption>Repair rates within age groups</caption>
      <thead><tr><th>Fleet</th><th>Newer</th><th>Older</th><th>Overall</th></tr></thead>
      <tbody>{groups.map((r,i)=><tr key={i}><th scope="row">{"AB"[i]}</th><td>{r.young}%</td><td>{r.old}%</td><td>{c?r.combined+"%":"?"}</td></tr>)}</tbody>
    </table>
  </div>;
}
