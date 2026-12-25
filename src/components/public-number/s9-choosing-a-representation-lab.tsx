import type {ActivityProps} from "@/lib/public-activities";
import {attendance9,club9,pollCompare9,type ChooseDisplay9Model} from "@/lib/public-s9-choosing-a-representation-tools";
import s from "./curve-plane.module.css";

export default function ChooseDisplay9Lab({model,values:v,change}:ActivityProps<ChooseDisplay9Model>){
  const [a,b,c]=v;
  if(model==="s9ClubSets"){
    const r=club9(a,b),[art,both,science,none]=r.cells;
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 420 248" aria-label={"Class "+(a===1?"A":"B")+". Art only "+art+", science only "+science+", both "+both+", neither "+none}>
        <rect x="8" y="7" width="404" height="229" stroke="currentColor" fill="none"/>
        <circle cx="154" cy="118" r="91" fill="var(--jade)" fillOpacity=".17" stroke="var(--jade)" strokeWidth="3"/>
        <circle cx="266" cy="118" r="91" fill="var(--copper)" fillOpacity=".14" stroke="var(--copper)" strokeWidth="3"/>
        <g textAnchor="middle">
          <text x="130" y="81">Art</text><text x="285" y="81">Science</text>
          <text x="118" y="128">{art}</text><text x="210" y="128">{both}</text><text x="303" y="128">{science}</text>
          <text x="210" y="225">Neither · {none}</text>
        </g>
      </svg>
      <button type="button" onClick={()=>change(0,3-a)}>Switch class</button>
      <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Show table</button>
      <p>Class {a===1?"A":"B"} · {r.total} pupils</p>
      {!!c&&<table><caption>Membership counts</caption><thead><tr><th scope="col">Choice</th><th scope="col">Art</th><th scope="col">No art</th></tr></thead>
        <tbody><tr><th scope="row">Science</th><td>{both}</td><td>{science}</td></tr>
        <tr><th scope="row">No science</th><td>{art}</td><td>{none}</td></tr></tbody></table>}
    </div>;
  }
  if(model==="s9PollCompare"){
    const pair=pollCompare9(v),max=b?100:40;
    return <div className={s.lab}>
      <p>Art club · {["number of pupils","percentage of class","fraction of class"][b]}</p>
      <svg role="img" viewBox="0 0 410 230" aria-label={pair.map((p,i)=>"Class "+"AB"[i]+", "+p.art+" of "+p.total+" choose art").join(". ")}>
        {b!==2&&[0,.5,1].map(f=><g key={f}>
          <path d={"M52 "+(172-f*144)+"H384"} className={f?s.grid:s.axis}/>
          <text x="43" y={177-f*144} textAnchor="end">{max*f}</text>
        </g>)}
        {pair.map((p,i)=>{
          const h=p.value/max*144,x=b===2?107+196*i:136+165*i;
          return <g key={i}>
            {b===2?<><circle cx={x} cy="96" r="77" stroke="currentColor" fill="none"/>
              <circle cx={x} cy="96" r="38" fill="none" stroke="var(--jade)" strokeWidth="76" pathLength="360" strokeDasharray={p.angle+" 360"} transform={"rotate(-90 "+x+" 96)"}/></>:
              <rect x={x-36} y={172-h} width="72" height={h} fill="var(--jade)"/>}
            <text x={x} y="207" textAnchor="middle">{"AB"[i]} · {p.art} of {p.total}</text>
          </g>;
        })}
      </svg>
      {["Counts","Percentages","Pie charts"].map((name,i)=><button type="button" key={name} onClick={()=>change(1,i)} aria-pressed={b===i}>{name}</button>)}
      <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Show angles</button>
      {!!c&&<p>{pair.map((p,i)=>"AB"[i]+" · "+Math.round(p.angle)+"°").join(" / ")}</p>}
    </div>;
  }
  const row=[...attendance9.slice(0,4),c],days=["Mon","Tue","Wed","Thu","Fri"];
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 420 265" aria-label={"Visits Monday to Friday "+row.join(", ")+". Selected "+days[a-1]}>
      {!b?row.map((n,i)=><g key={i} transform={"translate(0 "+(25+49*i)+")"}>
        <text x="14" y="6">{days[i]}</text>
        {Array.from({length:n},(_,k)=><path key={k} d={"M"+(86+66*Math.floor(k/5)+12*(k%5))+" -14"+(k%5===4?"l-53 28":"v28")} stroke={a===i+1?"var(--copper)":"currentColor"} strokeWidth="3"/>)}
        <text x="386" y="6" textAnchor="end">{n}</text>
      </g>):<>
        {[0,5,10,15,20].map(n=><g key={n}>
          <path className={s.grid} d={"M45 "+(220-9*n)+"H385"}/><text x="36" y={226-9*n} textAnchor="end">{n}</text>
        </g>)}
        <text x="46" y="23">Visits</text>
        <polyline points={row.map((n,i)=>(55+80*i)+","+(220-9*n)).join(" ")} className={s.line}/>
        {row.map((n,i)=><g key={i}><circle cx={55+80*i} cy={220-9*n} r="7" className={i+1===a?s.point:s.dot}/>
          <text x={55+80*i} y="249" textAnchor="middle">{days[i]}</text></g>)}
      </>}
    </svg>
    <button type="button" onClick={()=>change(0,a%5+1)}>Next day</button>
    <button type="button" aria-pressed={!!b} onClick={()=>change(1,1-b)}>Time graph</button>
    <p>{days[a-1]} · {row[a-1]} visits</p>
  </div>;
}
