import type {ActivityProps} from "@/lib/public-activities";
import {clubs,frequencyRows,records,splitData,stemData,type FrequencyModel} from "@/lib/public-frequency-tools";
import s from "./frequency-lab.module.css";

type Props=ActivityProps<FrequencyModel>;

function Leaves({model,values:[a,d,show],change}:Props){
  const pair=model==="frqSplit",list=pair?splitData:stemData(a),split=!!(pair&&a);
  const group=(n:number)=>Math.floor(n/(split?5:10));
  const top=group(list[0]),bottom=group(list.at(-1)!);
  const active=(i:number)=>show===1&&Math.abs(i-(list.length-1)/2)<=.5;
  const data=list.map((n,i)=>({n,i}));
  return <>
    <table>
      <caption>Key · {pair?(d?"4 | 7 means 4.7":"4 | 7 means 47"):(d?"2 | 6 means 2.6":"2 | 6 means 26")}</caption>
      <thead><tr><th scope="col">Stem</th>{split&&<th scope="col">Band</th>}<th scope="col">Leaves</th></tr></thead>
      <tbody>{Array.from({length:bottom-top+1},(_,j)=>{
        const row=j+top,items=data.filter(v=>group(v.n)===row);
        return <tr key={row}>
          <th scope="row">{split?Math.floor(row/2):row}</th>
          {split&&<td>{row%2?"5–9":"0–4"}</td>}
          <td className={s.leaves}>{items.map(({n,i})=><span key={i}>{active(i)?<strong>{n%10}</strong>:n%10}{" "}</span>)}</td>
        </tr>;
      })}</tbody>
    </table>
    <svg role="img" viewBox="0 0 520 135" aria-label={"Dot plot of "+list.map(n=>d?n/10:n).join(", ")}>
      <path className={s.axis} d="M38 87H482"/>
      {[0,1,2,3].map(i=><text key={i} x={38+148*i} y="120">{(pair?3:1)+i}{!d&&"0"}</text>)}
      {list.map((v,i)=><circle key={i} cx={38+(v-(pair?30:10))*14.8} cy={76-18*(i-list.indexOf(v))} r="6.5" className={active(i)?s.hot:s.dot}/>)}
    </svg>
    <button type="button" onClick={()=>change(2,1-show)}>{show?"Hide middle":"Mark middle"}</button>
    <button type="button" onClick={()=>change(1,1-d)}>{d?"Whole units":"Use tenths"}</button>
    {pair?<button type="button" onClick={()=>change(0,1-a)}>{split?"Join rows":"Split rows"}</button>:
      <button type="button" onClick={()=>change(0,a===14?33:14)}>{a===14?"Try 33":"Try 14"}</button>}
  </>;
}

function Table({model,values:v,change}:Props){
  const feed=model==="frqFeed",teams=model==="frqTeams",rank=model==="frqRanks",trial=model==="frqTrial";
  const {rows,n,left,right,sum}=frequencyRows(model,v);
  const show=trial||!!v.at(-1),selected=v[0]-1;
  const pitch=440/Math.max(n,1);
  const tall=136/Math.max(1,...rows.map(r=>r.f));
  return <>
    {feed&&<p>Readings · {records.map((x,i)=><span key={i}>{i<v[0]?<strong>{x}</strong>:x}{" "}</span>)}</p>}
    <table>
      <caption>{teams?["Club A","Club B","Both clubs"][selected]:trial?"Count at 4 is a trial":rank?"Positions in order":"Value x and frequency f"}</caption>
      <thead><tr><th scope="col">x</th>
        {teams?["A","B","Both"].map((h,i)=><th key={h} className={i===selected?s.chosen:undefined} scope="col">{h}</th>):<th scope="col">f</th>}
        {rank?<><th scope="col">Positions</th><th scope="col">So far</th></>:show&&<th scope="col">x × f</th>}
      </tr></thead>
      <tbody>{rows.map(({x,f,first,end,fx,hit},i)=><tr key={x} className={rank&&show&&hit?s.chosen:undefined}>
        <th scope="row">{x}</th>
        {teams?[clubs[0][i],clubs[1][i],clubs[0][i]+clubs[1][i]].map((c,j)=><td key={j} className={j===selected?s.chosen:undefined}>{c}</td>):<td>{f}</td>}
        {rank?<><td>{f?first===end?end:first+"–"+end:"—"}</td><td>{end}</td></>:show&&<td>{fx}</td>}
      </tr>)}</tbody>
    </table>
    {rank?<svg viewBox="0 0 520 156" role="img" aria-label={n?"Observations in five rows. Frequencies "+rows.map(r=>r.f).join(", "):"No observations"}>
      {rows.map(({x,f,first},j)=><g key={x} transform={"translate(0 "+(20+29*j)+")"}>
        <text x="22" y="7">{x}</text>
        {Array.from({length:f},(_,k)=>{
          const pos=first+k,on=show&&(pos===left||pos===right);
          const cx=53+(pos-.5)*pitch;
          return <g key={k}><circle cx={cx} r={Math.min(10,pitch*.39)} className={on?s.hot:s.dot}/>
            {on&&<path className={s.axis} d={"M"+cx+" -13v26"}/>}</g>;
        })}
      </g>)}
    </svg>:<svg viewBox="0 0 520 221" role="img" aria-label={"Frequencies "+rows.map(r=>r.x+" has "+r.f).join(", ")}>
      {rows.map(({x,f},i)=><g key={x} transform={"translate("+(64+i*98)+" 173)"}>
        <rect x="-32" y={-tall*f} height={tall*f} width="64" className={s.bar}/>
        <text y={-tall*f-10}>{f}</text><text y="34">{x}</text>
      </g>)}
      <path className={s.axis} d="M16 173H504"/>
    </svg>}
    {rank&&show&&<p>{!n?"No observations":left===right?"Middle position "+left:"Middle positions "+left+" and "+right}</p>}
    {trial?<p>Actual total {sum} · required total {n*v[5]}</p>:
      <button type="button" onClick={()=>change(v.length-1,+!show)}>{(show?"Hide ":"Show ")+(rank?"middle":"products")}</button>}
    {feed&&<>
      <button type="button" onClick={()=>change(0,Math.min(16,v[0]+1))}>Read one</button>
      <button type="button" onClick={()=>change(0,16)}>Read all</button>
    </>}
    {teams&&["A","B","Both"].map((t,i)=><button key={t} type="button" aria-pressed={i===selected} onClick={()=>change(0,i+1)}>{t}</button>)}
    {(rank||model==="frqRows")&&<button type="button" onClick={()=>change(0,v[0]===12?0:v[0]+1)}>{v[0]===12?"Remove zeros":"Add a zero"}</button>}
    {trial&&<button type="button" onClick={()=>change(4,(v[4]+1)%13)}>Try next count</button>}
  </>;
}

export default function FrequencyLab(props:Props){
  return <div className={s.lab}>
    {props.model==="frqStems"||props.model==="frqSplit"?<Leaves {...props}/>:<Table {...props}/>}
  </div>;
}
