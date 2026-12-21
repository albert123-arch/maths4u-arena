import type {ActivityProps} from "@/lib/public-activities";
import {hitsText,trialsText,pooled,simulate,type ChanceModel} from "@/lib/public-chance-tools";
import s from "./chance-lab.module.css";

export default function ChanceLab({model,values,change}:ActivityProps<ChanceModel>){
  const [a,b,c]=values;
  const pick=(i:number,n:number,name:string)=><button type="button" aria-pressed={values[i]===n} onClick={()=>change(i,n)}>{name}</button>;
  if(model==="chScale"){
    const x=50+4.2*a,y=50+4.2*b;
    return <div className={s.lab}>
      <svg role="img" aria-label={"Probability scale. Circle "+a+"%, diamond "+b+"%."} viewBox="0 0 520 230"
        onClick={event=>{
          const matrix=event.currentTarget.getScreenCTM();
          if(matrix)change(0,(new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse()).x-50)/4.2);
        }} style={{cursor:"pointer"}}>
        <text x={260} y={30}>Circle · {a}%</text>
        <path className={s.axis} d="M50 100H470"/>
        {Array.from({length:11},(_,i)=><path key={i} className={s.axis} d={"M"+(50+42*i)+" 93v14"}/>)}
        <path d={"M"+x+" 64V100"} stroke="var(--jade)" strokeWidth="3"/>
        <circle cx={x} cy={64} r={13} fill="var(--jade)"/>
        <path className={s.target} d={"M"+y+" 100V135"}/>
        <polygon points="0,-15 15,0 0,15 -15,0" fill="var(--copper)" transform={"translate("+y+" 135)"}/>
        <text x={50} y={177}>0</text><text x={260} y={177}>0.5</text><text x={470} y={177}>1</text>
        <text x={260} y={218}>Diamond · {b}%</text>
      </svg>
      <p>Tap the scale or use the Chance slider to move the circle.</p>
      <div className={s.keys}>{pick(0,0,"Impossible")}{pick(0,50,"Even chance")}{pick(0,100,"Certain")}</div>
    </div>;
  }
  if(model==="chRun"){
    const {hits,totals}=simulate(values);
    const point=(n:number)=>[57+424*n/b,224-184*totals[n-1]/n];
    const target=224-1.84*a;
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 520 290" aria-label={"Run "+c+". "+hitsText(hits)+" from "+trialsText(b)+", target "+a+"%."}>
        <text x={269} y={26}>Running share of hits</text>
        <text x={27} y={48}>1</text><text x={27} y={139}>0.5</text><text x={27} y={231}>0</text>
        <path className={s.axis} d="M57 40V224H481"/>
        <path d="M57 132H481" className={s.axis} opacity=".25"/>
        <polyline points={totals.map((_,i)=>point(i+1).join(",")).join(" ")} fill="none" stroke="var(--jade)" strokeWidth="3" strokeLinejoin="round"/>
        <path className={s.target} d={"M57 "+target+"H481"}/>
        <circle cx={481} cy={point(b)[1]} r={7} fill="var(--jade)"/>
        <text x="57" y="263">0</text><text x="269" y="263">Trials</text><text x="481" y="263">{b}</text>
      </svg>
      <p aria-live="polite">Run {c} · {hitsText(hits)} from {trialsText(b)} · dashed target {a}%</p>
      <div className={s.keys}>{pick(1,10,"First 10")}<button type="button" disabled={b===500} onClick={()=>change(1,Math.min(500,b+50))}>Add up to 50</button>
        <button type="button" onClick={()=>change(2,c%100+1)}>New run</button></div>
    </div>;
  }
  const pool=model==="chPool";
  const {first,second,total,hits}=pooled(pool?values:[a,b,0,0]);
  const k=420/Math.max(1,total);
  const bar=(y:number,title:string,h:number,n:number)=><g transform={"translate(50 "+y+")"}>
    <text x={210} y="0">{title} · {hitsText(h)} · {n-h} {n-h===1?"miss":"misses"}</text>
    {n?<><rect x={0} y={13} width={n*k} height={32} fill="var(--tint)" stroke="currentColor" strokeWidth={2}/>
      <rect x={0} y={13} width={h*k} height={32} fill="var(--jade)"/>
      <path d={"M"+h*k+" 10v38"} stroke="currentColor" strokeWidth="2"/></>:<text x={210} y={38}>No trials</text>}
  </g>;
  return <div className={s.lab}>
    <svg role="img" viewBox={pool?"0 0 520 292":"0 0 520 166"} aria-label={pool?"A has "+hitsText(a)+" from "+first+", B has "+hitsText(c)+" from "+second:"Recorded "+hitsText(a)+" and "+b+(b===1?" miss":" misses")}>
      {bar(32,pool?"A":"Tally",a,first)}
      {pool?<>{bar(130,"B",c,second)}{bar(228,"Combined",hits,total)}</>:<>
        <text x="260" y="119">{trialsText(total)}</text><text x="260" y="153">Solid part = hits</text>
      </>}
    </svg>
    {pool?<><p>Solid part = hits · all bars use the same scale.</p>
      <div className={s.keys}>{pick(3,0,"Clear B misses")}<button type="button" disabled={first<c||first-c>200||!first} onClick={()=>change(3,first-c)}>Match group sizes</button></div></>:
      <div className={s.keys}><button type="button" disabled={a===200} onClick={()=>change(0,a+1)}>Hit +1</button>
        <button type="button" disabled={b===200} onClick={()=>change(1,b+1)}>Miss +1</button></div>}
  </div>;
}
