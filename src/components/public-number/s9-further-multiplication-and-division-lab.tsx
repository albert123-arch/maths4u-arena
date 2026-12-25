import type {ActivityProps} from "@/lib/public-activities";
import {lattice9,compareOps9,layout9,tripCost9,type FurtherDecimal9Model} from "@/lib/public-s9-further-multiplication-and-division-tools";
import s from "./curve-plane.module.css";

export default function FurtherDecimal9Lab({model,values:v,change}:ActivityProps<FurtherDecimal9Model>){
  const [a,b,c,d,e,f]=v;
  if(model==="s9Lattice"){
    const p=lattice9(v),step=p.steps[e-1];
    return <div className={s.lab}>
      <p>{p.left} × {p.right} · diagonal {e}</p>
      <svg role="img" aria-label={"Digit products "+p.cells.map(x=>10*x.tens+x.ones).join(", ")+". Diagonal "+e+" including carry "+step.input+" gives "+step.sum} viewBox="0 0 420 240">
        {p.x.map((n,i)=><text key={i} x={170+i*80} y="30" textAnchor="middle">{n}</text>)}
        {p.y.map((n,i)=><text key={i} x="310" y={86+i*80} textAnchor="middle">{n}</text>)}
        {p.cells.map(t=><g key={t.i+":"+t.j} transform={"translate("+(130+t.i*80)+" "+(40+t.j*80)+")"}>
          <path d="M0 0H80L0 80Z" fill="var(--copper)" fillOpacity={e===t.column+2?.43:.04}/>
          <path d="M0 80H80V0Z" fill="var(--copper)" fillOpacity={e===t.column+1?.43:.04}/>
          <path className={s.axis} d="M0 0H80V80H0ZM0 80L80 0"/>
          <text x="18" y="29">{t.tens}</text><text x="55" y="64">{t.ones}</text>
        </g>)}
        {p.steps.map((r,i)=><text key={i} x={[270,190,109,109][i]} y={[225,225,177,97][i]} textAnchor="middle">{i<e?r.digit:"?"}</text>)}
      </svg>
      <p>Incoming carry {step.input} · sum {step.sum} · write {step.digit} · carry {step.carry}</p>
      <button type="button" onClick={()=>change(4,e%4+1)}>Next diagonal</button>
      <button type="button" aria-pressed={!!f} onClick={()=>change(5,1-f)}>Place decimal</button>
      {!!f&&<p>Product {p.answer} · {c+d} decimal places</p>}
    </div>;
  }
  if(model==="s9OperationRace"){
    const ops=compareOps9(v),k=308/Math.max(a/100,...ops.map(t=>t.number));
    return <div className={s.lab}>
      <p>Start {a/100} · P {b/100} · Q {c/100}</p>
      <svg role="img" aria-label={"Compare "+ops.map(t=>t.label+" "+t.exact).join(", ")+" with "+a/100} viewBox="0 0 450 206">
        {ops.map((t,i)=><g key={i} transform={"translate(0 "+(30+48*i)+")"}>
          <text x="12" y="6">{t.label} {["× P","× Q","÷ P","÷ Q"][i]}</text>
          <rect x="106" y="-11" height="22" width={k*t.number} fill={i<2?"var(--jade)":"var(--copper)"} fillOpacity=".64"/>
        </g>)}
        <path className={s.guide} d={"M"+(106+k*a/100)+" 4v196"}/>
      </svg>
      <button type="button" onClick={()=>change(1,100)}>Set P to one</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Rank results</button>
      {!!d&&<p>From smallest · {ops.sort((a,b)=>a.number-b.number).map(t=>t.label+" = "+t.exact).join(" · ")}</p>}
    </div>;
  }
  if(model==="s9MetalSheet"){
    const p=layout9(v),k=Math.min(404/a,194/b),w=k*p.width,h=k*p.height;
    return <div className={s.lab}>
      <p>Sheet {a/10} × {b/10} · piece {p.width/10} × {p.height/10}</p>
      <svg role="img" aria-label={"Uniform layout. "+p.across+" across and "+p.down+" down"} viewBox="0 0 446 230">
        <g transform={"translate("+(223-k*a/2)+" "+(115-k*b/2)+")"}>
          <rect width={k*a} height={k*b} stroke="currentColor" strokeWidth="2" fill="var(--copper)" fillOpacity=".23"/>
          {Array.from({length:p.count},(_,i)=><rect key={i} x={i%p.across*w} y={Math.floor(i/p.across)*h} width={w} height={h} fill="var(--jade)" fillOpacity=".44" stroke="currentColor"/>)}
        </g>
      </svg>
      <button type="button" aria-pressed={!!e} onClick={()=>change(4,1-e)}>Turn all pieces</button>
      <button type="button" aria-pressed={!!f} onClick={()=>change(5,1-f)}>Count pieces</button>
      {!!f&&<p>{p.across} × {p.down} = {p.count} pieces · {p.unused} square units unused</p>}
    </div>;
  }
  const p=tripCost9(v);
  return <div className={s.lab}>
    <p>{a} km · {p.rate} L per 100 km · {p.price.toFixed(2)} dollars per litre</p>
    <svg role="img" viewBox="0 0 460 134" aria-label={a+" kilometres, split into hundred kilometre legs and the remaining distance"}>
      <path className={s.axis} d="M32 70H428"/>
      {Array.from({length:9},(_,i)=><rect key={i} x={32+44*i} y="48" width={44*Math.min(1,Math.max(0,a/100-i))} height="22" fill="var(--jade)" stroke="currentColor"/>)}
      <text x="32" y="98">0</text><text x="428" y="98" textAnchor="end">900 km</text>
      <text x="230" y="26" textAnchor="middle">{a/100} groups of 100 km</text>
    </svg>
    <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>{d?"Use quoted figures":"Use estimates"}</button>
    <button type="button" aria-pressed={!!e} onClick={()=>change(4,1-e)}>Show bill</button>
    {!!e&&<p>{p.litres} L · {p.amount} dollars · nearest cent {p.rounded}</p>}
  </div>;
}
