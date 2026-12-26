import type {ActivityProps} from "@/lib/public-activities";
import {generalTermExperiment,type AmGeneralTermModel} from "@/lib/public-am-general-term-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof generalTermExperiment>;
const ink="var(--jade)",accent="var(--copper)";

function Balance({d}:{d:Data}){
  const unit=348/Math.max(d.p*d.n,d.q*d.n);
  return <g>
    {[d.up,d.down].map((amount,i)=>{
      const y=62+77*i,colour=i?accent:ink,blocks=i?d.r:d.n-d.r,step=unit*(i?d.q:d.p);
      return <g key={i} data-balance={amount}>
        <text x="205" y={y-19} textAnchor="middle">{i?"Denominator":"Numerator"} · {blocks} × {i?d.q:d.p}</text>
        {Array.from({length:blocks},(_,j)=><rect key={j} x={31+j*step} y={y} width={step-2} height="30" rx="2"
          stroke={colour} fill={colour} fillOpacity="0.28"/>)}
        {!blocks&&<text x="205" y={y+20} textAnchor="middle">No factors</text>}
      </g>;
    })}
    {d.mode>0&&Math.min(d.up,d.down)>0&&<rect x="30" y="58" width={unit*Math.min(d.up,d.down)} height="116" rx="5"
      fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 5"/>}
    <text x="205" y="207" textAnchor="middle">Net power · {d.mode?d.up+" − "+d.down+" = "+d.exponent:"?"}</text>
    {d.signed&&d.weights.map((v,i)=>{
      const x=69+136*i;
      return <g key={i} data-factor={v}>
        <text x={x} y="248" textAnchor="middle">{["Choices","First factor","Second factor"][i]}</text>
        <rect x={x-50} y="263" width="100" height="40" rx="6" stroke={ink} fill={ink} fillOpacity="0.1"/>
        <text x={x} y="289" textAnchor="middle">{d.mode?v:"?"}</text>
        {i>0&&<text x={x-68} y="289" textAnchor="middle">×</text>}
      </g>;
    })}
  </g>;
}

function CrossZero({d}:{d:Data}){
  const step=360/d.n,unit=91/(d.n*Math.max(d.p,d.q));
  return <g>
    <text x="205" y="24" textAnchor="middle">Net power of x</text>
    <path d="M8 150H402" className={s.axis}/>
    {d.powers.map((power,i)=>{
      const x=25+step*i,y=150-unit*power,colour=power<0?accent:ink;
      return <g key={i} data-exponent={power}>
        <path d={"M"+x+" 150V"+y} stroke={colour} strokeWidth="4"/>
        <circle cx={x} cy={y} r={power===0?8:5} stroke={colour} strokeWidth="2" fill={power===0?"var(--page)":colour}/>
        <text x={x} y={power<0?y+25:y-14} textAnchor="middle">{d.mode?power:"?"}</text>
        <text x={x} y="293" textAnchor="middle">{i}</text>
      </g>;
    })}
    <text x="205" y="329" textAnchor="middle">Reciprocal choices r</text>
  </g>;
}

function Candidates({d}:{d:Data}){
  const variable=d.missing?"k":"n",selected=d.missing?d.b:d.n,rows=Math.ceil(d.inputs.length/2);
  return <g>
    <text x="205" y="26" textAnchor="middle">Coefficient at power {d.r}</text>
    {d.inputs.map((v,i)=>{
      const x=i<rows?106:304,y=52+(i%rows)*46,hot=v===selected,match=d.mode===2&&d.matches.includes(v);
      const colour=hot?accent:ink;
      return <g key={v} data-candidate={v} data-output={d.outputs[i]}>
        <rect x={x-90} y={y} width="180" height="39" rx="6" stroke={colour} strokeWidth={hot||match?3:1}
          fill={colour} fillOpacity={hot||match?0.17:0.03}/>
        <text x={x-46} y={y+25} textAnchor="middle">{variable} = {v}</text>
        <text x={x+42} y={y+25} textAnchor="middle">{d.mode||!hot?d.outputs[i]:"?"}</text>
      </g>;
    })}
    <text x="205" y={86+rows*46} textAnchor="middle">Selected {variable} = {selected}</text>
  </g>;
}

export default function AmGeneralTermLab({model,values,change}:ActivityProps<AmGeneralTermModel>){
  const d=generalTermExperiment(model,values);
  const index=d.trace?3:d.signed?5:d.missing?2:0;
  const min=d.missing?-3:d.signed||d.trace?0:1,max=d.missing?3:d.signed||d.trace?d.n:10;
  const current=values[index];
  const height=d.constant?350:d.missing?296:d.degree?342:!d.valid?102:d.signed?325:235;
  const label=d.missing?"k":d.trace||d.signed?"column":"power";
  return <div className={s.lab}>
    <p><LessonFormula tex={d.formula}/></p>
    <svg viewBox={"0 0 410 "+height} role="img" aria-label={d.mode===2?d.report:
      d.constant?"Net exponents by reciprocal count":d.reciprocal?"Powers above and below the fraction bar":"Candidate values and their coefficients"}>
      {d.constant?<CrossZero d={d}/>:!d.reciprocal?<Candidates d={d}/>:d.valid?<Balance d={d}/>:
        <text x="205" y="58" textAnchor="middle">{d.report}</text>}
    </svg>
    <div>
      <button type="button" disabled={current<=min} onClick={()=>change(index,Math.min(max,current-1))}>Lower {label}</button>
      <button type="button" disabled={current>=max} onClick={()=>change(index,current+1)}>Raise {label}</button>
      {d.constant&&<button type="button" onClick={()=>change(1,d.p%3+1)}>Change upper power</button>}
      {d.signed&&<button type="button" disabled={!d.b} onClick={()=>change(4,-d.b)}>Reverse second sign</button>}
      {(d.missing||d.degree)&&<button type="button" onClick={()=>change(d.missing?1:2,d.r%3+1)}>Change target</button>}
    </div>
    <div>{["Explore","Explain","Check term"].map((l,i)=>
      <button type="button" key={l} aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {!!d.mode&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-general-result={d.value}>{d.report}</p>}
  </div>;
}
