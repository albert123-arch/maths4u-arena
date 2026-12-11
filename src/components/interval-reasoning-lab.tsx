"use client";

import { useContext, useId, useState, useSyncExternalStore } from "react";
import { renderToString } from "katex";
import { checkIntervalRows, checkLevelCrossings, emptyIntervalRow, intervalCases, type IntervalLabMode, type IntervalRow } from "@/lib/interval-reasoning-lab";
import { rationalValue } from "@/lib/rational-answer";
import { ActorContext, MathContent } from "./ui";
import { Button, Input, Select } from "./controls";
import { FunctionGraph } from "./function-explorer";
import styles from "./algebra-workspace.module.css";

type Draft = { index: number; stage: number; level: string; crossings: string[]; decisions: string[]; rows: IntervalRow[]; empty: boolean };
const lookup = () => () => {};
const serverDraft = () => null;
const entryLength = 35;
const formula = {
  sign: intervalCases.sign.map(c => renderToString(c.condition)),
  level: intervalCases.level.map(c => renderToString(c.condition)),
};

function fresh(mode: IntervalLabMode, index = 0): Draft {
  return { index, stage: mode === "sign" ? 1 : 0, level: "", crossings: [""],
    decisions: intervalCases[mode][index].regions.map(() => ""), rows: [{ ...emptyIntervalRow }], empty: false };
}

function read(raw: string | null, mode: IntervalLabMode): Draft {
  if (!raw || raw.length > 3500) return fresh(mode);
  try {
    const draft = JSON.parse(raw) as Draft;
    const chosen = intervalCases[mode][draft.index];
    const text = (value: unknown) => typeof value === "string" && value.length <= entryLength;
    return chosen && Number.isInteger(draft.index) && Number.isInteger(draft.stage) && draft.stage >= (mode === "sign" ? 1 : 0) && draft.stage <= 3
      && typeof draft.empty === "boolean" && text(draft.level)
      && Array.isArray(draft.crossings) && draft.crossings.length >= 1 && draft.crossings.length <= 6 && draft.crossings.every(text)
      && Array.isArray(draft.decisions) && draft.decisions.length === chosen.regions.length && draft.decisions.every(value => ["","yes","no"].includes(value))
      && Array.isArray(draft.rows) && draft.rows.length > 0 && draft.rows.length <= 5 && draft.rows.every(row =>
        ["interval","point"].includes(row.kind) && text(row.lower) && text(row.upper) &&
        typeof row.leftClosed === "boolean" && typeof row.rightClosed === "boolean") ? draft : fresh(mode);
  } catch {
    return fresh(mode);
  }
}

function decimal(text: string) {
  const value = rationalValue(text);
  return value ? Number(value.numerator) / Number(value.denominator) : undefined;
}

const ticks = (low: number, high: number, step: number) =>
  Array.from({ length: Math.floor((high-low)/step)+1 }, (_, i) => low+step*i).filter(value => value !== 0);

