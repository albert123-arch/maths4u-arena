import type {ActivityProps} from "@/lib/public-activities";
import {value} from "@/lib/public-fractions-tools";
import {overlap,paths,regionNames,repeat,routes,runs,sets,tree,type EventsModel} from "@/lib/public-events-tools";
import s from "./events-lab.module.css";

const jade="var(--jade)",warm="var(--copper)",edge="var(--edge)";
export default function EventsLab({model,values:v,change}:ActivityProps<EventsModel>){
  const [a,b,c,d,e]=v;
  const pick=(options:string[],index:number)=><div className={s.keys}>
    {options.map((label,i)=><button type="button" key={label} aria-pressed={v[index]===i+1} onClick={()=>change(index,i+1)}>{label}</button>)}
  </div>;
  if(model==="peVenn"){
    const {counts,selected,hit,n}=overlap(v);
    return <div className={s.lab}>
      {pick(sets,4)}
      <svg viewBox="0 0 480 260" role="img" aria-label={regionNames.map((name,i)=>name+" "+counts[i]).join(", ")+". Selected "+sets[e-1]}>
        <rect x="4" y="4" width="472" height="252" fill="none" stroke={edge} strokeWidth="2" rx="10"/>
        {[160,320].map((x,i)=><g key={x}>
          <circle cx={x} cy="130" r="115" stroke={i?warm:jade} fill={i?warm:jade} fillOpacity=".07" strokeWidth="3"/>
          <text x={x} y="57" fill={i?warm:jade} fontWeight="700">{i?"B":"A"}</text>
        </g>)}
        {[[130,130],[240,130],[350,130],[431,223]].map(([x,y],i)=><g key={i}>
          {selected.includes(i)&&<rect x={x-32} y={y-21} width="64" height="42" rx="9" fill={jade}/>}
          <text x={x} y={y+8} className={selected.includes(i)?s.selected:undefined}>{counts[i]}</text>
        </g>)}
      </svg>
      <p>{selected.map(i=>regionNames[i]).join(" + ")} · {hit} out of {n}</p>
    </div>;
  }
  if(model==="peTree"){
    const {selected,counts,n}=tree(v);
    return <div className={s.lab}>
      {pick(routes,4)}
      <p>R means red. B means blue. Read from left to right.</p>
      <svg viewBox="0 0 510 354" role="img" aria-label={"First red "+value(a,a+b)+", second red "+value(c,c+d)+". "+paths.map((p,i)=>p+" "+value(counts[i],n)).join(", ")+". Selected "+routes[e-1]}>
        {["Bag 1","Bag 2","Path"].map((t,i)=><text key={t} x={[85,250,423][i]} y="23" fontWeight="700">{t}</text>)}
        {[a,b].map((u,i)=>{
          const y=101+i*156,ink=selected.some(j=>Math.floor(j/2)===i)?jade:edge;
          return <g key={i}>
            <path d={"M12 179 L164 "+y} stroke={ink} strokeWidth="4"/>
            <text className={s.branch} x="85" y={i?228:146}>{i?"B ":"R "}{value(u,a+b)}</text>
            {[c,d].map((w,k)=>{
              const j=i*2+k,h=y+(k?39:-39),on=selected.includes(j);
              return <g key={k}>
                <path d={"M164 "+y+" L334 "+h} stroke={on?jade:edge} strokeWidth="4"/>
                <text className={s.branch} x="250" y={h+(k?-7:21)}>{k?"B ":"R "}{value(w,c+d)}</text>
                {on&&<rect x="344" y={h-24} width="161" height="48" rx="10" fill={jade}/>}
                <text x="424" y={h+8} className={on?s.selected:undefined}>{paths[j]} {value(counts[j],n)}</text>
              </g>;
            })}
          </g>;
        })}
      </svg>
      <p>{selected.map(i=>paths[i]).join(" + ")} · {selected.map(i=>value(counts[i],n)).join(" + ")}</p>
    </div>;
  }
  if(model==="peTest"){
    const {n,product}=overlap([...v,1]);
    return <div className={s.lab}>
      <table>
        <caption>One equally likely choice from {n} people</caption>
        <thead><tr>{["Group","B","Not B","Total"].map(x=><th key={x} scope="col">{x}</th>)}</tr></thead>
        <tbody>{[["A",b,a,a+b],["Not A",c,d,c+d],["Total",b+c,a+d,n]].map(row=><tr key={row[0]}>
          <th scope="row">{row[0]}</th>{row.slice(1).map((x,i)=><td key={i}>{x}</td>)}
        </tr>)}</tbody>
      </table>
      <svg viewBox="0 0 480 122" role="img" aria-label={"Both "+value(b,n)+", product "+value(product,n*n)}>
        {[b*n,product].map((m,i)=><g key={i} transform={"translate(0 "+(i*58)+")"}>
          <text x="55" y="38">{i?"Product":"Both"}</text>
          <rect x="116" y="14" width="215" height="31" stroke={edge} fill="none"/>
          <rect x="116" y="14" width={215*m/(n*n)} height="31" fill={i?jade:warm}/>
          <text x="404" y="38">{value(m,n*n)}</text>
        </g>)}
      </svg>
      <p>Product = {value(a+b,n)} × {value(b+c,n)}. Compare the two bars on a scale from 0 to 1.</p>
    </div>;
  }
  const {rows}=repeat(v);
  return <div className={s.lab}>
    {pick(runs,3)}
    <p>One spin wins with probability {value(a,a+b)}. Each spin is independent.</p>
    <svg viewBox="0 0 470 255" role="img" aria-label={runs[d-1]+". "+rows.map((p,i)=>(i+1)+" spins "+(p*100).toFixed(2)+"%").join(", ")}>
      {[1,0.5,0].map(p=><g key={p}>
        <text x="32" y={195-155*p}>{p}</text><path d={"M60 "+(187-155*p)+" h398"} stroke={edge}/>
      </g>)}
      {rows.map((p,i)=>{
        const x=60+(i+.5)*398/c;
        return <g key={i}>
          <rect x={x-26} y={187-p*155} width="52" height={p*155} fill={i===c-1?warm:jade}/>
          <text x={x} y="217">{i+1}</text>
        </g>;
      })}
      <text x="258" y="248">Number of spins</text>
    </svg>
    <p>{runs[d-1]} · {c} spins · about {(100*rows[c-1]).toFixed(2)}%</p>
  </div>;
}
