"use client";

import { useState, useSyncExternalStore } from "react";
import { bandLabel, bands, changedTimes, later, laterChange, sample, teams, times, weekTable } from "@/lib/stage7-puzzle-data";
import type { StudyCheck } from "@/lib/study-lesson-model";
import { Button, Input, Select } from "./controls";
import { FrequencyChart, Poster, TimePlot } from "./stage-seven-puzzle-charts";
import styles from "./stage-seven-puzzle.module.css";

type Part = Extract<StudyCheck["workspace"], {kind:"puzzle"}>["part"];
type Props = {
  part: Part; values: Record<string,string>; change: (key:string,value:string)=>void;
  disabled: boolean; participant?: string; correct: boolean;
  activate: (ready:boolean)=>void;
};
const subscribe = () => () => {};
const predictions = ["Team A", "Team B", "A tie", "Too early to tell"];

function RawTimes({ data = times }: { data?: typeof times }) {
  return <table><caption>Finish times in seconds</caption><tbody>
    {teams.map(team => <tr key={team}><th scope="row">Team {team}</th><td>{data[team].join(", ")}</td></tr>)}
  </tbody></table>;
}

function Sampling({ saved, storage }: {saved:string;storage?:string}) {
  const [prediction,setPrediction] = useState("");
  const [size,setSize] = useState(3);
  const [fast,setFast] = useState(false);
  const [seen,setSeen] = useState(false);
  const value = prediction || saved;
  return <>
    <label>My prediction
      <Select value={value} onChange={e => {
        setPrediction(e.target.value);
        try { if (storage) localStorage.setItem(storage,e.target.value); } catch { /* Paper is also available. */ }
      }}>
        <option value="">Choose a prediction</option>
        {predictions.map(p => <option key={p}>{p}</option>)}
      </Select>
    </label>
    <p>Write your question and reason on paper. Decide how to record one result. Your prediction is ungraded.</p>
    {!seen ? <Button type="button" disabled={!value} onClick={()=>setSeen(true)}>Explore samples</Button> : <>
      <p>Start with three random names. Increase the sample to six. Then keep six and compare the first finishers.</p>
      <div className={styles.controls}>
        <label>Players per team<Select value={size} onChange={e=>setSize(Number(e.target.value))}>
          <option value={3}>3 players</option><option value={6}>6 players</option></Select></label>
        <label>Selection<Select value={fast ? "first" : "random"} onChange={e=>setFast(e.target.value==="first")}>
          <option value="random">Random names</option><option value="first">First finishers</option></Select></label>
      </div>
      <RawTimes data={{A:sample("A",size,fast),B:sample("B",size,fast)}} />
      <p>Who could be missed? The rest of the investigation uses six random names per team.</p>
    </>}
  </>;
}

function Builder({part,values,change,disabled,correct,activate}:Props) {
  const chart = part==="chart";
  const [kind,setKind] = useState("");
  const [step,setStep] = useState(1);
  const read = (team:string) => bands.map((_,i) => {
    const raw = values[team+i] ?? "";
    return /^[0-6]$/.test(raw) ? Number(raw) : 0;
  });
  const data = {A:read("A"),B:read("B")};
  const total = (row:number[]) => row.reduce((a,b)=>a+b,0);
  const input = (team:string,i:number) => <Input aria-label={`Team ${team}, ${bandLabel(bands[i])} seconds`}
    type="text" inputMode="numeric" autoComplete="off" readOnly={disabled} maxLength={1}
    value={values[team+i]??""} onChange={event=>{
      if (/^[0-6]$|^$/.test(event.target.value)) change(team+i,event.target.value);
    }} />;
  return <>
    <RawTimes />
    {chart && <>
      <label>Chart type<Select disabled={disabled} value={kind} onChange={e=>{setKind(e.target.value);activate(!!e.target.value);}}>
        <option value="">Choose a chart</option>
        <option value="bars">Paired bars</option>
        <option value="dots">Pictogram</option>
      </Select></label>
      <p>On paper, use one scale for both teams. Label the time bands in seconds and add a key. Enter your counts below to check your drawing.</p>
    </>}
    {(!chart || kind) && <>
      {chart && <>
        <label>Players per grid step<Select value={step} onChange={e=>setStep(Number(e.target.value))}>
          <option value={1}>1 player</option><option value={2}>2 players</option></Select></label>
      </>}
      <div className={chart ? styles.builder : undefined}>
      {chart && <FrequencyChart data={data} dots={kind==="dots"} step={step} />}
      <table className={styles.entries}>
        <caption>{chart ? "Set each height or symbol count" : "Frequency by team and time"}</caption>
        <thead><tr><th scope="col">Time (s)</th><th scope="col">A</th><th scope="col">B</th><th scope="col">Total</th></tr></thead>
        <tbody>{bands.map((n,i)=><tr key={n}>
          <th scope="row">{bandLabel(n)}</th>
          {teams.map(team=><td key={team}>{input(team,i)}</td>)}
          <td>{data.A[i]+data.B[i]}</td>
        </tr>)}</tbody>
        <tfoot><tr><th scope="row">Total</th><td>{total(data.A)}</td><td>{total(data.B)}</td><td>{total(data.A)+total(data.B)}</td></tr></tfoot>
      </table>
      </div>
    </>}
    {!chart && correct && <>
      <p>Now sort the same players by team and whether they finished before 25 seconds. Where does exactly 25 go?</p>
      <details><summary>Check the Carroll diagram</summary>
        <table><caption>Each player belongs in one cell</caption>
          <thead><tr><th>Team</th><th>Under 25 s</th><th>25 s or more</th></tr></thead>
          <tbody>{teams.map(team=><tr key={team}><th scope="row">{team}</th>
            <td>{times[team].filter(n=>n<25).join(", ")}</td><td>{times[team].filter(n=>n>=25).join(", ")}</td></tr>)}</tbody>
        </table>
      </details>
    </>}
  </>;
}

