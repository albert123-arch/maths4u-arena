import type {ActivityProps} from "@/lib/public-activities";
import {chooseCards,wheel,type TheoryModel} from "@/lib/public-theory-tools";
import s from "./theory-lab.module.css";

export default function TheoryLab({model,values,change}:ActivityProps<TheoryModel>){
  const [a,b,c,d]=values;
  const pick=(i:number,n:number,text:string)=><button key={text} type="button" aria-pressed={values[i]===n} onClick={()=>change(i,n)}>{text}</button>;
  if(model==="thCards"){
    const {title,selected}=chooseCards(values);
    const numbers=selected.flatMap((yes,i)=>yes?[i+1]:[]);
    return <div className={s.lab}>
      <p>{d?"Other cards · exclude ":"Include "}{title.toLowerCase()}</p>
      <svg role="img" aria-label={"Cards 1 to "+a+". Selected "+(numbers.join(", ")||"none")} viewBox={"0 0 520 "+(Math.ceil(a/6)*68+10)}>
        {selected.map((yes,i)=>{
          const x=15+i%6*83,y=6+Math.floor(i/6)*68;
          return <g key={i}>
            <rect x={x} y={y} width={73} height={58} rx={7} fill={yes?"var(--jade)":"var(--page)"} stroke={yes?"var(--jade)":"currentColor"} strokeWidth={2}/>
            <text x={x+36} y={y+37} fill={yes?"var(--on)":"currentColor"}>{i+1}</text>
            {yes&&<path d={"M"+(x+54)+" "+(y+9)+"l4 4 8-8"} fill="none" stroke="var(--on)" strokeWidth={3}/>}
          </g>;
        })}
      </svg>
      <div className={s.keys}>{["Multiples","Primes","Squares","Factors"].map((t,i)=>pick(1,i+1,t))}</div>
      <div className={s.keys}>{pick(3,0,"Matching cards")}{pick(3,1,"Other cards")}</div>
    </div>;
  }
  if(model==="thBag"){
    const n=a+b+c,kinds=values.filter(Boolean).length;
    return <div className={s.lab}>
      <p>Equal counters with different symbols</p>
      <svg role="img" aria-label={"Symbol counts. Circles "+a+", triangles "+b+", squares "+c+"."} viewBox="0 0 520 236">
        {values.map((count,i)=><g key={i} transform={"translate(44 "+(43+i*75)+")"}>
          <rect x={-32} y={-32} width={492} height={64} rx={10} stroke="var(--edge)" strokeWidth={2} fill="var(--tint)"/>
          {Array.from({length:count},(_,j)=><g key={j} transform={"translate("+j*44+" 0)"}>
            <circle r={19} fill="var(--page)" stroke="currentColor" strokeWidth={2}/>
            {i===0?<circle r={9} fill="var(--jade)"/>:i===1?<polygon points="0,-11 11,9 -11,9" fill="var(--copper)"/>:<rect x={-8} y={-8} width={16} height={16}/>}
          </g>)}
          <text x="437" y="8">{count}</text>
        </g>)}
      </svg>
      <p>{n?(n===1?"One possible draw":n+" equally likely draws")+" · "+kinds+" distinct "+(kinds===1?"symbol":"symbols"):"No counters in the bag"}</p>
      <div className={s.keys}>{["circle","triangle","square"].map((t,i)=><button type="button" key={t} disabled={values[i]===10} onClick={()=>change(i,values[i]+1)}>Add {t}</button>)}</div>
    </div>;
  }
  const {marks,totals,pointer}=wheel(values);
  return <div className={s.lab}>
    <p>12 equal sectors · A × {a} · B × {b} · C × {12-a-b}</p>
    <svg role="img" aria-label={"Twelve equal sectors. "+marks.join(", ")+(c?". Last spin "+marks[pointer]:". No spins yet")} viewBox="0 0 520 344">
      <g transform="translate(260 172)">
        {marks.map((letter,i)=><g key={i} transform={"rotate("+i*30+")"}>
          <path d="M0 0L-40.376 -150.685A156 156 0 0 1 40.376 -150.685Z" fill={letter==="A"?"var(--jade)":letter==="B"?"var(--tint)":"var(--page)"} stroke="currentColor" strokeWidth={1.5}/>
          <text transform={"translate(0 -123) rotate("+(-i*30)+")"} y="9" fill={letter==="A"?"var(--on)":"currentColor"}>{letter}</text>
        </g>)}
        {c>0&&<path transform={"rotate("+pointer*30+")"} d="M-6 0V-72H-15L0 -102L15 -72H6V0Z" stroke="var(--page)" strokeWidth="2.5" fill="var(--copper)"/>}
        <circle r={10} fill="currentColor"/>
      </g>
    </svg>
    <p aria-live="polite">{c?"Last "+marks[pointer]+" · A "+totals.A+" · B "+totals.B+" · C "+totals.C:"Predict the next letter"}</p>
    <div className={s.keys}>
      <button type="button" disabled={c===120} onClick={()=>change(2,c+1)}>Spin once</button>
      <button type="button" disabled={c>108} onClick={()=>change(2,c+12)}>Spin 12</button>
      <button type="button" disabled={!c} onClick={()=>change(2,0)}>Clear spins</button>
    </div>
  </div>;
}
