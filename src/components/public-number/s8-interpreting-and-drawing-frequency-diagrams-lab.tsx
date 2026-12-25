import type {ActivityProps} from "@/lib/public-activities";
import {inClass8,interval8,timeBins8,type FrequencyDiagrams8Model} from "@/lib/public-s8-interpreting-and-drawing-frequency-diagrams-tools";
import s from "./curve-plane.module.css";

function Bars({values,kind,width,labels}:{values:number[];kind:number;width:number;labels:boolean}){
  const step=Math.max(1,Math.ceil(Math.max(...values)/4)),w=360/values.length,gap=kind===2?0:12;
  const name=["Category","Count","Time (minutes)"][kind];
  return <svg role="img" viewBox="0 0 450 305" aria-label={name+" frequencies in order "+values.join(", ")+(kind===2?", equal classes of width "+width:"")}>
    <text x="48" y="24">Frequency</text>
    {[0,1,2,3,4].map(i=><g key={i}>
      <path d={"M52 "+(226-43*i)+"h360"} className={s.grid}/>
      <text x="43" y={232-43*i} textAnchor="end">{i*step}</text>
    </g>)}
    {values.map((n,i)=>{
      const h=n*43/step;
      return <g key={i} transform={"translate("+(52+i*w)+" 0)"}>
        <rect x={gap} y={226-h} height={h} width={w-2*gap} fill="var(--jade)" fillOpacity=".42" stroke="currentColor" strokeWidth="1.8"/>
        <text x={kind===2?0:w/2} y="251" textAnchor="middle">{kind===2?width*i:kind===1?i:"ABCD"[i]}</text>
        {labels&&<text x={w/2} y={218-h} textAnchor="middle">{n}</text>}
      </g>;
    })}
    <path d="M52 45V226H412" className={s.axis}/>
    {kind===2&&<text x="412" y="251" textAnchor="middle">{width*values.length}</text>}
    <text x="225" y="285" textAnchor="middle">{name}</text>
  </svg>;
}
export default function FrequencyDiagrams8Lab({model,values:v,change}:ActivityProps<FrequencyDiagrams8Model>){
  if(model==="s8IntervalDot"){
    const [t,u,reveal]=v,index=inClass8(t,u);
    return <div className={s.lab}>
      <svg viewBox="0 0 450 280" role="img" aria-label={t+" minutes. Each class includes its "+(u?"upper":"lower")+" boundary."}>
        {[0,1,2,3].map(i=><g key={i} transform={"translate("+(42+i*90)+" "+(44+54*i)+")"}>
          <path d="M0 0H90" className={reveal&&i===index?s.span:s.line}/>
          {[0,1].map(j=><circle key={j} cx={90*j} r="6" stroke="currentColor" strokeWidth="2" fill={j===u?"currentColor":"var(--page)"}/>)}
          <text x={i<2?110:-20} y="5" textAnchor={i<2?"start":"end"}>{interval8(i,u)}</text>
        </g>)}
        <path d={"M"+(42+t*18)+" 27V235"} className={s.other}/>
        <text x={42+t*18} y="21" textAnchor="middle">{t}</text>
        {[0,5,10,15,20].map(n=><text key={n} x={42+n*18} y="257" textAnchor="middle">{n}</text>)}
      </svg>
      <button type="button" onClick={()=>change(1,1-u)}>Swap endpoints</button>
      <button type="button" aria-pressed={!!reveal} onClick={()=>change(2,1-reveal)}>Locate value</button>
      {!!reveal&&<p aria-live="polite">{index>=0&&index<4?interval8(index,u):"Outside these classes"}</p>}
    </div>;
  }
  if(model==="s8ContinuousBins"){
    const {raw,width,rows,counts}=timeBins8(v);
    return <div className={s.lab}>
      <p>Minutes · {raw.join(", ")}</p>
      <Bars values={counts} kind={2} width={width} labels={!!v[3]}/>
      <button type="button" onClick={()=>change(1,(v[1]+1)%3)}>Next width</button>
      <button type="button" onClick={()=>change(2,1-v[2])}>Swap endpoints</button>
      <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Group readings</button>
      <p>{v[2]?"Upper":"Lower"} endpoint included · width {width} min</p>
      {!!v[3]&&<table>
        <caption>Waiting times in minutes</caption>
        <thead><tr><th>Class</th><th>Values</th><th>Count</th></tr></thead>
        <tbody>{rows.map(r=><tr key={r.name}><th scope="row">{r.name}</th><td>{r.items.join(", ")||"—"}</td><td>{r.items.length}</td></tr>)}</tbody>
      </table>}
    </div>;
  }
  return <div className={s.lab}>
    <Bars values={v.slice(0,4)} kind={v[4]} width={5} labels={!!v[5]}/>
    {["Categories","Counts","Time"].map((label,i)=><button type="button" key={label} aria-pressed={v[4]===i} onClick={()=>change(4,i)}>{label}</button>)}
    <button type="button" aria-pressed={!!v[5]} onClick={()=>change(5,1-v[5])}>Show heights</button>
    {v[4]===2&&<p>Include the lower boundary of each 5-minute class.</p>}
  </div>;
}
