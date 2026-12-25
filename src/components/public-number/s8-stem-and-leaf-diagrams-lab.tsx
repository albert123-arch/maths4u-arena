import type {ActivityProps} from "@/lib/public-activities";
import {leafValue8,pairedLeaves8,stemPlot8,type StemLeaves8Model} from "@/lib/public-s8-stem-and-leaf-diagrams-tools";
import s from "./curve-plane.module.css";

function Dots({a,b,keyValue,centre,range=false}:{a:number[];b?:number[];keyValue:number;centre:boolean;range?:boolean}){
  const x=(t:number)=>36+t*6.3;
  const line=(data:number[],i:number)=>{
    const y=i?191:91,low=data[0],high=data[data.length-1];
    return <g>
      {range&&<line x1={x(low)} x2={x(high)} y1={y} y2={y} className={s.span}/>}
      {data.map((n,j)=>{
        const row=data.slice(0,j).filter(w=>w===n).length;
        const marked=centre&&Math.abs(j-(data.length-1)/2)<=.5;
        return <circle key={j} cx={x(n)} cy={y-14-row*15} r={marked?6:3.7} className={marked?s.point:s.partner}/>;
      })}
      {b&&<text x="12" y={y-12}>{i?"R":"L"}</text>}
      <path d={"M36 "+y+"H414"} className={s.grid}/>
    </g>;
  };
  return <svg role="img" viewBox={"0 0 450 "+(b?230:130)} aria-label={"Ordered values "+a.map(t=>leafValue8(t,keyValue)).join(", ")+(b?". Right "+b.join(", "):"")}>
    {line(a,0)}{b&&line(b,1)}
    {[0,10,20,30,40,50,60].map(n=><text key={n} x={x(n)} y={b?218:118} textAnchor="middle">{leafValue8(n,keyValue)}</text>)}
  </svg>;
}
export default function StemLeaves8Lab({model,values:v,change}:ActivityProps<StemLeaves8Model>){
  if(model==="s8BackToBack"){
    const [l,r]=pairedLeaves8(v),first=Math.min(l.first,r.first);
    return <div className={s.lab}>
      <table>
        <caption>Key · 7 | 2 | 5 means 27 left and 25 right</caption>
        <thead><tr><th>Left</th><th>Stem</th><th>Right</th></tr></thead>
        <tbody>{Array.from({length:Math.max(l.rows.length,r.rows.length)-first},(_,j)=>first+j).map(i=>
          <tr key={i}><td style={{textAlign:"right"}}>{l.rows[i]?.slice().reverse().join(" ")||"—"}</td><th scope="row">{i}</th><td style={{textAlign:"left"}}>{r.rows[i]?.join(" ")||"—"}</td></tr>)}</tbody>
      </table>
      <Dots a={l.sorted} b={r.sorted} keyValue={0} centre={!!v[2]} range={!!v[3]}/>
      <button type="button" aria-pressed={!!v[2]} onClick={()=>change(2,1-v[2])}>Medians</button>
      <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Ranges</button>
      {!!v[2]&&<p>Medians · {l.median} and {r.median}</p>}
      {!!v[3]&&<p>Ranges · {l.range} and {r.range}</p>}
    </div>;
  }
  const p=stemPlot8(v);
  return <div className={s.lab}>
    <p>Values · {p.values.join(", ")}</p>
    <table>
      <caption>Key · 2 | 4 means {leafValue8(24,v[1])}</caption>
      <thead><tr><th>Stem</th><th>Leaves</th></tr></thead>
      <tbody>{p.rows.slice(p.first).map((row,i)=><tr key={i}><th scope="row">{p.first+i}</th><td style={{textAlign:"left"}}>{row.join(" ")||"—"}</td></tr>)}</tbody>
    </table>
    <Dots a={p.sorted} keyValue={v[1]} centre={!!v[5]}/>
    <button type="button" aria-pressed={!!v[2]} onClick={()=>change(2,1-v[2])}>Order leaves</button>
    <button type="button" onClick={()=>change(1,(v[1]+1)%3)}>Change key</button>
    <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Insert code</button>
    <button type="button" aria-pressed={!!v[5]} onClick={()=>change(5,1-v[5])}>Middle positions</button>
    <p>Extra code {v[4]} represents {leafValue8(v[4],v[1])}</p>
    {!!v[5]&&<p>Median {p.median}</p>}
  </div>;
}
