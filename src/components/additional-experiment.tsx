"use client";
import {useId,useState} from "react";
import katex from "katex";
import {DiagramZoom} from "./diagram-zoom";
import {InteractiveExplorer,ExplorerRange} from "./interactive-explorer";
import {acceleration,velocity,displacement,travel,output,peak,progression,type Studio} from "@/lib/additional-workshop";

const fmt=(n:number)=>Number(n.toFixed(4));
const ink="currentColor",blue="var(--c-primary)";
const models={
  motion:{title:"One clock, three graphs",question:"Predict when the particle changes direction. Move the clock through each stop. Compare distance travelled with displacement.",label:"Time (s)",formula:"s=t(t-3)^2,\\quad 0\\le t\\le4",initial:2},
  boundary:{title:"Check the edge of the interval",question:"A machine runs at setting x. Its output is f(x). Can the best setting be an endpoint? Change the upper limit b.",label:"Largest allowed setting b",formula:"f(x)=xe^{-x},\\quad 0\\le x\\le b",initial:2},
  growth:{title:"Equal increases or equal ratios?",question:"Both sequences start at 8. The first adds 4 each time. The second multiplies by 1.5. Predict when they first differ.",label:"Term number",formula:"a_n=8+4(n-1),\\quad b_n=8(1.5)^{n-1}",initial:2},
};
const tracks=[
  ["s (m)",displacement,0,4],["v (m/s)",velocity,-3,9],["a (m/s²)",acceleration,-12,12],
] as const;
const x=(t:number)=>54+69*t;
function Timeline({time}:{time:number}){
  return <svg viewBox="0 0 360 370" role="img" aria-label={"Shared clock at "+time+" seconds. Read displacement, velocity and acceleration below."} fill={ink} fontSize="13">
    {tracks.map(([label,f,low,high],j)=>{
      const y=(v:number)=>103-76*(v-low)/(high-low);
      return <g transform={"translate(0,"+j*114+")"} key={label}>
        <text x="54" y="16">{label}</text>
        <text x="43" y="31" textAnchor="end">{high}</text><text x="43" y="107" textAnchor="end">{low}</text>
        <path d={"M54 27V103H330 M54 "+y(0)+"H330"} stroke={ink} fill="none"/>
        <polyline points={Array.from({length:101},(_,i)=>x(i/25)+","+y(f(i/25))).join(" ")} fill="none" stroke={blue} strokeWidth="2"/>
        <path d={"M"+x(time)+" 23V105"} stroke={ink} strokeDasharray="4 3"/>
        <circle cx={x(time)} cy={y(f(time))} r="4.5" fill={blue} stroke={ink}/>
        <text x="330" textAnchor="end" y="16">{fmt(f(time))}</text>
      </g>;
    })}
    {[0,1,2,3,4].map(v=><text key={v} x={x(v)} y="350" textAnchor="middle">{v}</text>)}
    <text x="192" y="366" textAnchor="middle">Time in seconds</text>
  </svg>;
}
function Boundary({limit}:{limit:number}){
  const y=(v:number)=>166-355*v;
  const points=(end:number)=>Array.from({length:101},(_,i)=>x(i*end/100)+","+y(output(i*end/100))).join(" ");
  return <svg viewBox="0 0 360 217" fill={ink} role="img" aria-label={"Allowed settings from zero to "+limit+". The circle marks the maximum."} fontSize="13">
    <rect x={54} y="24" width={69*limit} height={142} fill={blue} opacity=".1"/>
    <path stroke={ink} d="M54 24V166H330" fill="none"/>
    <text x="44" y="30" textAnchor="end">0.4</text>
    <polyline points={points(4)} fill="none" stroke={ink} strokeDasharray="4 4"/>
    <polyline points={points(limit)} fill="none" stroke={blue} strokeWidth="3"/>
    <path d={"M"+x(limit)+" 24V166"} stroke={ink}/>
    <text x={x(limit)} y="17" textAnchor="middle">b</text>
    <circle cx={x(peak(limit))} cy={y(output(peak(limit)))} r="5" fill={blue} stroke={ink}/>
    {[0,1,2,3,4].map(v=><text key={v} x={x(v)} y="185" textAnchor="middle">{v}</text>)}
    <text x="192" y="210" textAnchor="middle">Setting · shaded range allowed</text>
  </svg>;
}
export default function AdditionalExperiment({mode}:{mode:Studio}){
  const spec=models[mode],id=useId(),growth=mode==="growth",motion=mode==="motion";
  const [raw,setRaw]=useState(String(spec.initial));
  const value=Number(raw),min=growth?1:0,max=growth?8:4,step=growth?1:.1;
  const valid=raw.trim()!==""&&value>=min&&value<=max&&Number.isInteger(value*(growth?1:10));
  return <InteractiveExplorer model={"additional-"+mode} title={spec.title} introduction={<>
    <p>{spec.question}</p><div className="math-content" dangerouslySetInnerHTML={{__html:katex.renderToString(spec.formula,{displayMode:true})}}/></>}
    controls={<ExplorerRange id={id} parameter="value" label={spec.label} value={raw} min={min} max={max} step={step} onChange={(_,v)=>setRaw(v)}/>}
    onReset={()=>setRaw(String(spec.initial))}
    diagram={valid && (growth?<table><caption>Compare the terms</caption><thead><tr><th scope="col">Term</th><th scope="col">Add 4</th><th scope="col">Multiply by 1.5</th></tr></thead>
      <tbody>{Array.from({length:value},(_,i)=>{const pair=progression(i+1);return <tr key={i}><th scope="row">{i+1}</th><td>{pair.arithmetic}</td><td>{pair.geometric}</td></tr>})}</tbody></table>
      :<DiagramZoom controlsAfter>{motion?<Timeline time={value}/>:<Boundary limit={value}/>}</DiagramZoom>)}
    results={<div role="status">{!valid?<p>Use values from {min} to {max} in steps of {step}.</p>:motion?<><p>Displacement from the start · {fmt(displacement(value))} m. Distance travelled · {fmt(travel(value))} m.</p>
      <p>{velocity(value)===0?"At rest. Check the sign on each side of this time.":velocity(value)>0?"Moving in the positive direction.":"Moving in the negative direction."}</p></>:growth?<p>Geometric minus arithmetic at position {value} is {fmt(progression(value).geometric-progression(value).arithmetic)}.</p>
      :<p>Maximum output ≈ {fmt(output(peak(value)))} at x = {peak(value)}. {value<=1?"The upper endpoint is best.":"The maximum is inside the interval."}</p>}</div>}
    prompt={motion?"At t = 3 the particle is back at its starting point. How far has it travelled?":growth?"Which update rule gives a constant difference?":"The derivative changes sign at 1. Is that point always allowed?"}/>;
}
