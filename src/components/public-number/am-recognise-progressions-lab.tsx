import type {ActivityProps} from "@/lib/public-activities";
import {gapRules,progressionExperiment,progressionSamples,endpointPairs,type AmRecogniseProgressionsModel} from "@/lib/public-am-recognise-progressions-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof progressionExperiment>;
const green="var(--jade)",copper="var(--copper)";
const x=(i:number)=>44+88*i;
const fitTerm=(v:number,visible:boolean)=>visible&&String(v).length>=7?75:undefined;
function Plot({d}:{d:Data}){
  const visible=(i:number)=>d.mode>0||(d.gap?i===0||i===4:i<4);
  const shown=d.terms.filter((_,i)=>visible(i));
  const low=Math.min(0,...shown),high=Math.max(0,...shown);
  const y=(n:number)=>low===high?151:236-162*(n-low)/(high-low);
  return <g>
    <text x="220" y="26" textAnchor="middle">{d.gap?gapRules[d.v]+" · four steps":d.usesAP?"Add the same difference":"Multiply by the same ratio"}</text>
    <path d={"M9 "+y(0)+"H431"} className={s.axis}/>
    {d.terms.map((v,i)=>{
      const hot=visible(i),colour=v<0?copper:green;
      return <g key={i} data-index={i+1} data-shown={hot}>
        {hot?<g data-plotted={v}>
          <path d={"M"+x(i)+" "+y(0)+"V"+y(v)} stroke={colour} strokeWidth="3"/>
          <circle cx={x(i)} cy={y(v)} r="6" stroke={colour} strokeWidth="2" fill="var(--page)"/>
        </g>:<text x={x(i)} y="144" textAnchor="middle">?</text>}
        <rect x={x(i)-42} y="252" width="84" height="39" rx="6" fill={hot?colour:green} fillOpacity={hot?0.12:0}
          stroke={hot?colour:green} strokeDasharray={hot?undefined:"4 3"}/>
        <text x={x(i)} y="278" textAnchor="middle" textLength={fitTerm(v,hot)} lengthAdjust="spacingAndGlyphs">{hot?v:"?"}</text>
        <text x={x(i)} y="319" textAnchor="middle">{i+1}</text>
      </g>;
    })}
    <text x="220" y="355" textAnchor="middle">Position in the sequence</text>
  </g>;
}

function Test({d}:{d:Data}){
  const {changes,ratios}=d.classification;
  return <g>
    <text x="220" y="25" textAnchor="middle">Check every neighbouring pair</text>
    {d.terms.map((v,i)=><g key={i} data-term={v}>
      <rect x={14+110*i} y="48" width="82" height="44" rx="6" stroke={green} strokeWidth="2" fill={green} fillOpacity="0.08"/>
      <text x={55+110*i} y="76" textAnchor="middle">{v}</text>
    </g>)}
    {changes.map((c,i)=>{
      const cx=110+110*i;
      return <g key={i} data-change={c} data-ratio={ratios[i]}>
        <path d={"M"+(cx-36)+" 93L"+cx+" 115l36 -22"} className={s.axis}/>
        {[c,ratios[i]].map((entry,j)=>{
          const colour=j?copper:green;
          return <g key={j}>
            <rect x={cx-46} y={131+j*65} width="92" height="45" rx="6" fill={colour} fillOpacity="0.09" stroke={colour}/>
            <text x={cx} y={160+j*65} textAnchor="middle">{d.mode?entry:"?"}</text>
          </g>;
        })}
      </g>;
    })}
    <text x="32" y="160" textAnchor="middle">Step</text>
    <text x="32" y="225" textAnchor="middle">Ratio</text>
    <text x="220" y="281" textAnchor="middle">{d.mode===2?d.classification.kind:"AP, GP, both or neither?"}</text>
  </g>;
}

function Comparison({d}:{d:Data}){
  return <g>
    <text x="220" y="26" textAnchor="middle">Two rules from the same first pair</text>
    {d.arithmetic.map((_,i)=><text key={i} x={x(i)} y="71" textAnchor="middle">{i+1}</text>)}
    {[d.arithmetic,d.geometric].map((row,j)=>{
      const colour=j?copper:green;
      return <g key={j}>
        <text x="220" y={113+106*j} textAnchor="middle">{j?"GP · r = "+d.r:"AP · d = "+d.d}</text>
        {row.map((v,i)=>{
          const hot=i<2||d.mode>0;
          return <g key={i} data-forecast={hot?v:"?"}>
            <rect x={x(i)-42} y={130+j*106} width="84" height="49" rx="6" stroke={colour}
              fill={colour} strokeWidth={i===2?2.5:1} fillOpacity={i===2?0.17:0.05}/>
            <text x={x(i)} y={160+j*106} textAnchor="middle" textLength={fitTerm(v,hot)} lengthAdjust="spacingAndGlyphs">{hot?v:"?"}</text>
          </g>;
        })}
      </g>;
    })}
    <text x="220" y="326" textAnchor="middle">{d.mode===2?d.arithmetic[2]===d.geometric[2]?"The third terms agree":"The third terms differ":"Predict both third terms"}</text>
  </g>;
}

export default function AmRecogniseProgressionsLab({model,values,change}:ActivityProps<AmRecogniseProgressionsModel>){
  const d=progressionExperiment(model,values);
  return <div className={s.lab}>
    <svg viewBox={"0 0 440 "+(d.test?305:d.compare?347:376)} role="img" aria-label={d.mode===2?d.report:
      d.test?"Four terms and three transitions":d.compare?"Compare the AP and GP forecasts":"Values at five separate positions"}>
      {d.test?<Test d={d}/>:d.compare?<Comparison d={d}/>:<Plot d={d}/>}
    </svg>
    <div>
      {d.test&&<>
        <button type="button" onClick={()=>change(0,d.u%progressionSamples.length+1)}>Next sequence</button>
        <button type="button" disabled={d.v===-3} onClick={()=>change(1,d.v-1)}>Last term −1</button>
        <button type="button" disabled={d.v===3} onClick={()=>change(1,d.v+1)}>Last term +1</button>
      </>}
      {d.gap&&<>
        {gapRules.map((l,i)=><button key={l} type="button" aria-pressed={i===d.v} onClick={()=>change(1,i)}>{l}</button>)}
        <button type="button" onClick={()=>change(0,d.u%endpointPairs.length+1)}>Next pair</button>
      </>}
      {d.add&&<>
        <button type="button" disabled={d.d===-10} onClick={()=>change(1,d.d-1)}>Lower difference</button>
        <button type="button" disabled={d.d===10} onClick={()=>change(1,d.d+1)}>Raise difference</button>
        <button type="button" disabled={!d.d} onClick={()=>change(1,-d.d)}>Reverse step</button>
      </>}
      {(d.scale||d.compare)&&[-2,-0.5,0,0.5,1,2].map(r=>
        <button type="button" key={r} aria-pressed={d.r===r} onClick={()=>change(1,r)}>× {r}</button>)}
    </div>
    <div>{["Explore","Explain","Check rule"].map((l,i)=>
      <button type="button" key={l} aria-pressed={d.mode===i} onClick={()=>change(2,i)}>{l}</button>)}</div>
    {!!d.mode&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-rule-result={d.test?d.classification.kind:d.rule}>{d.report}</p>}
  </div>;
}
