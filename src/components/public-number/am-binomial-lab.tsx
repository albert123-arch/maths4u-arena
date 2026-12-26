import type {ActivityProps} from "@/lib/public-activities";
import {binomialExperiment,pascalRow,signLabels,type AmBinomialModel} from "@/lib/public-am-binomial-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof binomialExperiment>;
const ink="var(--jade)",accent="var(--copper)";

function Pascal({d}:{d:Data}){
  const step=Math.min(62,390/(d.n+1)),x=205+(d.r-d.n/2)*step,y=28+40*d.n;
  return <g>
    {d.parents.map((v,i)=>v?<path key={i} className={s.span} d={"M"+(x+(i-0.5)*step)+" "+(y-40)+"L"+x+" "+y}/>:null)}
    {Array.from({length:d.n+1},(_,i)=>pascalRow(i).map((v,j)=>{
      const hot=i===d.n&&j===d.r,parent=i===d.n-1&&(j===d.r||j===d.r-1);
      const cx=205+(j-i/2)*step,cy=28+40*i;
      return <g key={i+"-"+j} data-node={i+"-"+j} data-parent={parent}>
        <rect x={cx-19} y={cy-16} width="38" height="32" rx="7" stroke={hot||parent?accent:ink} strokeWidth={hot?3:1.5}
          fill="var(--page)"/>
        <rect x={cx-18} y={cy-15} width="36" height="30" rx="6" fill={hot||parent?accent:ink} fillOpacity={hot?0.2:0.06}/>
        <text x={cx} y={cy+6} textAnchor="middle">{hot&&!d.mode?"?":v}</text>
      </g>;
    }))}
    <text x="205" y={y+56} textAnchor="middle">Row {d.n} · column {d.r}</text>
  </g>;
}

function Path({d}:{d:Data}){
  const pitch=384/d.n;
  return <g>
    <text x="205" y="26" textAnchor="middle">One choice from each bracket</text>
    {[...d.path].map((c,i)=>{
      const x=13+(i+0.5)*pitch;
      return <g key={i} data-letter={c}>
        <text x={x} y="65" textAnchor="middle">{i+1}</text>
        {["a","b"].map((letter,j)=>{
          const picked=c===letter,y=104+56*j;
          return <g key={j}>
            <rect x={x-21} y={y-21} width="42" height="42" rx="8" stroke={j?accent:ink}
              strokeDasharray={picked?undefined:"4 4"} strokeWidth={picked?3:1}
              fill={j?accent:ink} fillOpacity={picked?0.22:0.01}/>
            <text x={x} y={y+6} textAnchor="middle">{letter}</text>
          </g>;
        })}
      </g>;
    })}
    <text x="205" y="217" textAnchor="middle">Product · {d.path.split("").join(" × ")}</text>
    <text x="205" y="252" textAnchor="middle">Pattern {d.rank+1} of {d.mode?d.ways:"?"}</text>
  </g>;
}

function Factors({d}:{d:Data}){
  return <g>
    <text x="205" y="28" textAnchor="middle">Column {d.r} · multiply three factors</text>
    {d.weightsAt.map((v,i)=>{
      const x=71+134*i,hot=i===2;
      return <g key={i} data-weight={v}>
        <text x={x} y="71" textAnchor="middle">{["Pascal","First power","Second power"][i]}</text>
        <rect x={x-46} y="91" width="92" height="48" rx="8" stroke={hot?accent:ink}
          strokeWidth="2" fill={hot?accent:ink} fillOpacity="0.1"/>
        <text x={x} y="121" textAnchor="middle">{d.mode?v:"?"}</text>
        {i>0&&<text x={x-67} y="121" textAnchor="middle">×</text>}
      </g>;
    })}
    <text x="205" y="181" textAnchor="middle">Exponents · {d.left} and {d.r}</text>
    <text x="205" y="220" textAnchor="middle">Coefficient · {d.mode===2?d.value:"?"}</text>
  </g>;
}

function Signs({d}:{d:Data}){
  const pitch=390/d.coeff.length,peak=Math.max(...d.coeff.map(Math.abs));
  return <g>
    <text x="205" y="25" textAnchor="middle">Signed coefficients</text>
    <path d="M10 153H400" className={s.axis}/>
    {d.coeff.map((v,i)=>{
      const x=10+pitch*(i+0.5),h=Math.abs(v)*96/peak,positive=v>0;
      return <g key={i} data-coefficient={v}>
        <rect x={x-0.32*pitch} y={positive?153-h:153} width={0.64*pitch} height={h} fill={positive?ink:accent}/>
        <text x={x} y={positive?143-h:177+h} textAnchor="middle">{positive?"+":"−"}</text>
        <text x={x} y="297" textAnchor="middle">{i}</text>
      </g>;
    })}
    <text x="205" y="330" textAnchor="middle">Power of x</text>
  </g>;
}

