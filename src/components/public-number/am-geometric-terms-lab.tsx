import type {ActivityProps} from "@/lib/public-activities";
import {gpExperiment,signedPatterns,ratioClues,triples,scalePlans,type AmGeometricTermsModel} from "@/lib/public-am-geometric-terms-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof gpExperiment>;
const jade="var(--jade)",copper="var(--copper)";

function Pathway({d}:{d:Data}){
  const lower=d.n>4;
  return <g>
    <text x="220" y="30" textAnchor="middle">Start at {d.a} · multiply by {d.r} on each arrow</text>
    {d.terms.map((term,k)=>{
      const x=k<4?51+112*k:387-112*(k-4),y=k<4?103:202;
      const last=k===d.n-1;
      return <g key={k} data-place={k+1}>
        {k>0&&<path className={s.span} data-step={k} d={k===4?"M387 129V174m-6 -7l6 7 6 -7":
          k<4?"M"+(x-70)+" "+y+"h26m-6 -6l6 6 -6 6":"M"+(x+70)+" "+y+"h-26m6 -6l-6 6 6 6"}/>}
        <rect x={x-37} y={y-22} width="74" height="44" rx="6" stroke={last?copper:jade} fill={last?copper:jade} fillOpacity=".12"/>
        <text x={x} y={y+6} textAnchor="middle">{!k||d.mode===2||d.mode===1&&!last?term:"?"}</text>
        <text x={x} y={y+(k<4?-35:50)} textAnchor="middle">{k+1}</text>
      </g>;
    })}
    <text x="220" y={lower?293:168} textAnchor="middle">Multiplications · {d.mode?d.n-1:"?"}</text>
  </g>;
}

function Trials({d}:{d:Data}){
  const dx=400/d.terms.length;
  const p=d.terms[0],q=d.terms[1],t=d.terms[2];
  return <g>
    <text x="220" y="29" textAnchor="middle">{d.triple?"Three consecutive terms · x = "+d.v:
      "Position "+d.i+" gives "+d.left+" · position "+d.j+" gives "+d.right}</text>
    {d.terms.map((val,i)=>{
      const x=20+(i+.5)*dx;
      return <g key={i} data-trial={val}>
        <text x={x} y="78" textAnchor="middle">{d.triple?d.labels[i]:d.i+i}</text>
        <rect x={x-dx*.39} y="97" width={dx*.78} height="52" rx="5" stroke={jade} fill={jade} fillOpacity=".1"/>
        <text x={x} y="130" textAnchor="middle">{val}</text>
        {i>0&&<path d={"M"+(x-dx*.58)+" 123h"+dx*.16+"m-5 -5l5 5 -5 5"} className={s.span}/>}
      </g>;
    })}
    {d.triple?<g>
      <text x="220" y="189" textAnchor="middle">Middle squared · {d.mode?q*q:"?"}</text>
      <text x="220" y="223" textAnchor="middle">Outer product · {d.mode?p*t:"?"}</text>
      <text x="220" y="259" textAnchor="middle">{d.mode===2?d.match?"Both arrows work":"No common multiplier":"Can both arrows use the same ratio?"}</text>
    </g>:<g>
      <text x="220" y="189" textAnchor="middle">Trial ratio {d.v} · {d.gap} multiplications</text>
      <text x="220" y="223" textAnchor="middle">{d.value===d.right?"Both clues met":"The second clue is missed"}</text>
      <text x="220" y="259" textAnchor="middle">{d.mode===2?"Real ratios found · "+d.ratios.length:"Try reversing the sign"}</text>
    </g>}
  </g>;
}

