import type {ActivityProps} from "@/lib/public-activities";
import {choiceExperiment,type AmCombinationsModel} from "@/lib/public-am-combinations-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof choiceExperiment>;
const ink="var(--jade)",accent="var(--copper)";

function Blocks({d}:{d:Data}){
  return <svg viewBox="0 0 410 230" role="img" aria-label={"Start with "+d.first+" chosen. New group "+(d.kept||"empty")+
    ". Unused cards "+(d.out||"none")+"."}>
    <text x="105" y="24" textAnchor="middle">Chosen</text>
    <text x="305" y="24" textAnchor="middle">Unused</text>
    {[[d.first,d.last],[d.kept,d.out]].map((line,i)=>line.map((letters,j)=>{
      const x=105+200*j,y=62+95*i;
      return <g key={i+"-"+j} data-block={letters}>
        <rect x={x-94} y={y-22} width="188" height="44" rx="8" fill={j?accent:ink} fillOpacity="0.1"
          stroke={j?accent:ink} strokeWidth="2"/>
        <text x={x} y={y+6} textAnchor="middle">{letters||"Empty"}</text>
      </g>;
    }))}
    {[105,305].map(x=><path key={x} d={"M"+x+" 93v32m-6 -7l6 7 6 -7"} className={s.axis}/>)}
    <text x="205" y="212" textAnchor="middle">{d.mode?d.changed?"Different membership":"Same membership":"Compare the chosen letters"}</text>
  </svg>;
}

function Reduction({d}:{d:Data}){
  const step=380/Math.max(1,d.k);
  return <svg viewBox="0 0 410 211" role="img" aria-label={"After "+d.steps+" steps, multiply "+(d.top.join(", ")||"1")+
    " above and "+(d.bottom.join(", ")||"1")+" below."}>
    <text x="205" y="24" textAnchor="middle">{d.k?"Multiply across each line":"Each empty product is 1"}</text>
    <path className={s.axis} d="M15 96H395"/>
    {[d.top,d.bottom].map((row,j)=>(row.length?row:[1]).map((v,i)=>{
      const x=15+step*(i+0.5),y=62+j*68;
      const focus=!!j&&i===d.steps+1;
      return <g key={i+"-"+j} data-tile={v}>
        <rect x={x-20} y={y-20} width="40" height="40" rx="7" stroke={focus?accent:ink} strokeWidth={focus?3:1.5}
          fill={focus?accent:ink} fillOpacity={focus?0.18:0.06}/>
        <text x={x} y={y+6} textAnchor="middle">{v}</text>
      </g>;
    }))}
    <text x="205" y="188" textAnchor="middle">{d.steps===d.limit?"Denominator reduced to 1":"Next divisor · "+(d.steps+2)}</text>
  </svg>;
}

function Complements({d}:{d:Data}){
  const per=Math.min(7,d.n),width=392/per,height=85+Math.ceil(d.n/per)*80;
  return <svg viewBox={"0 0 410 "+height} role="img" aria-label={"Selected "+(d.kept||"none")+". Omitted "+(d.out||"none")+"."}>
    <text x="205" y="25" textAnchor="middle">{d.r} selected · {d.left} omitted</text>
    {[...d.pool].map((c,i)=>{
      const kept=d.kept.includes(c),x=9+width*(i%per+0.5),y=70+80*Math.floor(i/per);
      return <g key={c} data-member={c} data-picked={kept}>
        <rect x={x-24} y={y-26} width="48" height="64" rx="8" fill={kept?ink:accent} fillOpacity={kept?0.15:0.04}
          stroke={kept?ink:accent} strokeWidth="2" strokeDasharray={kept?undefined:"4 3"}/>
        <text x={x} y={y-3} textAnchor="middle">{c}</text>
        <text x={x} y={y+24} textAnchor="middle">{kept?"In":"Out"}</text>
      </g>;
    })}
    <text x="205" y={height-16} textAnchor="middle">Every card belongs to one side.</text>
  </svg>;
}

