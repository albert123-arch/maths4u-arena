import type {ActivityProps} from "@/lib/public-activities";
import {expectedTally9,trialHistory9,type Trials9Model} from "@/lib/public-s9-expected-and-relative-frequencies-tools";
import s from "./curve-plane.module.css";

export default function Trials9Lab({model,values:v,change}:ActivityProps<Trials9Model>){
  const last=v.length-1,reveal=!!v[last];
  const check=<button type="button" aria-pressed={reveal} onClick={()=>change(last,1-v[last])}>Check counts</button>;
  if(model==="s9ExpectedTally"){
    const {n,h,p,f,report}=expectedTally9(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 360 164" role="img" aria-label={"Predicted and observed counts for "+n+" trials and "+h+" hits"}>
        {[p,f].map((x,i)=><g key={i} transform={"translate(15 "+(30+i*69)+")"}>
          <text y="-8">{i?"Observed · "+h:"Predicted · "+v[1]+"/"+v[2]+" of "+n}</text>
          <rect width="330" height="26" className={s.axis}/>
          {x<=1?<rect width={330*x} height="26" fill={i?"var(--copper)":"var(--jade)"}/>:<text x="10" y="19">Outside the possible range</text>}
          <path d="M165 -3v32" className={s.guide}/>
        </g>)}
        <text x="15" y="150">0</text><text x="180" y="150" textAnchor="middle">half</text><text x="345" y="150" textAnchor="end">{n}</text>
      </svg>
      {check}{reveal&&<p>{report}</p>}
    </div>;
  }
  const {n,p,hits,path,pairs,wins,label,report}=trialHistory9(v),mode=v[2],item=path[n-1];
  const plot=(miss=false)=>path.map(({f},i)=>(n===1?40:40+300*i/(n-1))+","+(miss?20+150*f:170-150*f)).join(" ");
  return <div className={s.lab}>
    {mode===1?<svg viewBox="0 0 360 208" role="img" aria-label={label+" highlighted in a grid of 36 ordered pairs"}>
      {pairs.map((sum,i)=><g key={i} transform={"translate("+(51+i%6*44)+" "+(23+Math.floor(i/6)*29)+")"}>
        <rect width="44" height="29" className={s.grid}/>
        {wins(sum)&&<rect width="44" height="29" fill="var(--jade)" opacity=".25"/>}
        {item.a===1+i%6&&item.b===1+Math.floor(i/6)&&<rect width="44" height="29" className={s.span}/>}
        <text x="22" y="20" textAnchor="middle">{sum}</text>
        {i<6&&<text x="22" y="-5" textAnchor="middle">{i+1}</text>}
        {i%6===0&&<text x="-20" y="20">{i/6+1}</text>}
      </g>)}
    </svg>:mode===2?<svg viewBox="0 0 360 200" role="img" aria-label={"Three equally spaced directions. Latest corner "+"ABC"[item.a-1]}>
      <path d="M180 25L267 175H93Z" className={s.axis}/>
      <path d="M180 125V25M180 125L267 175M180 125L93 175" className={s.guide}/>
      <text x="174" y="19">A</text><text x="273" y="185">B</text><text x="72" y="185">C</text>
      <path d="M180 125V43M174 54L180 43L186 54" transform={"rotate("+(120*(item.a-1))+" 180 125)"} className={s.line}/>
      <circle cx="180" cy="125" r="5" className={s.dot}/>
    </svg>:null}
    <p>{label} · last {mode===1?item.a+" + "+item.b:mode===2?"ABC"[item.a-1]:mode===3?(item.a===1?"blue":"gold"):item.a} · {hits} hits in {n}</p>
    <svg role="img" viewBox="0 0 360 228" aria-label={"Running relative frequency for "+label+", "+hits+" hits after "+n+" trials"}>
      {[0,.5,1].map(f=><g key={f}><path d={"M40 "+(170-150*f)+"h300"} className={s.grid}/><text x="5" y={176-150*f}>{f}</text></g>)}
      <path className={s.axis} d="M40 20V170H340"/>
      <path d={"M40 "+(170-150*p)+"h300"} className={s.guide}/>
      {!!v[5]&&<polyline points={plot(true)} className={s.other}/>}
      <polyline points={plot()} className={s.line} strokeLinejoin="round"/>
      <circle cx={n===1?40:340} cy={170-150*hits/n} r="5" className={s.partner}/>
      <text x="36" y="191">1</text>{n>1&&<text x="340" y="191" textAnchor="end">{n}</text>}
      <text x="190" y="216" textAnchor="middle">Trials so far</text>
    </svg>
    <p>Solid · hits {v[5]?" / long dashes · misses":""} / short dashes · probability of a hit</p>
    {[12,60,600].map(k=><button key={k} type="button" aria-pressed={n===k} onClick={()=>change(0,k)}>{k} trials</button>)}
    <button type="button" onClick={()=>change(1,v[1]%99+1)}>Another run</button>
    <button type="button" aria-pressed={!!v[5]} onClick={()=>change(5,1-v[5])}>Compare misses</button>
    {check}{reveal&&<p>{report}</p>}
  </div>;
}