function ScaleCheck({values,change,disabled}:Props) {
  const baseline = values.axis === "0" ? 0 : 25;
  return <>
    <Poster baseline={baseline} />
    <label>Start the bar scale at
      <Select disabled={disabled} value={values.axis ?? ""} onChange={event=>change("axis",event.target.value)}>
        <option value="">Choose a starting value</option>
        <option value={25}>25 seconds</option><option value={0}>0 seconds</option>
      </Select>
    </label>
    <h4>Every finish · one dot per player</h4>
    <TimePlot data={times} />
    <p>Which display tells you more about a typical player? Suggest one way to improve the sample before making a claim about the school.</p>
  </>;
}

function Compare({part,values,disabled,change,correct,activate}:Props) {
  const after = part === "outlier";
  const [altered,setAltered] = useState(false);
  const [measure,setMeasure] = useState("");
  const [decision,setDecision] = useState("");
  const [sorted,setSorted] = useState(false);
  const data = altered ? { ...times,A:changedTimes } : times;
  const order = (row:number[])=>[...row].sort((a,b)=>a-b);
  return <>
    {after && <Button type="button" disabled={disabled} aria-pressed={altered} onClick={()=>{setAltered(!altered);activate(!altered);}}>
      {altered ? "Compare with 35 seconds" : "Replace 35 with 95 seconds"}</Button>}
    <TimePlot data={data} wide={after} />
    <RawTimes data={sorted ? {A:order(data.A), B:order(data.B)} : data} />
    <Button type="button" aria-pressed={sorted} onClick={()=>setSorted(!sorted)}>{sorted ? "Original order" : "Check my ordering"}</Button>
    {(!after || altered) && <>
      <table className={styles.entries}><caption>All three values in seconds</caption>
        <thead><tr><th>Measure</th><th>Team A</th><th>Team B</th></tr></thead>
        <tbody>{["mean","median","range"].map((stat,i)=><tr key={stat}>
          <th scope="row">{["Mean","Median","Range"][i]}</th>
          {teams.map(team=><td key={team}>{after && team==="B" ? "Unchanged" :
            <Input inputMode="decimal" aria-label={`Team ${team} ${stat} in seconds`} value={values[team+stat]??""}
              autoComplete="off" maxLength={12} readOnly={disabled} onChange={event=>change(team+stat,event.target.value)} />}</td>)}
        </tr>)}</tbody>
      </table>
      <div className={styles.controls}>
        <label>My measure<Select value={measure} onChange={event=>setMeasure(event.target.value)}>
          <option value="">Choose</option><option>Mean</option><option>Median</option><option>Another measure</option>
        </Select></label>
        <label>Usually faster<Select value={decision} onChange={event=>setDecision(event.target.value)}>
          <option value="">Choose</option>{predictions.map(p=><option key={p}>{p}</option>)}
        </Select></label>
      </div>
      <p>{measure && decision && <strong>{measure} · {decision}. </strong>}Give a number to support your decision. Which team is more consistent? Explain why this sample cannot represent everyone at school.</p>
      <p>Only the numbers are checked automatically. Discuss your conclusion with a partner.</p>
      {correct && <p>{after ? "Did you change your decision or your measure? Explain why." : "Write down your decision before changing a result."}</p>}
    </>}
  </>;
}

export function PuzzleWorkspace(props:Props) {
  const {part,participant} = props;
  const storage = participant ? "maths4u.s7.puzzle.prediction.v1."+participant : undefined;
  const prediction = useSyncExternalStore(subscribe, () => {
    try {
      const value = storage && localStorage.getItem(storage);
      return value && predictions.includes(value) ? value : "";
    } catch { return ""; }
  }, () => "");
  return <div className={styles.workspace}>
    {["scale","compare","outlier"].includes(part) && prediction && <p>My prediction in 8.1 · <strong>{prediction}</strong></p>}
    {part==="plan" && <Sampling storage={storage} saved={prediction} />}
    {(part==="table" || part==="chart") && <Builder {...props} />}
    {part==="scale" && <ScaleCheck {...props} />}
    {(part==="compare" || part==="outlier") && <Compare {...props} />}
    {part==="frequency" && <table><caption>Times at the puzzle club</caption>
      <thead><tr><th>Time (s)</th><th>Players</th></tr></thead>
      <tbody>{weekTable.map(([t,n])=><tr key={t}><th scope="row">{t}</th><td>{n}</td></tr>)}</tbody>
    </table>}
    {part==="rethink" && <table><caption>Club times in seconds</caption><tbody>
      <tr><th scope="row">Before</th><td>{later.join(", ")}</td></tr>
      <tr><th scope="row">After</th><td>{laterChange.join(", ")}</td></tr>
    </tbody></table>}
  </div>;
}