function Studio({ mode, storageKey }: { mode: IntervalLabMode; storageKey: string }) {
  const id = useId();
  const saved = useSyncExternalStore(lookup, () => {
    try { return sessionStorage.getItem(storageKey); }
    catch { return null; }
  }, serverDraft);
  const ready = useSyncExternalStore(lookup, () => true, () => false);
  const [edited, setEdited] = useState<Draft | null>(null);
  const [status, setStatus] = useState("");
  const [saveFailed, setSaveFailed] = useState(false);
  const draft = edited ?? read(saved, mode);
  const current = intervalCases[mode][draft.index], graph = current.graph;
  const level = decimal(draft.level);
  const visibleLine = graph && level !== undefined && level >= graph.plot.bounds[2] && level <= graph.plot.bounds[3] ? level : undefined;
  const firstStage = graph ? 0 : 1;
  function change(next: Draft) {
    setEdited(next);
    setStatus("");
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }
  function advance() {
    if (graph && draft.stage === 0) {
      const failure = checkLevelCrossings(graph, draft.level, draft.crossings);
      if (failure) { setStatus(failure); return; }
      change({ ...draft, stage: 1 });
      setStatus("Comparison line and intersection x-values checked. Now decide which regions satisfy the inequality.");
      return;
    }
    if (draft.stage === 1) {
      if (draft.decisions.some(value => !value)) { setStatus("Decide whether each region or point belongs to the solution."); return; }
      if (!current.regions.every((region,index)=>(draft.decisions[index]==="yes")===region.included)) {
        setStatus("Check the sign on each side of the boundary and test equality separately.");
        return;
      }
      change({ ...draft, stage: 2 });
      setStatus("All regions checked. Write your complete set, leaving the correct ends open or closed.");
      return;
    }
    const result = checkIntervalRows(current, draft.rows, draft.empty);
    if (result.startsWith("Correct.")) change({ ...draft, stage: 3 });
    setStatus(result);
  }
  function updateRow(index: number, patch: Partial<IntervalRow>) {
    change({ ...draft, rows: draft.rows.map((row,i)=>i===index?{ ...row,...patch }:row) });
  }
  return <section className="card stack" aria-labelledby={id}>
    <h3 id={id}>{mode==="sign"?"Build an interval union":"Place the comparison line and read the crossings"}</h3>
    <p>Check the boundary points as well as the regions between them. One isolated point can belong to a solution set. Your draft stays in this tab.</p>
    <div className={styles.field}>
      <label htmlFor={id + "-case"}>Case</label>
      <Select id={id + "-case"} value={draft.index} disabled={!ready}
        onChange={event=>change(fresh(mode,Number(event.target.value)))}>
        {intervalCases[mode].map(({ title },index)=><option key={title} value={index}>{title}</option>)}
      </Select>
    </div>
    <MathContent html={formula[mode][draft.index]} />
    {graph && <div className={styles.diagram}>
      <FunctionGraph {...graph.plot} title={visibleLine===undefined?"Cubic curve on labelled coordinate axes":"Cubic curve with your proposed comparison line and points"}
        xTicks={ticks(graph.plot.bounds[0],graph.plot.bounds[1],1)}
        yTicks={ticks(graph.plot.bounds[2],graph.plot.bounds[3],2)}
        curves={visibleLine===undefined?graph.plot.curves:[...graph.plot.curves,()=>visibleLine]}
        markers={visibleLine===undefined?undefined:draft.crossings.flatMap(value=>{
          const x=decimal(value);
          return x===undefined||!Number.isFinite(x)?[]:[[x,visibleLine]];
        })} />
    </div>}
    <form className="stack" onSubmit={event=>{event.preventDefault();advance();}}>
      {graph && <fieldset className={styles.fields} disabled={!ready || draft.stage>0}>
        <legend>Comparison line and points</legend>
        <p>{graph.approximate?"Read x-values to the nearest 0.1.":"Read the exact x-values."} Add an entry for each point where the curve meets the line.</p>
        <label className={styles.field}>Horizontal level y
          <Input value={draft.level} maxLength={entryLength} onChange={event=>change({...draft,level:event.target.value})} />
        </label>
        {draft.crossings.map((value,index)=><label className={styles.field} key={index}>Intersection {index+1} x-value
          <Input value={value} maxLength={entryLength} onChange={event=>{
            const next=event.target.value;
            change({...draft,crossings:draft.crossings.map((previous,i)=>i===index?next:previous)});
          }} />
        </label>)}
        {draft.stage===0&&<div className="row">
          <Button type="button" disabled={draft.crossings.length===6} onClick={()=>change({...draft,crossings:[...draft.crossings,""]})}>Add intersection</Button>
          <Button type="button" disabled={draft.crossings.length===1} onClick={()=>change({...draft,crossings:draft.crossings.slice(0,-1)})}>Remove last intersection</Button>
        </div>}
      </fieldset>}
      {draft.stage>=1 && <fieldset disabled={!ready || draft.stage>1}>
        <legend>Which regions and points are included?</legend>
        <table className={styles.table}>
          <thead><tr><th scope="col">Region or point</th><th scope="col">Sample x</th><th scope="col">Included?</th></tr></thead>
          <tbody>{current.regions.map(({label,sample},index)=><tr key={label}>
            <th scope="row">{label}</th><td>{sample||"The crossing"}</td>
            <td><Select aria-label={"Include "+label} value={draft.decisions[index]} onChange={event=>{
              const decision=event.target.value;
              change({...draft,decisions:draft.decisions.map((value,i)=>i===index?decision:value)});
            }}><option value="">Choose</option><option value="yes">Yes</option><option value="no">No</option></Select></td>
          </tr>)}</tbody>
        </table>
      </fieldset>}
      {draft.stage>=2 && <fieldset className="stack" disabled={!ready||draft.stage===3}>
        <legend>Write the complete solution set</legend>
        <p>Enter an interval or a single point in each row. Use -inf and inf for unbounded ends and leave those ends open.</p>
        <label><Input type="checkbox" checked={draft.empty} onChange={event=>change({...draft,empty:event.target.checked})} /> The solution set is empty</label>
        {!draft.empty && <>
          {draft.rows.map((row,index)=><fieldset key={index} className={styles.fields}>
            <legend>Set component {index+1}</legend>
            <label className={styles.field}>Component type <Select value={row.kind} onChange={event=>
              updateRow(index,{kind:event.target.value==="point"?"point":"interval"})}>
              <option value="interval">Interval</option><option value="point">Single point</option>
            </Select></label>
            <label className={styles.field}>{row.kind==="point"?"Point x-value":"Lower endpoint"}
              <Input value={row.lower} maxLength={entryLength} onChange={event=>updateRow(index,{lower:event.target.value})} />
            </label>
            {row.kind==="interval" && <>
              <label className={styles.field}>Upper endpoint
                <Input value={row.upper} maxLength={entryLength} onChange={event=>updateRow(index,{upper:event.target.value})} />
              </label>
              <label><Input type="checkbox" checked={row.leftClosed} onChange={event=>updateRow(index,{leftClosed:event.target.checked})} /> Include lower endpoint</label>
              <label><Input type="checkbox" checked={row.rightClosed} onChange={event=>updateRow(index,{rightClosed:event.target.checked})} /> Include upper endpoint</label>
            </>}
          </fieldset>)}
          <div className="row">
            <Button type="button" disabled={draft.rows.length===5} onClick={()=>change({...draft,rows:[...draft.rows,{...emptyIntervalRow}]})}>Add set component</Button>
            <Button type="button" disabled={draft.rows.length===1} onClick={()=>change({...draft,rows:draft.rows.slice(0,-1)})}>Remove last component</Button>
          </div>
        </>}
      </fieldset>}
      <p role="status">{draft.stage===3?"All steps complete. ":""}{status}{saveFailed?" This browser could not save the draft.":""}</p>
      <div className="row">
        {draft.stage<3 && <Button type="submit" variant="primary" disabled={!ready}>
          {["Check line and points","Check regions","Check solution set"][draft.stage]}
        </Button>}
        {draft.stage>firstStage&&<Button type="button" disabled={!ready} onClick={()=>change({...draft,stage:draft.stage-1})}>Edit previous step</Button>}
        <Button type="button" disabled={!ready} onClick={()=>change(fresh(mode,draft.index))}>Reset this case</Button>
      </div>
    </form>
  </section>;
}

export default function IntervalReasoningLab({ mode }: { mode: IntervalLabMode }) {
  const actor = useContext(ActorContext);
  const storageKey = "arena:0606-interval-reasoning:"+mode+":"+(actor?.id??"guest");
  return <Studio key={storageKey} mode={mode} storageKey={storageKey} />;
}
