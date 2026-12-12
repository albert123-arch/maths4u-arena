import { useState } from "react";
import { DiagramZoom } from "./diagram-zoom";
import { choose } from "@/lib/s1-counting-model";

const blue="var(--c-primary)",ink="currentColor";
function positions(model:string,n:number,values:number[]){
  const centre=model==="s1ct-outlier";
  const points=centre?[6,8,12,14,n]:[2,4,6,8,n];
  const x=(a:number)=>24+312*a/(centre?100:24);
  return <DiagramZoom><svg viewBox="0 0 360 184" role="img" fill={ink} fontSize={13}
    aria-label={"Values "+points.join(", ")+". The outlined point moves on a fixed axis."}>
    <text x="12" y="18">Move the outlined point</text>
    <path d="M24 91H336" stroke={ink}/>
    {(centre?[0,20,40,60,80,100]:[0,4,8,12,16,20,24]).map(v=><text key={v} x={x(v)} y="109" textAnchor="middle">{v}</text>)}
    {points.map((v,i)=><circle key={i} cx={x(v)} cy={i===4?44:i%2===0?62:80} r={i===4?6:4} fill={i===4?"none":blue} stroke={ink} strokeWidth={i===4?2:1}/>)}
    <path d={"M"+x(n)+" 50V91"} stroke={ink} strokeDasharray="2 3"/>
    <path d={"M"+x(values[0])+" 116v14"} stroke={blue} strokeWidth="4"/>
    <text x="12" y="145">Mean · solid mark</text>
    {centre?<><path d={"M"+x(values[1])+" 151v18"} stroke={ink} strokeDasharray="4 2" strokeWidth="3"/>
      <text x="12" y="182">Median · dashed mark</text></>:<>
      <path d={"M"+x(values[0]-values[2])+" 162h"+(26*values[2])} stroke={ink} strokeWidth="3"/>
      <text x="12" y="181">One SD either side of the mean</text>
    </>}
  </svg></DiagramZoom>;
}

function TailBars({masses}:{masses:number[]}){
  const [threshold,setThreshold]=useState(3);
  const [strict,setStrict]=useState(false);
  const start=threshold+Number(strict);
  const area=masses.slice(start).reduce((s,p)=>s+p,0);
  return <div className="stack">
    <label>Event <select value={Number(strict)} onChange={e=>setStrict(e.target.value==="1")}><option value="0">At least</option><option value="1">More than</option></select></label>
    <label>Number of successes <select value={threshold} onChange={e=>setThreshold(Number(e.target.value))}>{masses.map((_,i)=><option key={i}>{i}</option>)}</select></label>
    <DiagramZoom controlsAfter><svg viewBox="0 0 360 186" role="img" fontSize="13" fill={ink} aria-label={"Binomial distribution. Included counts "+(start>10?"none":start+" to 10")}>
      <path d="M20 18V148H350" fill="none" stroke={ink}/><text x="7" y="22">1</text><text x="7" y="151">0</text>
      {masses.map((p,i)=><g key={i}><rect x={28+i*29} width="19" height={130*p} y={148-130*p} stroke={ink} fill={i>=start?blue:"none"}/>
        <text x={37+i*29} y="166" textAnchor="middle">{i}</text>
        {i>=start&&<path d={"M"+(28+i*29)+" 174h19"} stroke={ink} strokeWidth="3"/>}</g>)}
    </svg></DiagramZoom>
    <p role="status">Underlined outcomes have total probability {Number(area.toPrecision(5))}.</p>
  </div>;
}

function Slots({n}:{n:number}) {
  const [size,setSize]=useState(4);
  const count=Number(choose(n,size));
  return <div className="stack">
    <label>Compare with a group of <select value={size} onChange={e=>setSize(Number(e.target.value))}><option>4</option><option>2</option></select></label>
    <table><caption>Different posters in numbered positions</caption>
      <thead><tr><th scope="col">Slot</th>{Array.from({length:size},(_,i)=><th key={i} scope="col">{i+1}</th>)}</tr></thead>
      <tbody><tr><th scope="row">Choices</th>{Array.from({length:size},(_,i)=><td key={i}>{Math.max(n-i,0)}</td>)}</tr></tbody>
    </table>
    <p role="status">{n<size?"There are too few posters.":count+" groups without order. Each group gives "+(size===2?2:24)+" orders, making "+count*(size===2?2:24)+" ordered displays."}</p>
    {size===2&&<p>Swap A and B. The group stays the same, but the left poster changes. The main results below still use four positions.</p>}
  </div>;
}

export function dataView(model:string,n:number,values:number[]){
  if(model==="s1ct-outlier"||model==="s1var-raw")return positions(model,n,values);
  if(model==="s1count-slots")return <Slots n={n}/>;
  if(model==="s1bg-binomial")return <TailBars masses={values}/>;
  if(model==="s1bg-geometric")return <DiagramZoom><svg viewBox="0 0 360 116" role="img" aria-label={"First success at trial "+n} fill={ink} fontSize="14">
    <text x="10" y="20">F = failure · S = first success</text>
    {Array.from({length:n},(_,i)=><g key={i}><rect x={10+i*23} y="38" width="19" height="25" fill={blue} fillOpacity={i===n-1?.3:.06} stroke={ink}/>
      <text textAnchor="middle" x={19+i*23} y="56">{i===n-1?"S":"F"}</text><text textAnchor="middle" x={19+i*23} y="83">{i+1}</text></g>)}
    <text x="10" y="107">After this trial means all {n} trials failed.</text>
  </svg></DiagramZoom>;
  if(model==="s1prob-condition")return <table><caption>Condition on a column or a row</caption><thead><tr><th scope="col">Group</th><th scope="col">B</th><th scope="col">Outside B</th><th scope="col">Total</th></tr></thead>
    <tbody><tr><th scope="row">A</th><td>18</td><td>6</td><td>24</td></tr>
    <tr><th scope="row">Outside A</th><td>{n-18}</td><td>{54-n}</td><td>36</td></tr>
    <tr><th scope="row">Total</th><td>{n}</td><td>{60-n}</td><td>60</td></tr></tbody></table>;
  if(model==="s1dist-mass"){
    const probs=[80-n,n,20];
    return <DiagramZoom><svg viewBox="0 0 360 195" role="img" fill={ink} fontSize="14" aria-label={"Probabilities in percent for 0, 2, 5 are "+probs.join(", ")}>
      <path stroke={ink} d="M23 155H342"/>
      {probs.map((p,i)=><g key={i}><rect x={50+105*i} width="50" height={p*1.45} y={155-p*1.45} fill={blue}/>
        <text x={75+105*i} y={147-p*1.45} textAnchor="middle">{p}%</text>
        <text x={75+105*i} y="179" textAnchor="middle">X = {[0,2,5][i]}</text></g>)}
    </svg></DiagramZoom>;
  }
}
