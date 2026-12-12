"use client";

import { useState } from "react";
import { probabilityFraction as fraction, twoDrawModel, type ProbabilityModel } from "@/lib/igcse-probability-model";
import { Button } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import { ProbabilityText, VennCanvas } from "./probability-diagram-input";
import styles from "./probability-diagram.module.css";

function Slider({label,value,min=0,max,onChange}: {label:string;value:number;min?:number;max:number;onChange:(value:number)=>void}) {
  return <label>{label} <strong>{value}</strong><input aria-label={label} type="range" min={min} max={max} value={value} onChange={e=>onChange(+e.target.value)} /></label>;
}

function SingleEvent() {
  const [red,setRed]=useState(4);
  return <><Slider label="Red tokens out of ten" value={red} max={10} onChange={setRed} />
    <progress value={red} max={10} aria-label="Red share" />
    <p role="status">Red <ProbabilityText value={fraction(red,10)}/> · Not red <ProbabilityText value={fraction(10-red,10)}/>. The two probabilities add to 1.</p></>;
}

function FrequencyComparison({ chance, trials, hits }: { chance: number; trials: number; hits: number }) {
  const left = 92, length = 296;
  const observed = trials ? hits / trials : undefined;
  return <div style={{ maxWidth: 420 }}><DiagramZoom>
    <svg viewBox="0 0 420 146" width="420" height="146" role="img" data-frequency-comparison
      aria-label={`Theoretical probability ${chance} per cent. ${trials ? `Observed: ${hits} successes in ${trials} trials.` : "No trials yet."}`}
      style={{ width: "100%", height: "auto", display: "block" }}>
      <rect width="420" height="146" rx="5" fill="#f8fbfe" />
      <g fontFamily="system-ui, sans-serif" fontSize="15" fill="#173650">
        <text x="12" y="42">Theory</text>
        <text x="12" y="81">Observed</text>
        <rect x={left} y="23" width={length} height="24" fill="white" />
        <rect x={left} y="62" width={length} height="24" fill="white" />
        <rect x={left} y="23" width={length * chance / 100} height="24" fill="#9ccded" />
        {observed === undefined ? <text x={left + 11} y="80">Run a batch to compare</text>
          : <rect x={left} y="62" width={length * observed} height="24" fill="#f6d487" />}
        <rect x={left} y="23" width={length} height="24" fill="none" stroke="#225778" strokeWidth="2" />
        <rect x={left} y="62" width={length} height="24" fill="none" stroke="#225778" strokeWidth="2" strokeDasharray="6 4" />
        <line x1={left} y1="107" x2={left + length} y2="107" stroke="#225778" strokeWidth="2" />
        {[0, .25, .5, .75, 1].map(tick => {
          const x = left + length * tick;
          return <g key={tick} textAnchor="middle">
            <line x1={x} y1="103" x2={x} y2="112" stroke="#225778" />
            <text x={x} y="133">{tick}</text>
          </g>;
        })}
      </g>
    </svg>
  </DiagramZoom></div>;
}

function Frequency({school}: {school: boolean}) {
  const [chance,setChance]=useState(40);
  const [prediction,predict]=useState("");
  const empty={n:0,hits:0,batch:0,successes:0};
  const [{n,hits,batch,successes},setTally]=useState(empty);
  function reset(){setTally(empty);predict("");}
  function run(batch:number) {
    const successes=Array.from({length:batch},()=>Math.random()<chance/100).filter(Boolean).length;
    setTally(previous=>({n:previous.n+batch,hits:previous.hits+successes,batch,successes}));
  }
  return <>{school && <p>Imagine a spinner with 100 equal sectors. Choose how many are winning sectors. Changing the wheel starts a new experiment.</p>}
    <Slider label="Theoretical success chance (%)" value={chance} max={100} onChange={value=>{setChance(value);reset();}} />
    {school && <label>Must a longer run get closer to the prediction? <select disabled={n>0} value={prediction} onChange={e=>predict(e.target.value)}>
      <option value="">Predict first</option><option>Always</option><option>Not always</option></select></label>}
    <div className={styles.simulation}>{[10,100,1000].map(n=><Button key={n} disabled={school && !prediction} onClick={()=>run(n)}>{school?"Add":"Run"} {n}</Button>)}
      <Button onClick={reset}>Reset</Button></div>
    {school && n>0 && <p>Last batch · {successes} successes in {batch} trials. {n>batch && "Compare this batch with the combined count below. A longer run can move away from the prediction by chance."}</p>}
    <FrequencyComparison chance={chance} trials={n} hits={hits} />
    <p role="status">Trials {n} · Successes {hits} · Observed <ProbabilityText value={n ? fraction(hits,n) : "—"}/> · Expected successes {n*chance/100}</p></>;
}

