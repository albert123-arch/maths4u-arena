import type {ActivityProps} from "@/lib/public-activities";
import {restrictedExperiment,slotRules,roleRules,endingRules,type AmRestrictedOrdersModel} from "@/lib/public-am-restricted-orders-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof restrictedExperiment>;
const ink="var(--jade)",accent="var(--copper)";

function Slots({d}:{d:Data}){
  const pitch=380/d.r;
  return <g>
    <text x="205" y="92" textAnchor="middle">Fill these jobs in the order shown</text>
    {d.vacant.map((p,i)=>{
      const x=15+pitch*(i+0.5);
      return <g key={p} data-slot={p+1} data-factor={d.factors[i]}>
        <rect x={x-29} y="114" width="58" height="82" rx="7" stroke={i?ink:accent} strokeWidth={i?1:3}
          fill={i?ink:accent} fillOpacity={0.09}/>
        <text x={x} y="142" textAnchor="middle">Job {p+1}</text>
        <text x={x} y="179" textAnchor="middle">{d.mode?d.factors[i]:"?"}</text>
        {i<d.r-1&&<text x={x+pitch/2} y="179" textAnchor="middle">×</text>}
      </g>;
    })}
    <text x="205" y="230" textAnchor="middle">Choices for each job</text>
  </g>;
}

function RoleTable({d}:{d:Data}){
  return <g>
    <text x="184" y="98" textAnchor="middle">B in</text>
    <text x="326" y="98" textAnchor="middle">B out</text>
    <text x="60" y="140" textAnchor="middle">A in</text>
    <text x="60" y="196" textAnchor="middle">A out</text>
    {d.cells.map((v,i)=>{
      const x=184+i%2*142,y=134+56*Math.floor(i/2),hit=d.selected.includes(i);
      return <g key={i} data-role-case={i} data-admit={hit}>
        <rect x={x-66} y={y-23} width="132" height="46" rx="6" stroke={hit?accent:ink} strokeWidth={hit?3:1}
          fill={hit?accent:ink} fillOpacity={hit?0.14:0.02}/>
        <text x={x} y={y+6} textAnchor="middle">{hit?"✓ ":""}{d.mode?v:"?"}</text>
      </g>;
    })}
    <text x="205" y="245" textAnchor="middle">Sum the ticked cells</text>
  </g>;
}

function FirstDigit({d,integer}:{d:Data;integer:boolean}){
  const pitch=390/d.n;
  return <g>
    <text x="205" y="91" textAnchor="middle">Possible starting digits</text>
    {[...d.pool].map((v,i)=>{
      const x=10+(i+0.5)*pitch,banned=integer&&!i;
      return <g key={i} data-start={v} data-available={!banned}>
        <rect x={x-16} y="108" width="32" height="44" rx="5" stroke={banned?accent:ink}
          strokeWidth={i===d.first?3:1} fill={ink} fillOpacity={i===d.first?0.13:0.03}/>
        <text x={x} y="136" textAnchor="middle">{v}</text>
        {banned&&<path d={"M"+(x-15)+" 150l30 -40"} className={s.span}/>}
        {i===d.first&&<path d={"M"+x+" 157l-6 9h12Z"} fill="currentColor"/>}
      </g>;
    })}
    <text x="205" y="194" textAnchor="middle" data-sample={d.sample}>Sample · {d.sample}</text>
    <text x="205" y="230" textAnchor="middle">{d.mode?d.fixed:"?"} endings per allowed start</text>
  </g>;
}

function LastDigit({d}:{d:Data}){
  return <g>
    {["Ends","Starts","Middles","Count"].map((l,i)=><text key={l} x={64+97*i} y="96" textAnchor="middle">{l}</text>)}
    {d.endings.map((s,i)=>{
      const y=134+i*53,hit=d.lines.includes(i);
      return <g key={i} data-endings={s} data-admit={hit}>
        <rect x="7" y={y-23} width="396" height="46" rx="6" stroke={hit?accent:ink} strokeWidth={hit?3:1}
          fill={hit?accent:ink} fillOpacity={hit?0.13:0.02}/>
        <text x="64" y={y+6} textAnchor="middle">{hit?"✓ ":""}{[...s].join(",")}</text>
        {[d.n-(i?2:1),d.mid,d.amounts[i]].map((n,j)=>
          <text key={j} x={161+97*j} y={y+6} textAnchor="middle">{d.mode?n:"?"}</text>)}
      </g>;
    })}
    <text x="205" y="293" textAnchor="middle">Each listed ending is a separate choice</text>
  </g>;
}

