import type {ActivityProps} from "@/lib/public-activities";
import {bands,classOf,hidden,type GroupedModel} from "@/lib/public-grouped-tools";
import s from "./grouped-lab.module.css";

type Props=ActivityProps<GroupedModel>;
const pos=(n:number)=>40+11*n;
function Ends({values:[n,r],change}:Props){
  const selected=classOf(n,r);
  const label=(i:number)=>10*i+(r?" < x ≤ ":" ≤ x < ")+10*(i+1);
  return <>
    <svg role="img" viewBox="0 0 520 318" aria-label={"Reading "+n+" on "+(r?"right":"left")+" closed intervals of width 10"}>
      <path d={"M"+pos(n)+" 31V257"} className={s.cut}/>
      {[0,1,2,3].map(i=><g key={i} transform={"translate("+pos(10*i)+" "+(62+54*i)+")"}>
        <path className={i===selected?s.mark:s.axis} d="M0 0H110"/>
        <circle r="9" className={r?s.open:s.dot}/><circle cx="110" r="9" className={r?s.dot:s.open}/>
        <rect x={i<2?163:-219} y="-17" width="168" height="34" fill="var(--page)"/>
        <text x={i<2?247:-135} y={8}>{label(i)}</text>
      </g>)}
      <path d="M40 257H480" className={s.axis}/>
      <text x={pos(n)} y="25">{n}</text>
      {[0,10,20,30,40].map(v=><text key={v} x={pos(v)} y="294">{v}</text>)}
    </svg>
    <button type="button" onClick={()=>change(1,1-r)}>{r?"Include left":"Include right"}</button>
    <button type="button" onClick={()=>change(0,(10*Math.floor(n/10)+10)%50)}>Next boundary</button>
  </>;
}
function Table({model,values:v,change}:Props){
  const discrete=model==="grpDiscrete",show=!!v[4];
  const {rows}=bands(v.slice(0,4),discrete);
  const k=142/Math.max(1,...rows.map(r=>r.count));
  return <>
    <table>
      <caption>{discrete?"Integer scores, both ends included":"Measurements in equal intervals"}</caption>
      <thead><tr><th scope="col">Class</th><th scope="col">f</th><th scope="col">Midpoint</th>{show&&<th scope="col">Product</th>}</tr></thead>
      <tbody>{rows.map(({lo,hi,count,mid,product})=><tr key={lo}>
        <th scope="row">{lo}{discrete?" to ":" ≤ x < "}{hi}</th><td>{count}</td><td>{mid}</td>{show&&<td>{product}</td>}
      </tr>)}</tbody>
    </table>
    <svg role="img" viewBox="0 0 520 230" aria-label={"Frequencies at class midpoints. "+rows.map(r=>r.mid+" represents "+r.count+" observations").join(", ")}>
      {rows.map(({count,mid},i)=><g key={mid} transform={"translate("+(95+110*i)+" 180)"}>
        <rect className={s.bar} x="-55" width="110" y={-k*count} height={k*count}/>
        <text y={-k*count-11}>{count}</text>
        <path className={s.cut} d={"M0 0V"+(-k*count)}/>
        <text y="35">{mid}</text>
      </g>)}
      <path d="M40 180H480" className={s.axis}/>
    </svg>
    <p>Frequency above · midpoint below</p>
    <button type="button" onClick={()=>change(4,1-v[4])}>{show?"Hide":"Show"} products</button>
    <button type="button" onClick={()=>change(3,v[3]===12?0:v[3]+1)}>{v[3]===12?"Clear last class":"Add one to last class"}</button>
  </>;
}

function Slide({model,values:v,change}:Props){
  const span=model==="grpRange";
  const readings=span?[v[0],12,23,v[1]]:hidden(v).readings;
  const n=span?4:3,step=440/n,point=(x:number)=>40+x*step/10;
  return <>
    <p>Actual readings · {readings.join(", ")}</p>
    <svg role="img" viewBox="0 0 520 250" aria-label={"Values "+readings.join(", ")+" in intervals of width ten. Dashed midpoints."}>
      {Array.from({length:n},(_,i)=><g key={i} transform={"translate("+(40+step*i)+" 46)"}>
        <rect width={step} height="141" className={s.band}/>
        <text x={step/2} y="-15">{10*i+5}</text>
        <path d={"M"+step/2+" 0v141"} className={s.cut}/>
      </g>)}
      {readings.map((a,i)=><circle key={i} className={s.dot} cx={point(a)} cy={span?116:167-35*(i-readings.indexOf(a))-(i>=2&&i<5?18:0)} r="10"/>)}
      {span&&<path className={s.mark} d={"M"+point(v[0])+" 145v17H"+point(v[1])+"v-17"}/>}
      {Array.from({length:n+1},(_,i)=><text key={i} x={point(i*10)} y="225">{10*i}</text>)}
    </svg>
    <p>Dashed midpoints above · class boundaries below</p>
    {span?<><button type="button" onClick={()=>change(0,9.9)}>Try 9.9</button><button type="button" onClick={()=>change(1,30)}>Try 30</button></>:
      <><button type="button" onClick={()=>change(1,10)}>Move three to 10</button><button type="button" onClick={()=>change(1,19)}>Move three to 19</button></>}
  </>;
}

export default function GroupedLab(props:Props){
  const {model}=props;
  return <div className={s.lab}>{model==="grpEnds"?<Ends {...props}/>:model==="grpMean"||model==="grpDiscrete"?<Table {...props}/>:<Slide {...props}/>}</div>;
}
