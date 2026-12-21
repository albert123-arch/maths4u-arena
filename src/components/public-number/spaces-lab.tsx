import type {ActivityProps} from "@/lib/public-activities";
import {diagram,diceSample,events,operations,type SpacesModel} from "@/lib/public-spaces-tools";
import s from "./spaces-lab.module.css";

export default function SpacesLab({model,values,change}:ActivityProps<SpacesModel>){
  const [a,b,c,d]=values;
  const pick=(i:number,n:number,name:string)=><button key={name} type="button" aria-pressed={values[i]===n} onClick={()=>change(i,n)}>{name}</button>;
  if(model==="psSample"){
    const {expected,observed,count}=diceSample(values);
    const max=Math.max(...observed,Math.ceil(b/6)),k=172/max;
    return <div className={s.lab}>
      <svg role="img" aria-label={"Sum "+a+". Observed "+count+" of "+b+". Counts by sum from 2 to 12 are "+observed.join(", ")} viewBox="0 0 520 296">
        <text x="260" y="24">Frequency · run {c}</text>
        <path d="M61 52V224H505" stroke="currentColor" fill="none" strokeWidth="2"/>
        <text x="29" y="60">{max}</text><text x="29" y="231">0</text>
        {expected.map((pairs,i)=>{
          const x=69+40*i,h=k*pairs*b/36,y=k*observed[i];
          return <g key={i}>
            {a===i+2&&<rect x={x-3} y={41} width={38} height={220} stroke="var(--copper)" strokeWidth="2" fill="none" rx={4}/>}
            <rect x={x} y={224-h} width={15} height={h} fill="var(--jade)"/>
            <rect x={x+17} y={224-y} width={15} height={y} fill="var(--copper)"/>
            <text x={x+16} y={249}>{i+2}</text>
          </g>;
        })}
        <text x="260" y="287">Sum</text>
      </svg>
      <p>Left bar · expected. Right bar · observed.</p>
      <p aria-live="polite">Sum {a} appeared {count} {count===1?"time":"times"} in {b} {b===1?"throw":"throws"}.</p>
      <div className={s.keys}>{pick(1,36,"36 throws")}{pick(1,360,"360 throws")}
        <button type="button" onClick={()=>change(2,c%30+1)}>New run</button>
      </div>
    </div>;
  }
  const {rows,cols,cells,hits,total}=diagram(model,values),event=model==="psEvent",faces=model==="psFaces";
  const title=event?events[c-1].replace("k",String(d)):operations[c-1]+" = "+d;
  return <div className={s.lab}>
    <div className={s.keys}>{(event?events:operations).map((name,i)=>pick(2,i+1,name))}</div>
    {faces&&<div className={s.keys}>
      <button type="button" onClick={()=>change(0,a%4+1)}>Next row die</button>
      <button type="button" onClick={()=>change(1,b%4+1)}>Next column die</button>
    </div>}
    <p>{event?"First result, second result":c===3?"Gap means absolute difference. Tap a cell to change the target.":c===4?"Take the larger number, or their common value. Tap a cell to choose its score.":"Tap a cell to select every matching score."}</p>
    <table>
      <caption>{title} · first result down the side</caption>
      <thead><tr><th scope="col" aria-label="First and second result">↘</th>{cols.map((v,j)=><th scope="col" key={j}>{v}</th>)}</tr></thead>
      <tbody>{cells.map((row,i)=><tr key={i}><th scope="row">{rows[i]}</th>
        {row.map(({n,hit},j)=><td key={j} data-hit={hit}>
          {event?<><span className={s.pair}>{rows[i]}, {cols[j]}</span>{hit&&<span className={s.check} aria-label="Included">✓</span>}</>:
            <button type="button" aria-label={"Row "+(i+1)+", column "+(j+1)+". "+rows[i]+" and "+cols[j]+", score "+n}
              aria-pressed={hit} onClick={()=>change(3,n)}>{n}{hit&&<span className={s.check} aria-hidden="true">✓</span>}</button>}
        </td>)}
      </tr>)}</tbody>
    </table>
    <svg role="img" aria-label={hits+" selected pairs out of "+total} viewBox="0 0 520 82">
      <rect x={35} y={9} width={450} height={23} stroke="currentColor" fill="var(--tint)" strokeWidth={2}/>
      <rect x={35} y={9} width={450*hits/total} height={23} fill="var(--jade)"/>
      <text x={260} y={67}>{hits} selected · {total} ordered pairs</text>
    </svg>
  </div>;
}
