import type {ActivityProps} from "@/lib/public-activities";
import {plottedSets,samplePairs,waitingTimes,type RepresentDataModel} from "@/lib/public-s7-representing-data-tools";
import s from "./curve-plane.module.css";

export default function RepresentDataLab({model,values:v,change}:ActivityProps<RepresentDataModel>){
  const [set,x,y,show,guide]=v;
  if(model==="s7WaitGroups"){
    const r=waitingTimes(v),width=300/r.counts.length;
    return <div className={s.lab}>
      <p>Minutes · {r.raw.join(", ")}</p>
      <svg viewBox="0 0 360 248" role="img" aria-label={"Waiting times in "+r.size+" minute intervals from zero. Frequencies "+r.counts.join(", ")}>
        {Array.from({length:7},(_,i)=><g key={i}>
          <text x="26" y={196-i*28} textAnchor="end">{i}</text>
          <path d={"M36 "+(190-i*28)+"h300"} className={i?s.grid:s.axis}/>
        </g>)}
        {r.counts.map((n,i)=><rect key={i} x={36+i*width} y={190-n*28} width={width} height={28*n}
          fill="var(--jade)" fillOpacity=".5" stroke="currentColor"/>)}
        {Array.from({length:6},(_,i)=><text key={i} x={36+i*60} y="212" textAnchor="middle">{5*i}</text>)}
        <text x="180" y="238" textAnchor="middle">Minutes</text>
      </svg>
      <button type="button" onClick={()=>change(0,1-set)}>{set?"Halve interval":"Double interval"}</button>
      <button type="button" onClick={()=>change(2,1-y)}>{y?"Hide boundaries":"Mark boundaries"}</button>
      {y===1&&<p>At lower boundaries · {r.raw.filter(n=>n%r.size===0).join(", ")||"none"}</p>}
      <table><caption>Include the start, exclude the end</caption><thead><tr><th>From</th><th>To</th><th>Count</th></tr></thead>
        <tbody>{r.counts.map((n,i)=><tr key={i}><td>{i*r.size}</td><td>{(i+1)*r.size}</td><td>{n}</td></tr>)}</tbody>
      </table>
    </div>;
  }
  const data=plottedSets[set-1],pairs=samplePairs(set);
  const X=(n:number)=>36+n*37,Y=(n:number)=>231-n*10;
  return <div className={s.lab}>
    <p>{data.y} · {data.values.join(", ")} in order of {data.x.toLowerCase()}</p>
    <svg viewBox="0 0 360 286" role="img" aria-label={data.x+" from 1 to 8 against "+data.y+". Trial at "+x+", "+y+". "+(show?"All points shown.":"Point "+x+" hidden.")}>
      {[0,5,10,15,20].map(n=><g key={n}><text x="30" y={Y(n)+6} textAnchor="end">{n}</text><path d={"M36 "+Y(n)+"h300"} className={s.grid}/></g>)}
      <path d="M36 25V231H340" className={s.axis}/>
      {pairs.map(([i])=><text key={i} x={X(i)} y="254" textAnchor="middle">{i}</text>)}
      {guide===1&&set===1&&pairs.slice(1).map(([i,j],k)=>show||x!==i&&x!==i-1?<line key={i} x1={X(i-1)} y1={Y(pairs[k][1])} x2={X(i)} y2={Y(j)} className={s.line}/>:null)}
      {guide===1&&(set===2||set===3)&&<line x1={X(1)} y1={Y(set===2?4:16)} x2={X(8)} y2={Y(set===2?18:5.5)} className={s.guide}/>}
      {pairs.map(([i,j])=>show||i!==x?<circle key={i} cx={X(i)} cy={Y(j)} r="6" className={s.partner}/>:null)}
      <path d={"M"+X(x)+" "+(Y(y)-10)+"l10 10 -10 10 -10 -10Z"} className={s.span}/>
      <text x="180" y="279" textAnchor="middle">{data.x}</text>
    </svg>
    <button type="button" onClick={()=>change(3,1-show)}>{show?"Hide point":"Show point"}</button>
    {set===4?<p>No clear trend to guide an estimate.</p>:<button type="button" onClick={()=>change(4,1-guide)}>{guide?"Hide guide":set===1?"Join in time order":"Show trend guide"}</button>}
    {guide===1&&(set===2||set===3)&&<p>Guide at {x} · {set===2?2*x+2:17.5-1.5*x}</p>}
  </div>;
}
