import type {ActivityProps} from "@/lib/public-activities";
import {arrangementExperiment,endRules,pairRules,type AmArrangementsModel} from "@/lib/public-am-arrangements-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof arrangementExperiment>;
const ink="var(--jade)",accent="var(--copper)";

function Row({d}:{d:Data}){
  const pitch=384/d.n;
  return <g data-row={d.row}>
    {d.bundle&&<rect x={14+d.place*pitch} y="42" width={pitch*d.x-2} height="61" rx="8"
      stroke={accent} strokeWidth="2" fill={accent} fillOpacity="0.08"/>}
    {[...d.row].map((c,i)=>{
      const x=13+pitch*(i+0.5),hot=d.bundle?d.word.includes(c):c==="A"||c==="B"&&(!d.pins||d.x===2||d.x===3);
      const blue=d.pairs&&"CD".includes(c);
      return <g key={c}>
        <rect x={x-19} y="51" width="38" height="43" rx="6" stroke={hot?accent:ink} strokeWidth={hot||blue?3:1}
          fill={hot?accent:ink} fillOpacity={hot||blue?0.2:0.04} strokeDasharray={blue?"5 2":undefined}/>
        <text x={x} y="79" textAnchor="middle">{c}</text>
        <text x={x} y="124" textAnchor="middle">{i+1}</text>
      </g>;
    })}
  </g>;
}

function Packed({d}:{d:Data}){
  const pitch=384/d.units;
  const letters=d.pool.slice(d.x);
  return <g>
    <text x="205" y="158" textAnchor="middle">Pack the outlined cards into one unit</text>
    {Array.from({length:d.units},(_,i)=>{
      const x=13+pitch*(i+0.5),block=i===d.place;
      return <g key={i} data-unit={i}>
        <rect x={x-23} y="174" width="46" height="41" rx="6" fill={block?accent:ink} fillOpacity={0.12} stroke={block?accent:ink} strokeWidth="2"/>
        <text x={x} y="201" textAnchor="middle">{block?"★":letters[i-Number(i>d.place)]}</text>
      </g>;
    })}
    <text x="205" y="246" textAnchor="middle">★ = {d.word}</text>
  </g>;
}

function Bars({d}:{d:Data}){
  const pitch=380/d.bars.length;
  return <g>
    <path className={s.axis} d="M12 222H398"/>
    {d.bars.map((v,i)=>{
      const x=15+pitch*(i+0.5),height=80*v/d.bars[0];
      return <g key={i} data-separation={i} data-frequency={v}>
        <rect x={x-pitch*0.35} y={221-height} width={pitch*0.7} height={height} fill={i===d.x?accent:ink} fillOpacity={i===d.x?1:0.4}/>
        <text x={x} y="245" textAnchor="middle">{i}</text>
      </g>;
    })}
    <text x="205" y="275" textAnchor="middle">Cards between · {d.z===2?"A before B":"either order"}</text>
  </g>;
}

function Gaps({d}:{d:Data}){
  const pitch=385/d.units;
  return <g>
    <text x="205" y="162" textAnchor="middle">Gaps around the other cards</text>
    {Array.from({length:d.units},(_,i)=>{
      const x=12.5+pitch*(i+0.5),a=d.x===i+1,b=d.y===i+1;
      return <g key={i} data-gap={i+1} data-letters={(a?"A":"")+(b?"B":"")}>
        <rect x={x-18} y="179" width="36" height="42" rx="6" stroke={a||b?accent:ink}
          fill={a||b?accent:ink} fillOpacity={a||b?0.13:0.03} strokeDasharray={a||b?undefined:"3 3"}/>
        <text x={x} y="206" textAnchor="middle">{(a?"A":"")+(b?"B":"")}</text>
        <text x={x} y="246" textAnchor="middle">{i+1}</text>
        {i<d.rest.length&&<text x={x+pitch/2} y="206" textAnchor="middle">{d.rest[i]}</text>}
      </g>;
    })}
  </g>;
}