function Powers({d}:{d:Data}){
  const pitch=380/d.n;
  return <g>
    <text x="205" y="27" textAnchor="middle">One variable from each bracket</text>
    {Array.from({length:d.n},(_,i)=>{
      const x=15+(i+0.5)*pitch,first=i<d.left;
      return <g key={i} data-variable={first?"x":"y"}>
        <rect x={x-24} y="50" width="48" height="52" rx="6" stroke={first?ink:accent}
          fill={first?ink:accent} fillOpacity="0.15" strokeWidth="2"/>
        <text x={x} y="82" textAnchor="middle">{first?"x":"y"}</text>
      </g>;
    })}
    <text x="108" y="145" textAnchor="middle">Power of x · {d.left}</text>
    <text x="302" y="145" textAnchor="middle">Power of y · {d.r}</text>
    <text x="205" y="188" textAnchor="middle">Total degree · {d.left} + {d.r} = {d.n}</text>
    <text x="205" y="231" textAnchor="middle">{d.mode?d.ways:"?"} ways to choose the y positions</text>
  </g>;
}

function Value({d}:{d:Data}){
  const pitch=390/d.shown.length;
  return <g>
    <text x="205" y="24" textAnchor="middle">Proposed coefficients · test x = {d.x}</text>
    {d.shown.map((v,i)=>{
      const x=10+(i+0.5)*pitch;
      return <g key={i} data-proposed={v}>
        <text x={x} y="63" textAnchor="middle">{i}</text>
        <rect x={x-pitch/2+2} y="77" width={pitch-4} height="46" rx="6" fill={i===1?accent:ink} fillOpacity="0.11"
          stroke={i===1?accent:ink} strokeWidth={i===1?2.5:1}/>
        <text x={x} y="106" textAnchor="middle">{v}</text>
      </g>;
    })}
    <text x="205" y="154" textAnchor="middle">Powers increase from left to right</text>
    {[d.direct,d.expanded].map((v,i)=>{
      const x=106+198*i;
      return <g key={i} data-evaluation={v}>
        <text x={x} y="197" textAnchor="middle">{i?"Expansion":"Bracket"}</text>
        <rect x={x-84} y="212" width="168" height="48" rx="8" stroke={ink} strokeWidth="2" fill={ink} fillOpacity="0.08"/>
        <text x={x} y="242" textAnchor="middle">{d.mode?v:"?"}</text>
      </g>;
    })}
  </g>;
}

export default function AmBinomialLab({model,values,change}:ActivityProps<AmBinomialModel>){
  const d=binomialExperiment(model,values);
  const col=d.pascal||d.pick?1:4;
  const hasColumn=!d.signs&&!d.test;
  const height=!d.valid?106:d.pascal?104+40*d.n:d.pick?277:d.track?246:d.signs?353:d.two?254:280;
  return <div className={s.lab}>
    <p><LessonFormula tex={d.formula}/></p>
    <svg viewBox={"0 0 410 "+height} role="img" aria-label={d.valid&&d.mode<2?"Power "+d.n+". Explore the expansion.":d.report}>
      {!d.valid?<text x="205" y="61" textAnchor="middle">{d.report}</text>:d.pascal?<Pascal d={d}/>:d.pick?<Path d={d}/>:
        d.track?<Factors d={d}/>:d.signs?<Signs d={d}/>:d.two?<Powers d={d}/>:<Value d={d}/>}
    </svg>
    <div>
      {hasColumn&&<>
        <button type="button" disabled={!d.r} onClick={()=>change(col,Math.min(d.n,d.r-1))}>Previous column</button>
        <button type="button" disabled={d.r>=d.n} onClick={()=>change(col,d.r+1)}>Next column</button>
      </>}
      {(d.pascal||d.pick)&&<>
        <button type="button" disabled={d.n===1} onClick={()=>change(0,d.n-1)}>Lower power</button>
        <button type="button" disabled={d.n===(d.pick?6:8)} onClick={()=>change(0,d.n+1)}>Raise power</button>
      </>}
      {d.pick&&<button type="button" disabled={d.ways<=1} onClick={()=>change(2,(d.rank+1)%d.ways)}>Next pattern</button>}
      {d.test&&<>
        <button type="button" aria-pressed={d.wrong} onClick={()=>change(5,1-values[5])}>Flip linear sign</button>
        {[-1,0,1].map(x=><button type="button" key={x} aria-pressed={d.x===x} onClick={()=>change(4,x)}>Try {x}</button>)}
      </>}
      {!d.pascal&&!d.pick&&!d.test&&signLabels.map((label,i)=>
        <button type="button" key={label} aria-pressed={d.m===i} onClick={()=>change(3,i)}>{label}</button>)}
    </div>
    <div>{["Explore","Explain","Check expansion"].map((l,i)=>
      <button type="button" key={l} aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {!!d.mode&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-binomial-result={d.value}>{d.report}</p>}
  </div>;
}
