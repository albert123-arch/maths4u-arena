"use client";

import { useState, type ReactNode } from "react";
import type { Experiment } from "@/lib/measurement-index";
import type { Projection } from "@/lib/measurement-geometry";
import { initialCase, observation, setups } from "@/lib/measurement-labs";
import { MeasureDrawing, initialView } from "./measurement-drawing";
import { Button, Select } from "./controls";
import { LessonFormula as M } from "./lesson-formula";
import styles from "./lesson-formats.module.css";
import panel from "./measurement.module.css";

const views:Projection[]=["Rotate","Front","Side","Top","Below"];

// State belongs to the lesson, so the same experiment survives step and format changes.
export function useMeasurementLab(topic:Experiment, explanation?:ReactNode) {
  const [index,choose]=useState(initialCase(topic));
  const [length,resize]=useState(5);
  const [orientation,orient]=useState(initialView);
  const [saved,save]=useState<ReturnType<typeof observation>[]>([]);
  const {view,angle,fold,tip}=orientation;
  const {label,options,headings,spatial}=setups[topic];
  const current=observation(topic,index,length);
  const recorded=saved.some(row=>row.name===current.name);
  const rows=recorded?saved:[...saved,current];
  const rotate=spatial && !(topic==="units"&&index!==2);
  const net=topic==="prism-surface";
  function reset() {
    choose(initialCase(topic));
    resize(5);
    orient(initialView);
    save([]);
  }
  return <div className={styles.columns}>
    <figure className={styles.figure}>
      <MeasureDrawing topic={topic} index={index} length={length} orientation={rotate?orientation:initialView}/>
      {rotate&&<>
        <div className={styles.actions}>
          <label>View{" "}
            <Select value={view} onChange={e=>orient({...orientation,view:e.target.value as Projection})}>
              {views.map(v=><option key={v}>{v}</option>)}
            </Select>
          </label>
          <Button onClick={()=>orient({...orientation,angle:initialView.angle,view:"Rotate"})}>Reset view</Button>
        </div>
        {view==="Rotate"&&<label>Rotate view · {angle}°
          <input type="range" min="-180" max="180" step="2" value={angle} onChange={e=>orient({...orientation,angle:+e.target.value})}/>
        </label>}
      </>}
    </figure>
    <div className={styles.stack+" "+styles.measurements}>
      {options.length>4 ? <label>{label}
        <Select value={index} onChange={e=>choose(+e.target.value)}>
          {options.map((text,i)=><option value={i} key={text}>{text}</option>)}
        </Select>
      </label> : <div role="group" aria-label={label}>
        <strong>{label}</strong>
        <div className={styles.actions}>{options.map((text,i)=>
          <Button key={text} aria-pressed={index===i} onClick={()=>choose(i)}>{text}</Button>)}</div>
      </div>}
      {topic==="prisms"&&<label>Length · {length} cm (2–12 cm)
        <input type="range" min="2" max="12" value={length} onChange={e=>resize(+e.target.value)}/>
      </label>}
      {net&&<div className={styles.actions}>{["Open net","Half fold","Close prism"].map((text,j)=>
        <Button key={text} aria-pressed={fold===j/2} onClick={()=>orient({...initialView,view:j===0?"Top":"Rotate",fold:j/2})}>{text}</Button>)}</div>}
      {topic==="frustum"&&<Button aria-pressed={tip} onClick={()=>orient({...orientation,tip:!tip})}>
        {tip?"Remove tip":"Restore tip"}
      </Button>}
      <div className={styles.actions}>
        <Button variant="primary" disabled={recorded} onClick={()=>save([...saved.slice(-1),current])}>Record</Button>
        <Button variant="text" onClick={reset}>Reset model</Button>
      </div>
      <table className={styles.table+" "+panel.results} aria-live="polite">
        <caption>Current case and last two records</caption>
        <thead><tr><th scope="col">Case</th>{headings.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map(row=><tr key={row.name} aria-current={row.name===current.name}>
          <th scope="row">{row.name===current.name?"Now · ":""}{row.name}</th>
          <td><M tex={row.a}/></td><td><M tex={row.b}/></td>
        </tr>)}</tbody>
      </table>
      {explanation}
    </div>
  </div>;
}