function SampleSpace() {
  const faces=[1,2,3,4], [threshold,setThreshold]=useState(6);
  const good=faces.flatMap(row=>faces.map(col=>row+col)).filter(total=>total>=threshold).length;
  return <><Slider label="Minimum total" value={threshold} min={2} max={9} onChange={setThreshold} />
    <table className={styles.table}><caption>Ordered pair and its sum</caption><thead><tr><th scope="col">1st / 2nd</th>
      {faces.map(n=><th scope="col" key={n}>{n}</th>)}</tr></thead>
      <tbody>{faces.map(row=><tr key={row}><th scope="row">{row}</th>{faces.map(col=><td key={col}
        className={row+col>=threshold?styles.highlight:undefined}>{row+col}</td>)}</tr>)}</tbody></table>
    <p role="status">{good} of 16 ordered outcomes qualify. Probability <ProbabilityText value={fraction(good,16)}/>.</p></>;
}

function VennModel({three,conditional}:{three:boolean;conditional:boolean}) {
  const [onlyA,setOnlyA]=useState(5),[overlap,setOverlap]=useState(4),[condition,setCondition]=useState("union");
  const counts=three?[2,onlyA,5,overlap,4,3,1,2]:[6,onlyA,8,overlap];
  const ids=counts.map((_,i)=>i);
  const eligible=ids.filter(i=>conditional ? (condition==="outside" ? !(i&1) : !!(i&1))
    : condition==="overlap" ? (i&3)===3 : i>0);
  const target=conditional ? eligible.filter(i=>i&2) : eligible;
  const total=(items:number[])=>items.reduce((sum,i)=>sum+counts[i],0);
  return <><Slider label="A only" value={onlyA} max={12} onChange={setOnlyA} />
    <Slider label={three?"A and B only":"In both sets"} value={overlap} max={12} onChange={setOverlap} />
    <label>{conditional?"Known group":"Event"} <select value={condition} onChange={e=>setCondition(e.target.value)}>
      {conditional ? <><option value="union">In A</option><option value="outside">Outside A</option></>
      : <><option value="union">At least one set</option><option value="overlap">Both A and B</option></>}
    </select></label>
    <VennCanvas names={three?["A","B","C"]:["A","B"]} region={id=><span className={eligible.includes(+id)?styles.highlight:undefined}>{counts[+id]}</span>} />
    <p role="status">{conditional?"In B within the group":"Favourable count"} {total(target)} · {conditional?"Known group":"Population"} {total(conditional?eligible:ids)}.
      Probability <ProbabilityText value={fraction(total(target),total(conditional?eligible:ids))}/>.</p></>;
}

function TreeModel({replacement,conditional}:{replacement:boolean;conditional:boolean}) {
  const [red,setRed]=useState(3),[event,setEvent]=useState(false);
  const tree=twoDrawModel(red,5,replacement), names=["Red → Red","Red → Blue","Blue → Red","Blue → Blue"];
  const indices=conditional ? (event?[2,3]:[0,2]) : (event?[1,2]:[0,3]);
  const weights=indices.map(i=>tree.weights[i]);
  const sum=weights[0]+weights[1];
  return <><Slider label="Red counters (with five blue)" min={0} max={10} value={red} onChange={setRed} />
    <label>{conditional?"Known group":"Event"} <select value={event?"other":"first"} onChange={e=>setEvent(e.target.value==="other")}>
      {conditional ? <><option value="first">Second red</option><option value="other">First blue</option></>
      : <><option value="first">Same colour</option><option value="other">Different colours</option></>}
    </select></label>
    <table className={styles.table}><caption>{replacement?"With replacement":"Without replacement"}</caption>
      <thead><tr>{["Terminal path","First branch","Second branch","Path probability"].map(label=><th scope="col" key={label}>{label}</th>)}</tr></thead>
      <tbody>{names.map((name,i)=><tr key={name} className={indices.includes(i)?styles.highlight:undefined}><th scope="row">{name}</th>
        <td><ProbabilityText value={tree.first[i>>1]}/></td><td><ProbabilityText value={i<2 && !red && !replacement ? "—" : tree.second[i]}/></td>
        <td><ProbabilityText value={fraction(tree.weights[i],tree.total)}/></td></tr>)}</tbody></table>
    <p role="status">{conditional ? <>Known group probability <ProbabilityText value={fraction(sum,tree.total)}/>. {event?"Second red given first blue":"First red given second red"} <ProbabilityText value={fraction(weights[0],sum)}/>.</>
      : <>Probability <ProbabilityText value={fraction(sum,tree.total)}/>. Multiply along a path, then add the selected path probabilities.</>}</p></>;
}

export default function IgcseProbabilityExplorer({model,title,id}:{model:ProbabilityModel;title:string;id?:string}) {
  const demos={"single-events":<SingleEvent/>,"relative-frequency":<Frequency school={id==="s7-many-trials"}/>,"sample-spaces":<SampleSpace/>,
    "two-set-venn":<VennModel three={false} conditional={false}/>,"extended-venn":<VennModel three conditional={false}/>,
    "conditional-groups":<VennModel three={false} conditional/>,"trees-with-replacement":<TreeModel replacement conditional={false}/>,
    "trees-without-replacement":<TreeModel replacement={false} conditional={false}/>,"conditional-trees":<TreeModel replacement={false} conditional/>};
  return <section className={styles.explorer} data-probability-model={model}><h3>{title}</h3>{demos[model]}</section>;
}
