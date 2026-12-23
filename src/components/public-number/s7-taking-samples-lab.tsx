import type {ActivityProps} from "@/lib/public-activities";
import {dieCounts,drawSample,monthCounts,monthNames,months,pages,pageWords,sampledYes,sampleTime,type TakingSamplesModel} from "@/lib/public-s7-taking-samples-tools";
import s from "./curve-plane.module.css";

export default function TakingSamplesLab({model,values:v,change}:ActivityProps<TakingSamplesModel>){
  const [a,b,c,d]=v;
  if(model==="s7Poll"){
    const {chosen,yes,classes}=drawSample(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 408 192" role="img" aria-label={"Selected "+a+" across "+classes+" classes. "+yes+" yes."+(d?" Population 24 yes out of 48.":"")}>
        {["A","B","C","D"].map((name,i)=><text key={name} x="10" y={39+42*i}>{name}</text>)}
        {sampledYes.map((vote,i)=>{
          const picked=chosen.includes(i);
          return <g key={i} transform={"translate("+(46+(i%12)*31)+" "+(33+42*Math.floor(i/12))+")"}>
            <circle r="10" className={picked?s.line:s.grid}/>
            {picked&&<path d="M-8 15h16" className={s.span}/>}
            {(picked||!!d)&&vote&&<circle r="5" fill="currentColor"/>}
          </g>;
        })}
      </svg>
      <p>Underlined · selected. Dot · yes. {d?"All votes visible.":"Only selected votes visible."}</p>
      <button type="button" onClick={()=>change(1,1-b)}>{b?"Use list order":"Shuffle names"}</button>
      <button type="button" disabled={!b} onClick={()=>change(2,c%30+1)}>Next draw</button>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide other votes":"Reveal all votes"}</button>
    </div>;
  }
  if(model==="s7Month"){
    const f=monthCounts(a);
    return <div className={s.lab}>
      <p>{months.slice(0,a).map(m=>monthNames[m-1]).join(", ")}</p>
      <svg viewBox="0 0 368 291" role="img" aria-label={b?monthNames.map((x,i)=>x+" "+f[i]).join(", "):"Month tally template with twelve rows"}>
        {f.map((n,i)=><g key={i} transform={"translate(7 "+(15+23.5*i)+")"}>
          <text y="6">{monthNames[i]}</text>
          {!!b&&<><rect x="50" y="-7" height="14" width={n*50} fill="var(--jade)"/><text x={58+n*50} y="6">{n}</text></>}
        </g>)}
      </svg>
      <button type="button" disabled={a===months.length} onClick={()=>change(0,a+1)}>Read next</button>
      <button type="button" onClick={()=>change(1,1-b)}>{b?"Hide counts":"Show counts"}</button>
    </div>;
  }
  if(model==="s7Pages"){
    const {rows,data,mean}=pages(v),w=350/data.length;
    return <div className={s.lab}>
      <svg viewBox="0 0 384 214" role="img" aria-label={"Words in each line "+data.join(", ")+(c?". Mean "+mean:"")}>
        {data.map((n,i)=><rect key={i} x={16+(i+.1)*w} y={173-10*n} width={w*.8} height={10*n} fill={Math.floor(i/5)%2?"var(--copper)":"var(--jade)"}/>)}
        {!!c&&<path d={"M8 "+(173-10*mean)+"h368"} className={s.guide}/>}
        {rows.map((j,i)=><text key={j} x={16+(i+.5)*5*w} y="200" textAnchor="middle">Page {j+1}</text>)}
      </svg>
      <table><caption>Words per line</caption>
        <thead><tr><th scope="col">Page</th>{[1,2,3,4,5].map(i=><th key={i} scope="col">{i}</th>)}</tr></thead>
        <tbody>{rows.map(j=><tr key={j}><th scope="row">{j+1}</th>{pageWords[j].map((x,i)=><td key={i}>{x}</td>)}</tr>)}</tbody>
      </table>
      <button type="button" onClick={()=>change(0,a%4+1)}>Turn page</button>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide mean":"Mark mean"}</button>
    </div>;
  }
  if(model==="s7Face"){
    const f=dieCounts[a-1],total=f.reduce((s,x)=>s+x),k=150/Math.max(...f);
    return <div className={s.lab}>
      <p>{total} throws · frequency by face</p>
      <svg viewBox="0 0 374 230" role="img" aria-label={"Frequencies for faces 1 to 6 are "+f.join(", ")+(b?". Equal share "+total/6:"")}>
        {f.map((n,i)=><g key={i} transform={"translate("+(37+60*i)+" 0)"}>
          <rect x="-19" y={188-n*k} width="38" height={n*k} fill="var(--jade)"/>
          <text y={179-n*k} textAnchor="middle">{n}</text>
          <text y="216" textAnchor="middle">{i+1}</text>
        </g>)}
        {!!b&&<path d={"M5 "+(188-total*k/6)+"h364"} className={s.guide}/>}
      </svg>
      <button type="button" onClick={()=>change(1,1-b)}>{b?"Hide equal share":"Show equal share"}</button>
      <button type="button" onClick={()=>change(0,a%dieCounts.length+1)}>Next experiment</button>
    </div>;
  }
  const {usable,count,spare}=sampleTime(v),k=330/(60*a);
  return <div className={s.lab}>
    <svg viewBox="0 0 370 175" role="img" aria-label={b+" minutes of setup and "+usable+" seconds for replies of "+c+" seconds each"}>
      <text x="185" y="29" textAnchor="middle">Session · {a} min</text>
      <rect x="20" y="54" width="330" height="49" className={s.axis}/>
      <rect x="20" y="54" width={60*b*k} height="49" fill="var(--copper)"/>
      <rect x={20+60*b*k} y="54" width={count*c*k} height="49" fill="var(--jade)"/>
      {count<50&&Array.from({length:count},(_,i)=><path key={i} d={"M"+(20+(60*b+c*i)*k)+" 54v49"} stroke="var(--page)"/>)}
      <text x="185" y="135" textAnchor="middle">Setup {b} min · interviews {usable} s available</text>
      <text x="185" y="161" textAnchor="middle">Spare {spare} s</text>
    </svg>
    <button type="button" disabled={c===20} onClick={()=>change(2,c-5)}>Save 5 s per reply</button>
  </div>;
}