function Boundary({d}:{d:Data}){
  return <g>
    {["Match","Beat with","Per digit","Count"].map((l,i)=>
      <text key={l} x={[48,166,292,365][i]} y="94" textAnchor="middle">{l}</text>)}
    {d.rows.map((v,i)=>{
      const y=132+i*52;
      return <g key={i} data-prefix={v.prefix} data-higher={v.larger}>
        <rect x="7" y={y-22} width="396" height="44" rx="6" stroke={v.active?ink:accent} strokeDasharray={v.active?undefined:"5 3"}
          fill={v.active?ink:accent} fillOpacity={0.06}/>
        <text x="48" y={y+6} textAnchor="middle">{v.prefix||"None"}</text>
        <text x="166" y={y+6} textAnchor="middle">{!v.active?"Blocked":[...v.larger].join(",")||"None"}</text>
        <text x="292" y={y+6} textAnchor="middle">{v.larger?v.tails:"–"}</text>
        <text x="365" y={y+6} textAnchor="middle">{d.mode?v.count:"?"}</text>
      </g>;
    })}
    <text x="205" y="291" textAnchor="middle">{d.note}</text>
  </g>;
}

export default function AmRestrictedOrdersLab({model,values,change}:ActivityProps<AmRestrictedOrdersModel>){
  const d=restrictedExperiment(model,values);
  const next=(i:number,size:number,min=0)=>change(i,(values[i]-min+1)%size+min);
  const options=(index:number,labels:string[])=>labels.map((l,i)=>
    <button key={l} type="button" aria-pressed={values[index]===i} onClick={()=>change(index,i)}>{l}</button>);
  const h=!d.valid?132:d.end||d.threshold?314:d.cases?265:252;
  return <div className={s.lab}>
    <svg viewBox={"0 0 410 "+h} role="img" aria-label={d.title+". "+d.pool+". "+(d.sample?"Example "+d.sample+". ":"")+(d.mode===2?d.report:d.note)}>
      <text x="205" y="26" textAnchor="middle">{d.title}</text>
      <text x="205" y="56" textAnchor="middle">{d.slot||d.cases?"People":"Digits"} · {[...d.pool].join(" ")}</text>
      {!d.valid?<text x="205" y="102" textAnchor="middle">{d.note}</text>:d.slot?<Slots d={d}/>:d.cases?<RoleTable d={d}/>:
        d.lead?<FirstDigit d={d} integer={!!values[2]}/>:d.end?<LastDigit d={d}/>:<Boundary d={d}/>}
    </svg>
    {d.valid&&d.lead&&<p>{d.note}</p>}
    <div>
      {!d.valid?<button type="button" onClick={()=>change(1,d.n)}>Use every item</button>:<>
        {d.slot&&<>
          {options(3,slotRules)}
          <button type="button" disabled={d.r===1} onClick={()=>next(2,d.r)}>Move restriction</button>
        </>}
        {d.cases&&options(2,roleRules)}
        {d.lead&&<>
          {options(2,["Code","Integer"])}
          <button type="button" onClick={()=>next(3,d.n)}>Next start</button>
          <button type="button" onClick={()=>change(3,0)}>Start with zero</button>
        </>}
        {d.end&&options(2,endingRules)}
        {d.threshold&&<>
          <button type="button" onClick={()=>next(1,9,1)}>Cycle hundreds</button>
          <button type="button" onClick={()=>next(2,10)}>Cycle tens</button>
          <button type="button" onClick={()=>next(3,10)}>Cycle units</button>
          {options(4,["Strictly greater","Allow equality"])}
        </>}
        {!d.threshold&&<>
          <button type="button" disabled={d.r<=(d.slot||d.cases?1:2)} onClick={()=>change(1,d.r-1)}>One fewer place</button>
          <button type="button" disabled={d.r>=Math.min(5,d.n)} onClick={()=>change(1,d.r+1)}>One more place</button>
        </>}
      </>}
    </div>
    <div>{options(values.length-1,["Explore","Explain","Check total"])}</div>
    {d.mode>0&&d.reason.map((t,i)=><p key={i}><LessonFormula tex={t}/></p>)}
    {d.mode===2&&<p data-order-count={d.total}>{d.report}</p>}
  </div>;
}