function Cases({d}:{d:Data}){
  return <g>
    <text x="184" y="157" textAnchor="middle">CD together</text>
    <text x="328" y="157" textAnchor="middle">CD apart</text>
    <text x="59" y="200" textAnchor="middle">AB together</text>
    <text x="59" y="254" textAnchor="middle">AB apart</text>
    {d.cells.map((v,i)=>{
      const x=184+i%2*144,y=194+54*Math.floor(i/2),hit=d.focus.includes(i);
      return <g key={i} data-pair-cell={i} data-included={hit}>
        <rect x={x-66} y={y-23} width="132" height="46" rx="6" stroke={i===d.y?accent:ink} strokeWidth={i===d.y?4:1}
          fill={ink} fillOpacity={hit?0.18:0.02}/>
        <text x={x} y={y+6} textAnchor="middle">{hit?"✓ ":""}{d.mode?v:"?"}</text>
      </g>;
    })}
  </g>;
}

export default function AmArrangementsLab({model,values,change}:ActivityProps<AmArrangementsModel>){
  const d=arrangementExperiment(model,values);
  const next=(index:number,max:number,min=0)=>change(index,(values[index]-min+1)%max+min);
  const options=(index:number,labels:string[])=>labels.map((l,i)=>
    <button key={l} type="button" aria-pressed={values[index]===i} onClick={()=>change(index,i)}>{l}</button>);
  const h=d.pins?179:d.pairs?324:d.distance?299:272;
  return <div className={s.lab}>
    <svg viewBox={"0 0 410 "+h} role="img" aria-label={d.label+". "+(d.row?"Sample row "+d.row+". ":"")+(d.mode===2?d.report:d.note)}>
      <text x="205" y="26" textAnchor="middle">{d.label}</text>
      {d.row?<Row d={d}/>:<text x="205" y="94" textAnchor="middle">{d.note}</text>}
      {d.pins&&d.row&&<text x="205" y="159" textAnchor="middle">Read the places from left to right</text>}
      {d.bundle&&d.row&&<Packed d={d}/>}
      {d.distance&&<Bars d={d}/>}
      {d.spaces&&<Gaps d={d}/>}
      {d.pairs&&<><Cases d={d}/><text x="205" y="307" textAnchor="middle">Ticked cells count · thick edge = sample</text></>}
    </svg>
    {(d.spaces||d.pairs)&&d.row&&<p>{d.note}</p>}
    <div>
      {d.pins&&<>
        {options(1,endRules)}
        <button type="button" disabled={d.total<=1} onClick={()=>next(2,Math.min(d.total,12))}>Next example</button>
      </>}
      {d.bundle&&<>
        <button type="button" disabled={d.x<=2} onClick={()=>change(1,d.x-1)}>Remove from block</button>
        <button type="button" disabled={d.x>=Math.min(d.n,4)} onClick={()=>change(1,d.x+1)}>Add to block</button>
        <button type="button" disabled={d.units<=1} onClick={()=>next(2,d.units)}>Move block</button>
        {options(3,["Fixed order","Any order"])}
        <button type="button" disabled={d.internal<=1} onClick={()=>next(4,d.internal)}>Reorder inside</button>
      </>}
      {d.distance&&<>
        <button type="button" disabled={!d.x} onClick={()=>change(1,d.x-1)}>Closer</button>
        <button type="button" disabled={d.x>=d.n-2} onClick={()=>change(1,d.x+1)}>Wider</button>
        <button type="button" disabled={d.units<=1} onClick={()=>next(2,d.units)}>Shift pair</button>
        <button type="button" disabled={d.z===2} onClick={()=>change(3,1-d.z)}>Swap A and B</button>
        <button type="button" aria-pressed={d.z===2} onClick={()=>change(3,d.z===2?0:2)}>Require A before B</button>
      </>}
      {d.spaces&&<>
        <button type="button" onClick={()=>next(1,d.units,1)}>Move A</button>
        <button type="button" onClick={()=>next(2,d.units,1)}>Move B</button>
        <button type="button" disabled={d.x>d.units} onClick={()=>change(2,d.x)}>Same gap</button>
      </>}
      {d.pairs&&<>{options(1,pairRules)}<button type="button" onClick={()=>next(2,4)}>Next cell</button></>}
    </div>
    <div>{options(values.length-1,["Explore","Explain","Check total"])}</div>
    {d.mode>0&&d.reason.map((t,i)=><p key={i}><LessonFormula tex={t}/></p>)}
    {d.mode===2&&<p data-row-count={d.total}>{d.report}</p>}
  </div>;
}
