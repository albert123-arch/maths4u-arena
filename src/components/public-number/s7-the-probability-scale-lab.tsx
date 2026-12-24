import type {ActivityProps} from "@/lib/public-activities";
import {chanceOrder,dieTest,ticketCounts,type ChanceMarksModel} from "@/lib/public-s7-the-probability-scale-tools";
import {value} from "@/lib/public-fractions-tools";
import s from "./curve-plane.module.css";

export default function ChanceMarksLab({model,values:v,change}:ActivityProps<ChanceMarksModel>){
  const [a,b,c,d,e]=v;
  if(model==="s7DieEvents"){
    const {faces}=dieTest(v);
    return <div className={s.lab}>
      <p>A · greater than {a} &nbsp; B · {b?"odd":"even"}</p>
      <svg viewBox="0 0 364 160" role="img" aria-label={"Passing faces. A: "+(faces.filter(f=>f.inA).map(f=>f.n).join(", ")||"none")+". B: "+(b?"1, 3, 5":"2, 4, 6")}>
        <text x="10" y="32">Face</text><text x="24" y="82">A</text><text x="24" y="132">B</text>
        {faces.map(({n,inA,inB})=><g key={n} transform={"translate("+(36+n*49)+" 0)"}>
          <text x="0" y="32" textAnchor="middle">{n}</text>
          <rect x="-20" y="45" width="40" height="102" rx="6" className={c&&inA&&inB?s.span:s.grid}/>
          {inA&&<circle cy="76" r="12" fill="var(--jade)"/>}
          {inB&&<circle cy="124" r="12" fill="var(--copper)"/>}
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(1,1-b)}>Switch parity</button>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide overlap":"Show overlap"}</button>
    </div>;
  }
  if(model==="s7TicketBag"){
    const {total,chance}=ticketCounts(v);
    return <div className={s.lab}>
      <p>{a} stars · {b} plain · {total} in all</p>
      <svg viewBox={"0 0 360 "+Math.max(48,Math.ceil(total/8)*40+8)} role="img" aria-label={a+" tickets with a star and "+b+" plain tickets"}>
        {!total&&<text x="180" y="30" textAnchor="middle">Empty bag</text>}
        {Array.from({length:total},(_,i)=><g key={i} transform={"translate("+(26+44*(i%8))+" "+(24+40*Math.floor(i/8))+")"}>
          <rect x="-19" y="-16" width="38" height="32" rx="4" className={s.axis}/>
          {i<a&&<path d="M0 -13L3 -4 13 -4 5 2 8 12 0 6 -8 12 -5 2 -13 -4 -3 -4Z" fill="var(--jade)"/>}
        </g>)}
      </svg>
      {c===1&&<p>{total?"Chance of a star = "+chance:"Add tickets before drawing."}</p>}
      <button type="button" disabled={a===20} onClick={()=>change(0,a+1)}>Add star</button>
      <button type="button" disabled={!b} onClick={()=>change(1,b-1)}>Remove plain</button>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide chance":"Reveal chance"}</button>
    </div>;
  }
  return <div className={s.lab}>
    <p>{d} intervals · step {value(1,d)}</p>
    <svg viewBox="0 0 360 235" role="img" aria-label={"A "+a+" percent, B "+b+" percent, C "+c+" percent"}>
      {[a,b,c].map((n,i)=><g key={i} transform={"translate(38 "+(40+77*i)+")"}>
        <text x="-29" y="4">{"ABC"[i]}</text>
        <path d="M0 0H300" className={s.axis}/>
        {Array.from({length:d+1},(_,j)=><path key={j} d={"M"+300*j/d+" -7v14"} className={s.axis}/>)}
        <path d={"M"+(3*n-7)+" -26h14l-7 17Z"} fill={i===1?"var(--copper)":"var(--jade)"}/>
        <text x="0" y="28" textAnchor="middle">0</text><text x="300" y="28" textAnchor="middle">1</text>
        {e===1&&<text x="150" y="28" textAnchor="middle">{value(n,100)} = {n/100} = {n}%</text>}
      </g>)}
    </svg>
    {e===1&&<p>{chanceOrder(v)}</p>}
    <button type="button" onClick={()=>change(4,1-e)}>{e?"Hide labels":"Show equivalents"}</button>
    <button type="button" onClick={()=>change(1,a)}>Match B to A</button>
  </div>;
}