function Scale({d}:{d:Data}){
  const range=[...d.terms,...d.comparison,d.plan?.target??0];
  const high=Math.max(...range,0),low=Math.min(...range,0);
  const y=(v:number)=>255-159*(v-low)/(high-low);
  const step=398/d.terms.length;
  const from=d.plan?.first??1;
  return <g>
    <text x="220" y="27" textAnchor="middle">{d.plan?d.plan.title+" · "+d.plan.label+" "+from+" to "+d.plan.end:"First term "+d.a+" · ratio "+d.r}</text>
    <text x="220" y="59" textAnchor="middle">{d.plan?"Start at "+d.a+" · multiply by "+d.r:"Find the term at position "+d.n}</text>
    <path className={s.axis} d={"M16 "+y(0)+"H424"}/>
    {d.plan?.target&&<path className={s.guide} style={{stroke:copper}} d={"M16 "+y(d.plan.target)+"H424"}/>}
    {d.terms.map((v,i)=>{
      const x=21+step*(i+.5),base=y(0),z=y(v),selected=i===d.n-1;
      const colour=selected?copper:jade,half=Math.min(21,step*.32);
      const hide=d.sign&&i>0&&selected&&d.mode<2;
      return <g key={i} data-position={i+from}>
        {hide?<text x={x} y={base>170?138:209} textAnchor="middle">?</text>:<>
          <rect data-term={v} x={x-half} y={Math.min(z,base)} width={2*half} height={Math.abs(z-base)}
            stroke={colour} fill={colour} fillOpacity=".3"/>
          <circle cx={x} cy={z} r={selected?5:3} fill={colour}/>
        </>}
        {d.comparison.length>0&&<circle data-other={d.comparison[i]} cx={x} cy={y(d.comparison[i])} r="6" fill="var(--page)" stroke="currentColor" strokeWidth="2"/>}
        <text x={x} y="283" textAnchor="middle" style={{fontWeight:selected?900:500}}>{i+from}</text>
      </g>;
    })}
    <text x="220" y="318" textAnchor="middle">{d.comparison.length?"Open rings · start at 10 and add 5":d.plan?.target?"Dashed line · "+d.plan.target+" grams":
      d.plan?"Count changes from "+from:"The horizontal line marks zero"}</text>
    <text x="220" y="353" textAnchor="middle">{d.valid?(d.plan?d.plan.label+" "+d.v:"Position "+d.n)+" · "+(d.mode===2?d.value:"?"):"Outside the model"}</text>
  </g>;
}

export default function AmGeometricTermsLab({model,values,change}:ActivityProps<AmGeometricTermsModel>){
  const d=gpExperiment(model,values);
  const limits=d.count?[1,7]:d.sign?[1,8]:d.clues?[-3,3]:d.triple?[-13,12]:[0,8];
  const index=d.count?2:1,step=d.clues ? .5 : 1;
  const size=d.sign?signedPatterns.length:d.clues?ratioClues.length:d.triple?triples.length:scalePlans.length;
  const height=d.count?d.n>4?316:190:d.clues||d.triple?282:376;
  const label=d.count?"Multiply by "+d.r+" to reach position "+d.n:d.clues?"Trying ratio "+d.v+" between positions "+d.i+" and "+d.j:
    d.triple?"Test "+d.terms.join(", "):d.plan?d.plan.title+" from position "+d.plan.first:"Signed terms with ratio "+d.r;
  return <div className={s.lab}>
    <svg viewBox={"0 0 440 "+height} role="img" aria-label={label+(d.mode===2?". "+d.report:"")}>
      {d.count?<Pathway d={d}/>:d.clues||d.triple?<Trials d={d}/>:<Scale d={d}/>}
    </svg>
    <div>
      <button type="button" disabled={values[index]<=limits[0]} onClick={()=>change(index,values[index]-step)}>
        {d.clues?"Decrease ratio":d.triple?"Decrease x":"Previous position"}</button>
      <button type="button" disabled={values[index]>=limits[1]} onClick={()=>change(index,values[index]+step)}>
        {d.clues?"Increase ratio":d.triple?"Increase x":"Next position"}</button>
      {d.sign&&<button type="button" onClick={()=>change(2,1-d.w)}>Reverse sign</button>}
      {d.clues&&<button type="button" disabled={!d.v} onClick={()=>change(1,-d.v)}>Reverse trial</button>}
      {!d.count&&<button type="button" onClick={()=>change(0,d.u%size+1)}>
        {d.sign?"Next pattern":d.clues?"Next clues":d.triple?"Next triple":"Next situation"}</button>}
    </div>
    <div>{["Explore","Explain","Check rule"].map((l,i)=>
      <button key={l} type="button" aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {d.mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-geo-result={d.triple?d.match?"yes":"no":d.clues?d.ratios.length:d.valid?d.value:"outside"}>{d.report}</p>}
  </div>;
}
