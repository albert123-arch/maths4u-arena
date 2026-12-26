import type {ActivityProps} from "@/lib/public-activities";
import {targetExperiment,type AmTargetCoefficientsModel} from "@/lib/public-am-target-coefficients-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof targetExperiment>;
const ink="var(--jade)",accent="var(--copper)";

function Columns({d}:{d:Data}){
  const step=370/d.n;
  return <g>
    <text x="205" y="25" textAnchor="middle">{d.index?"Term position":"Column r · second choices"}</text>
    {d.exponents.map((k,i)=>{
      const x=20+i*step,hot=k===d.k;
      return <g key={i} data-power={k} data-match={hot}>
        <rect x={x-18} y="41" width="36" height="81" rx="8" fill={hot?accent:ink}
          fillOpacity={hot?0.17:0.04} stroke={hot?accent:ink} strokeWidth={hot?3:1}/>
        <text x={x} y="65" textAnchor="middle">{i+Number(d.index)}</text>
        <path d={"M"+(x-11)+" 81h22"} stroke={hot?accent:ink}/>
        <text x={x} y="108" textAnchor="middle">{k}</text>
      </g>;
    })}
    <text x="205" y="151" textAnchor="middle">{d.index?"Column r · power of b":"Power of x"} · target {d.k}</text>
    {d.valid&&d.index&&<>
      {["a","b"].map((c,i)=>{
        const count=i?d.r:d.n-d.r,x=18+196*i;
        return <g key={c} data-count={count}>
          <text x={x+89} y="195" textAnchor="middle">Power of {c} · {d.mode?count:"?"}</text>
          <rect x={x} y="213" width="178" height="22" rx="4" stroke={i?accent:ink} fill="none"/>
          {!!d.mode&&<rect x={x} y="213" width={178*count/d.n} height="22" rx="4" fill={i?accent:ink}/>}
        </g>;
      })}
      <text x="205" y="273" textAnchor="middle">Total degree · {d.n}</text>
    </>}
    {d.valid&&!d.index&&d.weights.map((v,i)=>{
      const x=70+135*i;
      return <g key={i} data-factor={v}>
        <text x={x} y="199" textAnchor="middle">{["Choices","First factor","Second factor"][i]}</text>
        <rect x={x-52} y="219" width="104" height="44" rx="6" stroke={ink} fill={ink} fillOpacity="0.09"/>
        <text x={x} y="247" textAnchor="middle">{d.mode?v:"?"}</text>
        {i>0&&<text x={x-67} y="247" textAnchor="middle">×</text>}
      </g>;
    })}
    {!d.valid&&<text x="205" y="205" textAnchor="middle">No column for this target</text>}
  </g>;
}

function Routes({d}:{d:Data}){
  return <g>
    <text x="205" y="25" textAnchor="middle">Inner coefficients by power of x</text>
    {d.row.map((c,i)=>{
      const step=390/(d.n+1),x=10+(i+0.5)*step,hot=i===d.k||i===d.k-1;
      const colour=i===d.k-1?accent:ink;
      return <g key={i} data-inner={c}>
        <text x={x} y="58" textAnchor="middle">{i}</text>
        <rect x={x-step/2+2} y="71" width={step-4} height="40" rx="5" fill={colour}
          fillOpacity={hot?0.17:0.04} stroke={colour} strokeWidth={hot?2.5:1}/>
        <text x={x} y="97" textAnchor="middle">{c}</text>
      </g>;
    })}
    {d.routes.map((amount,i)=>{
      const power=d.k-i,exists=power>=0&&power<=d.n;
      const x=i?304:106,colour=i?accent:ink,source=10+(power+0.5)*390/(d.n+1);
      return <g key={i} data-route={amount}>
        {exists&&<path d={"M"+source+" 112L"+x+" 157"} stroke={colour} strokeWidth="2.4" fill="none"/>}
        <rect x={x-93} y="157" width="186" height="88" rx="8" stroke={colour} strokeWidth="2" fill={colour} fillOpacity="0.09"/>
        <text x={x} y="181" textAnchor="middle">{exists?"Power "+power:"Missing"} · × {i?d.v:d.u}</text>
        <text x={x} y="224" textAnchor="middle">{d.mode?amount:"?"}</text>
        <path d={"M"+x+" 245L205 278"} stroke={colour} strokeWidth="2.4" fill="none"/>
      </g>;
    })}
    <text x="205" y="306" textAnchor="middle">Add for power {d.k} · {d.mode===2?d.value:"?"}</text>
  </g>;
}

export default function AmTargetCoefficientsLab({model,values,change}:ActivityProps<AmTargetCoefficientsModel>){
  const d=targetExperiment(model,values);
  return <div className={s.lab}>
    <p><LessonFormula tex={d.formula}/></p>
    <svg viewBox={"0 0 410 "+(d.product?330:d.valid?298:233)} role="img"
      aria-label={d.mode===2?d.report:"Power "+d.n+". Find "+(d.index?"column ":"the coefficient at power ")+d.k+"."}>
      {d.product?<Routes d={d}/>:<Columns d={d}/>}
    </svg>
    <div>
      <button type="button" disabled={!d.k} onClick={()=>change(1,d.k-1)}>Previous target</button>
      <button type="button" disabled={d.k===(d.product?7:d.skip?18:8)} onClick={()=>change(1,d.k+1)}>Next target</button>
      {d.index?<button type="button" onClick={()=>change(1,d.n)}>Last column</button>:
        <button type="button" disabled={!d.v} onClick={()=>change(3,-d.v)}>{d.product?"Reverse outside sign":"Reverse second sign"}</button>}
      {d.skip&&<button type="button" onClick={()=>change(2,5-d.step)}>Change step</button>}
      {d.product&&<button type="button" disabled={!d.b} onClick={()=>change(4,-d.b)}>Reverse inside sign</button>}
    </div>
    <div>{["Explore","Explain","Check coefficient"].map((l,i)=>
      <button type="button" key={l} aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {!!d.mode&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-target-result={d.value}>{d.report}</p>}
  </div>;
}
