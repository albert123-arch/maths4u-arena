"use client";

import { useId } from "react";
import katex from "katex";
import { emptyProbabilityDraft, probabilityOutcomes, readProbabilityDraft, type ProbabilityDiagram, type ProbabilityDraft } from "@/lib/igcse-probability-answer";
import { Input } from "./controls";
import styles from "./probability-diagram.module.css";

export function ProbabilityText({value}:{value:string}) {
  const ratio=/^(\d+)\/(\d+)$/.exec(value);
  return ratio ? <span dangerouslySetInnerHTML={{__html:katex.renderToString(`\\frac{${ratio[1]}}{${ratio[2]}}`)}} /> : <>{value}</>;
}

export function VennCanvas({names,region}:{names:string[];region:(id:string)=>React.ReactNode}) {
  const circles=names.length===3 ? [[116,86,64],[204,86,64],[160,143,61]] : [[109,104,69],[207,104,69]];
  const positions=names.length===3 ? [[36,172],[92,79],[228,79],[160,50],[160,185],[118,133],[202,133],[160,106]]
    : [[36,172],[95,104],[221,104],[158,104]];
  return <div className={styles.venn}>
    <svg viewBox="0 0 320 216" aria-hidden="true">
      <rect x="2" y="2" width="316" height="212" rx="8" />
      {circles.map(([cx,cy,r],i)=><g key={i}><circle className={styles[`set${i}`]} {...{cx,cy,r}} />
        <text x={i===2 ? 241 : cx} y={i===2 ? 190 : cy-r-4} textAnchor="middle">{names[i]}</text></g>)}
    </svg>
    {positions.map(([x,y],i)=><div className={styles.region} key={i} style={{left:`${x/3.2}%`,top:`${y/2.16}%`}}>{region(String(i))}</div>)}
  </div>;
}

export function ProbabilityDiagramInput({diagram,value,onChange,disabled=false,describedBy}: {
  diagram:ProbabilityDiagram; value:string; onChange:(value:string)=>void; disabled?:boolean; describedBy?:string;
}) {
  const id=useId();
  const draft=readProbabilityDraft(value)??emptyProbabilityDraft;
  const outcomes=probabilityOutcomes(diagram);
  const slots=new Map(diagram.slots.map(slot=>[slot.id,slot]));
  const labels=new Map(outcomes.map(outcome=>[outcome.id,outcome.label]));
  const update=(change:Partial<ProbabilityDraft>)=>onChange(JSON.stringify({...draft,...change}));
  const toggle=(id:string)=>update({confirmed:false,selected:draft.selected.includes(id) ? draft.selected.filter(x=>x!==id) : [...draft.selected,id]});
  const outcome=(key:string, visible:React.ReactNode)=> <button type="button" className={styles.outcome} disabled={disabled}
    aria-label={`Select ${labels.get(key)}`} aria-pressed={draft.selected.includes(key)} onClick={()=>toggle(key)}>{visible}</button>;
  function entry(key:string, label?:string) {
    const slot=slots.get(key)!;
    return <div className={styles.entry}>
      {label && <label htmlFor={`${id}-${key}`}>{label}</label>}
      {slot.given!==undefined ? <span className={styles.given}><ProbabilityText value={slot.given}/></span> : <Input id={`${id}-${key}`} aria-label={slot.label}
        className={styles.input} inputMode="text" autoComplete="off" maxLength={40} disabled={disabled}
        value={draft.slots[key]??""} onChange={e=>update({slots:{...draft.slots,[key]:e.target.value}})} />}
    </div>;
  }
  return <fieldset className={styles.editor} aria-describedby={describedBy} data-probability-editor={diagram.kind}>
    <legend>Build the diagram</legend>
    <p className={styles.instruction}>{diagram.selectionLabel}.</p>
    {diagram.kind==="grid" && <table className={`${styles.table} ${styles.space}`}>
      <caption>Ordered outcomes</caption><thead><tr><th scope="col">1st / 2nd</th>{diagram.cols.map(col=><th key={col} scope="col">{col}</th>)}</tr></thead>
      <tbody>{diagram.rows.map((row,i)=><tr key={row}><th scope="row">{row}</th>{diagram.cols.map((col,j)=><td key={col}>{outcome(`${i}:${j}`,`${row},${col}`)}</td>)}</tr>)}</tbody>
    </table>}
    {diagram.kind==="tree" && <div className={styles.tree}>
      <div className={styles.treeHeading}>First outcome</div><div className={styles.treeHeading}>Second outcome</div><div className={styles.treeHeading}>Terminal path</div>
      {diagram.first.map((first,i)=><div className={styles.branchPair} key={first}>
        <div className={styles.firstBranch}>{entry(String(i),first)}</div>
        {diagram.second.map((second,j)=><div className={styles.branch} key={second}>
          {entry(String(2+2*i+j),second)}{outcome(String(2*i+j),`${first} → ${second}`)}
        </div>)}
      </div>)}
    </div>}
    {diagram.kind==="venn" && <>
      <VennCanvas names={diagram.names} region={key=>outcome(key, draft.slots[key]?.trim() || "·")} />
      <div className={styles.regionEntries}>{diagram.slots.map(slot=><div key={slot.id}>{entry(slot.id,slot.label)}</div>)}</div>
    </>}
    {diagram.kind==="table" && <table className={styles.table}>
      <caption>Counts and totals</caption><thead><tr><th scope="col">Group</th>{diagram.cols.map(col=><th key={col} scope="col">{col}</th>)}<th scope="col">Total</th></tr></thead>
      <tbody>{diagram.rows.map((row,i)=><tr key={row}><th scope="row">{row}</th>{diagram.cols.map((col,j)=>{
        const key=String((1-i)+2*(1-j));
        return <td key={col}>{entry(key)}{outcome(key,"Select")}</td>;
      })}<td>{diagram.rowTotals[i]}</td></tr>)}</tbody>
      <tfoot><tr><th scope="row">Total</th>{diagram.colTotals.map((n,i)=><td key={i}>{n}</td>)}<td>{diagram.total}</td></tr></tfoot>
    </table>}
    <div className={styles.controls}>
      <label><input type="checkbox" checked={draft.confirmed} disabled={disabled} onChange={e=>update({confirmed:e.target.checked})} />
        Confirm selection ({draft.selected.length})</label>
      <button type="button" className={styles.outcome} disabled={disabled || draft.selected.length===0} onClick={()=>update({selected:[],confirmed:false})}>Clear selection</button>
    </div>
    <label className={styles.final}>Final probability
      <Input className={styles.input} inputMode="text" autoComplete="off" maxLength={40} placeholder="Fraction, decimal or %"
        disabled={disabled} value={draft.answer} onChange={e=>update({answer:e.target.value})} />
    </label>
  </fieldset>;
}
