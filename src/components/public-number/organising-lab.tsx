import type {ActivityProps} from "@/lib/public-activities";
import {capacity,classes,cols,fares,frequency,labels,leaves,list,rowNames,sessions,slips,sorted,stems,tally,visitors,type OrganisingModel} from "@/lib/public-organising-tools";
import s from "./organising-lab.module.css";

type Props=ActivityProps<OrganisingModel>;
const jade="var(--jade)",warm="var(--copper)";
function Step({n,max,set}:{n:number;max:number;set:(v:number)=>void}){
  return <div className={s.buttons}>
    <button disabled={n===1} onClick={()=>set(n-1)}>Back one</button>
    <button disabled={n===max} onClick={()=>set(n+1)}>Next record</button>
    <button disabled={n===max} onClick={()=>set(max)}>Take all</button>
  </div>;
}
function Slips({values:[n],change}:Props){
  const counts=tally(n);
  return <>
    <svg viewBox="0 0 520 292" role="img" aria-label={"Taken "+n+" of 20 responses. "+slips.split("").join(", ")+". Frequencies "+counts.join(", ")}>
      {[...slips].map((v,i)=><g key={i} transform={"translate("+[35+i%10*50,i<10?35:88]+")"}>
        <rect x="-20" y="-21" width="40" height="42" rx="5" fill={jade} fillOpacity={i<n?.2:0} stroke={i===n-1?warm:jade} strokeWidth={i===n-1?3:1.3}/>
        <text y="8">{v}</text>
      </g>)}
      {counts.map((v,i)=><g key={i} transform={"translate(0 "+(158+51*i)+")"}>
        <text x="95" y="8">{"ABC"[i]}</text>
        {Array.from({length:v},(_,k)=><path key={k} transform={"translate("+(185+Math.floor(k/5)*96)+" 0)"}
          d={k%5===4?"M-8 12 L63 -13":"M"+(k%5*18)+" 15 v-30"} stroke={k%5===4?warm:jade} strokeWidth="4"/>)}
        <text x="420" y="8">{v}</text>
      </g>)}
    </svg>
    <p>Processed {n} of 20 · latest response {slips[n-1]}</p>
    <Step n={n} max={20} set={v=>change(0,v)}/>
  </>;
}
function List({values:[n,order],change}:Props){
  const raw=list.slice(0,n),data=order?sorted(raw):raw,f=frequency(n);
  return <>
    <p>Values · {data.join(", ")}</p>
    <svg viewBox="0 0 520 243" role="img" aria-label={"Frequency of 0 to 4 in order. "+f.join(", ")}>
      <path d="M45 184 H475" stroke="currentColor" strokeWidth="2"/>
      {f.map((count,i)=><g key={i} transform={"translate("+(90+i*85)+" 0)"}>
        {Array.from({length:count},(_,j)=><circle key={j} cy={169-j*25} r="10" fill={jade}/>)}
        <text y="217">{i}</text>
      </g>)}
    </svg>
    <table aria-label="Value, frequency and product"><tbody>
      {["Value","Frequency","Product"].map((title,i)=><tr key={title}><th scope="row">{title}</th>{f.map((v,k)=><td key={k}>{i===0?k:i===1?v:v*k}</td>)}</tr>)}
    </tbody></table>
    <Step n={n} max={16} set={v=>change(0,v)}/>
    <button onClick={()=>change(1,1-order)}>{order?"Raw order":"Sort list"}</button>
  </>;
}
function Classes({model,values:[w,b],change}:Props){
  const rows=classes(w,b),estimate=model==="orgMean";
  return <>
    <svg viewBox="0 0 520 285" role="img" aria-label={rows.map(r=>r.label+" contains "+r.members.join(", ")).join(". ")}>
      <text x="260" y="28">Readings in minutes</text>
      {rows.map(({lo,hi,members},i)=><g key={lo}>
        <rect x={35+15*lo} y="48" width={15*w} height="177" fill={i%2?warm:jade} fillOpacity=".1"/>
        <path d={"M"+(35+15*lo)+" 48 V225"} stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5"/>
        {members.map((v,j)=><g key={j}>
          <circle cx={35+v*15} cy={207-members.slice(0,j).filter(x=>x===v).length*31} r="6" fill={i%2?warm:jade}/>
          {v%w===0&&<path d={"M"+(35+v*15)+" "+(190-members.slice(0,j).filter(x=>x===v).length*31)+" h"+(b?-17:17)+" l"+(b?6:-6)+" -5 m0 10 l"+(b?-6:6)+" -5"}
            fill="none" stroke="currentColor" strokeWidth="2"/>}
        </g>)}
        <text x={35+(lo+hi)*7.5} y="96">{members.length}</text>
      </g>)}
      <path d="M485 48 V225 H35" stroke="currentColor" strokeWidth="2" fill="none"/>
      {Array.from({length:30/w+1},(_,i)=><text key={i} x={35+15*w*i} y="261">{w*i}</text>)}
    </svg>
    <p>Arrows show which class receives a boundary value.</p>
    <table aria-label="Grouped times"><thead><tr><th>Minutes</th><th>Count</th>{estimate?<><th>Mid</th><th>Product</th></>:<th>Values</th>}</tr></thead>
      <tbody>{rows.map(row=><tr key={row.lo}><th scope="row">{row.label}</th><td>{row.n}</td>{estimate?<><td>{row.mid}</td>
        <td>{row.mid*row.n}</td></>:<td>{row.members.join(", ")}</td>}</tr>)}</tbody></table>
    <div className={s.buttons}>{[5,10,15].map(k=><button key={k} aria-pressed={w===k} onClick={()=>change(0,k)}>Width {k}</button>)}</div>
    <button onClick={()=>change(1,1-b)}>{b?"Include lower end":"Include upper end"}</button>
  </>;
}
function Stem({model,values:[k,n,ordered],change}:Props){
  const pair=model==="orgPair",showA=!pair||k!==3,showB=pair&&k!==2;
  const source=stems[k===4?0:k-1],decimal=!pair&&k===4;
  const raw=pair?stems[0]:source.slice(0,n);
  const a=leaves(raw,pair||ordered===1),b=leaves(stems[1]);
  const left=pair&&showA&&showB;
  const summary=pair?"Compare the ordered leaves":"Place one leaf per observation";
  const rows=a.slice(0,pair?3:4);
  return <>
    <svg viewBox="0 0 520 128" role="img" aria-label={summary+". Key 2 then 7 means "+(decimal?"2.7":"27")+"."}>
      <text x="260" y="27">{summary}</text>
      <rect x="232" y="48" width="56" height="62" rx="5" fill={jade} fillOpacity=".15"/>
      <text x="260" y="88" fontWeight="700">2</text>
      {left&&<><text x="200" y="88">4</text><text x="104" y="88">24</text><path d="M178 80 H136 l9 -6 m-9 6 9 6" fill="none" stroke={warm} strokeWidth="3"/></>}
      <text x="320" y="88">7</text><text x="416" y="88">{decimal?"2.7":"27"}</text><path d="M342 80 H384 l-9 -6 m9 6 -9 6" fill="none" stroke={warm} strokeWidth="3"/>
    </svg>
    {!pair&&<p>Values · {raw.map(v=>decimal?(v/10).toFixed(1):v).join(", ")}</p>}
    <table className={s.leaves} aria-label={pair?"Back-to-back data":"Stem and leaf diagram"}><thead><tr>
      {left&&<th>Sample A</th>}<th>Stem</th><th>{showB?"Sample B":pair?"Sample A":"Leaves"}</th>
    </tr></thead><tbody>
      {rows.map((row,i)=><tr key={i}>{left&&<td>{[...row].reverse().join(" ")}</td>}
        <th scope="row">{i+1}</th><td>{(showB?b[i]:row).join(" ")}</td></tr>)}
    </tbody></table>
    <p>{left?"Key · 4 | 2 | 7 means 24 in A and 27 in B. Read each side outwards from the stem.":decimal?"Key · 2 | 7 means 2.7 seconds.":"Key · 2 | 7 means 27."}</p>
    {pair?<div className={s.buttons}>{["Both","A only","B only"].map((name,i)=><button key={i} aria-pressed={k===i+1} onClick={()=>change(0,i+1)}>{name}</button>)}</div>:
      <><Step n={raw.length} max={source.length} set={v=>change(1,v)}/>
        <button onClick={()=>change(2,1-ordered)}>{ordered?"Original order":"Order the leaves"}</button></>}
  </>;
}
function Rows({values:[n,show],change}:Props){
  const rows=sessions(n),[session,venue]=visitors[n-1],names=["AM","PM","Total"],head=[...labels,"Total"];
  return <>
    <svg role="img" viewBox="0 0 520 150" aria-label={"Most recent booking "+names[session]+" "+labels[venue]+". "+n+" entries."}>
      <text x="260" y="28">Booking {n} of 20 · {names[session]} {labels[venue]}</text>
      {visitors.map(([i,j],k)=><g key={k} transform={"translate("+[35+(k%10)*50,67+Math.floor(k/10)*50]+")"}>
        <rect x="-22" y="-22" width="44" height="44" fill={k<n?jade:"none"} fillOpacity=".13" stroke={k===n-1?warm:jade} strokeWidth={k===n-1?3:1.2}/>
        <text y="7" fontSize="19">{k<n?(i?"P":"A")+(j+1):"·"}</text>
      </g>)}
    </svg>
    <p>A = morning · P = afternoon<br/>1 Studio · 2 Garden · 3 Gallery</p>
    <table className={s.booking} aria-label="Session and venue"><thead><tr><th>Time</th>{head.slice(0,3+show).map(h=><th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.slice(0,2+show).map((row,i)=><tr key={i}><th scope="row">{names[i]}</th>
        {row.slice(0,3+show).map((v,j)=><td key={j} aria-current={i===session&&j===venue}>{v}</td>)}</tr>)}</tbody></table>
    <Step n={n} max={20} set={v=>change(0,v)}/>
    <button onClick={()=>change(1,1-show)}>{show?"Hide totals":"Show totals"}</button>
  </>;
}
function Lookup({values:[kind,row,col],change}:Props){
  const seats=kind===1,grid=seats?capacity:fares,names=rowNames[kind-1],headers=cols[kind-1];
  return <>
    <div className={s.buttons}><button aria-pressed={seats} onClick={()=>change(0,1)}>Seats</button>
      <button aria-pressed={!seats} onClick={()=>change(0,2)}>Fares</button></div>
    <svg viewBox="0 0 520 126" role="img" aria-label={"Find "+names[row-1]+" and "+headers[col-1]+". Read in "+(seats?"seats":"cents")}>
      <text x="260" y="26">{seats?"Seats available by room":"Single fares in cents"}</text>
      <text x="139" y="87">Row · {names[row-1]}</text><text x="379" y="87">Column · {headers[col-1]}</text>
      <path d="M258 59 V97 M239 78 H277" stroke={warm} strokeWidth="3"/>
    </svg>
    <table aria-label={seats?"Seats available":"Fares in cents"}><thead><tr><th>{seats?"Day":"Ticket"}</th>{headers.map((h,j)=>
      <th key={h}><button className={s.cell} onClick={()=>change(2,j+1)} aria-pressed={col===j+1}>{h}</button></th>)}</tr></thead>
      <tbody>{grid.map((cells,i)=><tr key={i}><th scope="row"><button className={s.cell} onClick={()=>change(1,i+1)} aria-pressed={row===i+1}>{names[i]}</button></th>
        {cells.map((v,j)=><td key={j} aria-current={i===row-1&&j===col-1}>{v}</td>)}</tr>)}</tbody></table>
    <p>Choose a row and column by tapping the headings.</p>
  </>;
}
export default function OrganisingLab(props:Props){
  const {model}=props;
  return <div className={s.lab}>{model==="orgTally"?<Slips {...props}/>:model==="orgList"?<List {...props}/>:
    model==="orgClass"||model==="orgMean"?<Classes {...props}/>:model==="orgStem"||model==="orgPair"?<Stem {...props}/>:
    model==="orgRows"?<Rows {...props}/>:<Lookup {...props}/>}</div>;
}
