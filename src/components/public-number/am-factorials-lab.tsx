import type {ActivityProps} from "@/lib/public-activities";
import {factorial,factorialExperiment,type AmFactorialsModel} from "@/lib/public-am-factorials-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof factorialExperiment>;
const ink="var(--jade)",accent="var(--copper)";
const sequence=(n:number)=>Array.from({length:n},(_,i)=>i);

function Insert({d}:{d:Data}){
  const pitch=352/d.n,x=(i:number)=>205+(i-(d.n-1)/2)*pitch,w=Math.min(39,pitch-9);
  return <svg viewBox="0 0 410 230" role="img" aria-label={"Insert "+d.added+" into gap "+(d.gap+1)+
    " of "+(d.base||"the empty row")+". Result "+d.inserted+"."}>
    <text x="205" y="23" textAnchor="middle">{d.base?"Find a gap for "+d.added:"One gap in an empty row"}</text>
    {[...d.base].map((v,i)=><g key={v}>
      <rect x={x(i+0.5)-w/2} y="41" width={w} height="43" stroke={ink} strokeWidth="2" rx="6" fill="none"/>
      <text x={x(i+0.5)} y="69" textAnchor="middle">{v}</text>
    </g>)}
    {sequence(d.n).map(i=><g data-gap={i} key={i}>
      <path d={"M"+x(i)+" 36V90"} stroke={i===d.gap?accent:"currentColor"} strokeWidth="2" strokeDasharray="4 4"/>
      <circle cx={x(i)} cy="103" r="5" fill={i===d.gap?accent:"currentColor"}/>
    </g>)}
    <path d={"M"+x(d.gap)+" 111v31m-7 -8l7 8 7 -8"} className={s.span} data-selected-gap={d.gap}/>
    {[...d.inserted].map((v,i)=><g key={v} data-card={v}>
      <rect x={x(i)-w/2} y="150" width={w} height="43" stroke={i===d.gap?accent:ink} strokeWidth="2.5" rx="6" fill="none"/>
      <text x={x(i)} y="178" textAnchor="middle">{v}</text>
    </g>)}
    <text x="205" y="220" textAnchor="middle">Gap {d.gap+1} of {d.n}</text>
  </svg>;
}

function Steps({d}:{d:Data}){
  return <svg viewBox="0 0 410 370" role="img" aria-label={"Factorial table from 0 to 9. Selected index "+d.n+"."}>
    <text x="74" y="22" textAnchor="middle">Index</text>
    <text x="202" y="22" textAnchor="middle">Step</text>
    <text x="332" y="22" textAnchor="middle">Rows</text>
    {sequence(10).map(i=>{
      const y=50+33*i;
      return <g key={i} data-index={i} data-current={i===d.n}>
        <rect x="10" y={y-18} width="390" height="29" fill={i===d.n?accent:ink} fillOpacity={i===d.n?0.19:0.06}
          stroke={i===d.n?accent:"none"} rx="5"/>
        <text x="74" y={y+3} textAnchor="middle">{i}!</text>
        <text x="202" y={y+3} textAnchor="middle">{i?"× "+i:"Start"}</text>
        <text x="332" y={y+3} textAnchor="middle">{i<d.n||d.mode===2?factorial(i):"?"}</text>
      </g>;
    })}
  </svg>;
}

function Cancel({d}:{d:Data}){
  const h=Math.max(1,d.large)*30+52;
  return <svg viewBox={"0 0 410 "+h} role="img" aria-label={"Factors of "+d.n+" factorial and "+
    d.k+" factorial shown in two columns. "+(d.mode?d.small+" common factors removed.":"Match equal factors.")}>
    <text x="105" y="22" textAnchor="middle">Numerator</text>
    <text x="305" y="22" textAnchor="middle">Denominator</text>
    {[d.n,d.k].map((size,j)=>{
      const x=105+j*200;
      if(!size)return <text key={j} x={x} y="53" textAnchor="middle">0! = 1</text>;
      return <g key={j}>{sequence(size).map(i=>{
        const f=i+1,y=48+30*i,removed=d.mode>0&&f<=d.small;
        return <g key={f} data-factor={f} data-removed={removed}>
          <rect x={x-48} y={y-15} width="96" height="26" fill={ink} fillOpacity={removed?0.03:0.12} rx="5"/>
          <text x={x} y={y+4} textAnchor="middle">{f}</text>
          {removed&&<path className={s.span} d={"M"+(x-26)+" "+(y+6)+"l52 -17"}/>}
        </g>;
      })}</g>;
    })}
    {sequence(d.small).map(i=><path key={i} className={s.guide} d={"M158 "+(46+30*i)+"H252"}/>)}
  </svg>;
}