function Neighbours({d}:{d:Data}){
  const pitch=388/d.counts.length,max=Math.max(...d.counts);
  return <svg viewBox="0 0 410 275" role="img" aria-label={"Number of selections for sizes zero to "+d.n+
    ". "+d.counts.join(", ")+". Selected size "+d.r+"."}>
    <text x="108" y="24" textAnchor="middle">Size {d.r} · {d.total}</text>
    <text x="304" y="24" textAnchor="middle">{d.left?"Size "+(d.r+1)+" · "+d.counts[d.r+1]:"Last size"}</text>
    <path d="M10 205H400" className={s.axis}/>
    {d.counts.map((v,i)=>{
      const x=11+pitch*(i+0.5),height=145*v/max;
      const hot=i===d.r||i===d.r+1;
      return <g key={i} data-size={i} data-count={v}>
        <rect x={x-pitch*0.34} y={204-height} width={pitch*0.68} height={height}
          rx="1" fill={i===d.r?accent:ink} fillOpacity={hot?1:0.38}/>
        {hot&&<path d={"M"+(x-5)+" "+(194-height)+"h10l-5 7Z"} fill="currentColor"/>}
        <text x={x} y="229" textAnchor="middle">{i}</text>
      </g>;
    })}
    <text x="205" y="261" textAnchor="middle">Group size</text>
  </svg>;
}

function TwoCases({d}:{d:Data}){
  const letter=d.pool.at(-1);
  return <svg viewBox="0 0 410 250" role="img" aria-label={"New card "+letter+". Include or omit it. "+(d.mode===2?d.report:d.mode?d.include+" and "+d.omit+".":"Predict each count.")}>
    <text x="205" y="26" textAnchor="middle">Choose {d.r} from {d.n}</text>
    <path className={s.axis} d="M205 40V60H105V84M205 60H305V84"/>
    {[d.include,d.omit].map((v,i)=>{
      const x=105+i*200,count=d.r-1+i;
      return <g key={i} data-case={i}>
        <rect x={x-94} y="85" width="188" height="110" rx="9" stroke={i?ink:accent} strokeWidth="2"
          fill={i?ink:accent} fillOpacity="0.08"/>
        <text x={x} y="114" textAnchor="middle">{i?"Omit ":"Include "}{letter}</text>
        <text x={x} y="147" textAnchor="middle">{v?"Pick "+count+" from "+(d.n-1):"Impossible"}</text>
        <text x={x} y="179" textAnchor="middle">{d.mode?v:"?"}</text>
      </g>;
    })}
    <text x="205" y="232" textAnchor="middle">{d.mode===2?d.include+" + "+d.omit+" = "+d.total:"The two cases do not overlap."}</text>
  </svg>;
}

export default function AmCombinationsLab({model,values,change}:ActivityProps<AmCombinationsModel>){
  const d=choiceExperiment(model,values);
  return <div className={s.lab}>
    <p><LessonFormula tex={d.title}/></p>
    {!d.valid?<svg viewBox="0 0 410 110" role="img" aria-label="Too few available objects">
      <text x="205" y="45" textAnchor="middle">{d.n} available · {d.r} requested</text>
      <text x="205" y="82" textAnchor="middle">Reduce the group size.</text>
    </svg>:d.blocks?<Blocks d={d}/>:d.reduce?<Reduction d={d}/>:d.flip?<Complements d={d}/>:d.bars?<Neighbours d={d}/>:<TwoCases d={d}/>}
    <div>
      {!d.valid?<button type="button" onClick={()=>change(1,d.n)}>Choose all</button>:<>
        {d.blocks&&["Original","Reverse chosen","Reverse unused","Exchange one"].map((l,i)=>
          <button key={l} type="button" aria-pressed={values[2]===i}
            disabled={i===3&&(!d.r||!d.left)} onClick={()=>change(2,i)}>{l}</button>)}
        {d.reduce&&<>
          <button type="button" disabled={!d.steps} onClick={()=>change(2,d.steps-1)}>Undo step</button>
          <button type="button" disabled={d.steps===d.limit} onClick={()=>change(2,d.steps+1)}>Cancel next</button>
          <button type="button" onClick={()=>change(2,d.limit)}>Reduce fully</button>
        </>}
        {d.flip&&<>
          <button type="button" onClick={()=>change(3,1-values[3])}>Exchange groups</button>
          <button type="button" onClick={()=>change(2,(values[2]+1)%d.n)}>Rotate cards</button>
        </>}
        {d.split&&<button type="button" disabled={d.n>=12} onClick={()=>change(0,d.n+1)}>Add a card</button>}
        {(d.bars||d.split)&&<>
          <button type="button" disabled={!d.r} onClick={()=>change(1,d.r-1)}>Smaller group</button>
          <button type="button" disabled={!d.left} onClick={()=>change(1,d.r+1)}>Larger group</button>
        </>}
      </>}
    </div>
    <div>{["Explore","Explain","Check total"].map((l,i)=>
      <button key={l} type="button" aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {d.mode>0&&d.reason.map((t,i)=><p key={i}><LessonFormula tex={t}/></p>)}
    {d.mode===2&&<p data-selection-count={d.total}>{d.report}</p>}
  </div>;
}