function Slots({d}:{d:Data}){
  const size=Math.max(1,d.r),pitch=Math.min(43,381/size),x=(i:number)=>205+(i-(size-1)/2)*pitch;
  return <svg viewBox="0 0 410 286" role="img"
    aria-label={d.r?"Number of choices per position. "+d.choices.join(", ")+".":"One empty ordered selection."}>
    <text x="205" y="22" textAnchor="middle">Choices for each position</text>
    <path d="M10 209H400" className={s.axis}/>
    {d.choices.map((c,i)=><g key={i} data-choices={c}>
      <rect x={x(i)-15} y={208-c*17} width="30" height={c*17} rx="3" fill={c===1?accent:ink}/>
      <text x={x(i)} y={200-c*17} textAnchor="middle">{c}</text>
      <rect x={x(i)-17} y="218" width="34" height="32" rx="4" fill="none" stroke={c?ink:accent} strokeWidth="2"/>
      <text x={x(i)} y="240" textAnchor="middle">{c?i+1:"×"}</text>
    </g>)}
    {d.r===0&&<text x="205" y="124" textAnchor="middle">No places to fill</text>}
    <text x="205" y="278" textAnchor="middle">{d.r?"Position":"Empty row"}</text>
  </svg>;
}

function Starts({d}:{d:Data}){
  const sample=d.mode?d.examples.slice(0,1):d.examples;
  const height=sample.length?82+41*sample.length:100;
  return <svg viewBox={"0 0 410 "+height} role="img" aria-label={d.valid?"Kept start "+(d.front||"empty")+
    (d.mode?". Remaining cards hidden.":". Full rows include "+sample.join(", ")+"."):"More places than cards."}>
    {!d.valid?<text x="205" y="57" textAnchor="middle">More places than cards</text>:<>
      <text x="106" y="23" textAnchor="middle">Keep</text>
      <text x="304" y="23" textAnchor="middle">{d.mode?"Hidden":"Remaining"}</text>
      {sample.map((word,i)=>{
        const y=53+i*41;
        return <g key={word} data-start={d.front}>
          <rect x="14" y={y-20} width="184" height="35" rx="7" fill={ink} fillOpacity="0.12"/>
          <text x="106" y={y+4} textAnchor="middle">{d.front||"Empty"}</text>
          <rect x="212" y={y-20} width="184" height="35" rx="7" fill={accent} fillOpacity="0.1"/>
          <text x="304" y={y+4} textAnchor="middle" data-ending={d.mode?"hidden":word.slice(d.r)}>
            {d.mode?"–":word.slice(d.r)||"Empty"}
          </text>
        </g>;
      })}
      <text x="205" y={height-13} textAnchor="middle">
        {d.mode?"One recorded start":d.completions>6?"First six examples":"All completions for this start"}
      </text>
    </>}
  </svg>;
}

export default function AmFactorialsLab({model,values,change}:ActivityProps<AmFactorialsModel>){
  const d=factorialExperiment(model,values);
  const index=d.slots||d.prefix?1:0,current=values[index];
  const labels=d.cancel?["Factors","Cancel","Value"]:d.prefix?["Full rows","Hide endings","Count"]:["Explore","Explain","Count"];
  return <div className={s.lab}>
    <p><LessonFormula tex={d.title}/></p>
    {d.insert?<Insert d={d}/>:d.steps?<Steps d={d}/>:d.cancel?<Cancel d={d}/>:d.slots?<Slots d={d}/>:<Starts d={d}/>}
    <div>
      {d.insert&&<button type="button" onClick={()=>change(1,(values[1]+1)%d.n)}>Next gap</button>}
      {d.cancel?<button type="button" onClick={()=>change(2,1-values[2])}>Invert fraction</button>:<>
        <button type="button" disabled={current<=(d.insert?1:0)} onClick={()=>change(index,current-1)}>{index?"Remove a place":"One fewer"}</button>
        <button type="button" disabled={current>=(d.insert||d.prefix?8:9)} onClick={()=>change(index,current+1)}>{index?"Add a place":"One more"}</button>
      </>}
      {d.steps&&<button type="button" onClick={()=>change(0,0)}>Go to zero</button>}
      {index===1&&<>
        <button type="button" onClick={()=>change(1,0)}>No places</button>
        <button type="button" onClick={()=>change(1,d.n)}>Use all</button>
      </>}
      {d.prefix&&<button type="button" onClick={()=>change(2,(values[2]+1)%d.n)}>Rotate cards</button>}
    </div>
    <div>{labels.map((l,i)=><button key={l} type="button" aria-pressed={d.mode===i}
      onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {d.mode>0&&d.reason.map((t,i)=><p key={i}><LessonFormula tex={t}/></p>)}
    {d.mode===2&&<p data-factorial-answer={d.answer}>{d.report}</p>}
  </div>;
}
