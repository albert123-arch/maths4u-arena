"use client";

import { useId, useState } from "react";
import katex from "katex";
import { furtherLab, type FurtherLabId } from "@/lib/further-lab-model";
import { FurtherStatisticsDiagram, hasStatisticsDiagram } from "./further-statistics-diagram";
import { PgfTwoTrials } from "./pgf-two-trials";
import { Button } from "./controls";
import { InteractiveExplorer, ExplorerRange } from "./interactive-explorer";
import { displayLabValue, FurtherLabPlot } from "./further-lab-plot";

export default function FurtherLabExplorer({ model }: { model: FurtherLabId }) {
  const lab = furtherLab(model), id = useId();
  const initial = () => Object.fromEntries(lab.controls.map(control => [control.key,String(control.initial)]));
  const [entries, setEntries] = useState(initial);
  const [revealed, setRevealed] = useState(false);
  const values = Object.fromEntries(lab.controls.map(control => {
    const value = entries[control.key]?.trim();
    const parsed = value ? Number(value) : NaN;
    const step = control.step ?? 1;
    const accepted = Number.isFinite(parsed) && parsed>=control.min && parsed<=control.max
      && Math.abs((parsed-control.min)/step-Math.round((parsed-control.min)/step))<1e-9;
    return [control.key,accepted ? parsed : control.initial];
  }));
  const invalid = lab.controls.some(control => !entries[control.key]?.trim() || Number(entries[control.key])!==values[control.key]);
  const result = revealed && !invalid ? lab.evaluate(values) : undefined;

  return <div data-further-lab={model}><InteractiveExplorer model={"further-"+model} title={lab.title}
    introduction={<>{model==="pgf" && <PgfTwoTrials/>}<p>{lab.prompt}</p></>} controls={lab.controls.map(control => <ExplorerRange key={control.key}
      id={id+"-"+control.key} parameter={control.key} label={control.label} min={control.min} max={control.max}
      step={control.step ?? 1} value={entries[control.key]} onChange={(key,value)=>setEntries(previous=>({...previous,[key]:value}))} />)}
    onReset={()=>{setEntries(initial());setRevealed(false);}} diagram={result && hasStatisticsDiagram(model) ? <FurtherStatisticsDiagram model={model} values={values} rows={result.table.rows} /> : result?.plot && <FurtherLabPlot plot={result.plot} />}
    results={<div className="stack">
      {invalid && <p role="status">Choose values within the displayed bounds and step sizes.</p>}
      {!revealed && <div><Button type="button" disabled={invalid} onClick={()=>setRevealed(true)}>Check my prediction</Button></div>}
      {result && <>
        {result.formula && <div className="math-content" dangerouslySetInnerHTML={{__html:katex.renderToString(result.formula,{displayMode:true,
          trust:false,throwOnError:false,maxExpand:1000,maxSize:20})}} />}
        <div className="table-wrap"><table aria-label="Mathematical results"><thead><tr>{result.table.headers.map(header=><th key={header} scope="col">{header}</th>)}</tr></thead>
          <tbody>{result.table.rows.map((row,i)=><tr key={i}>{row.map((value,j)=>j===0
            ? <th key={j} scope="row">{displayLabValue(value)}</th> : <td key={j}>{displayLabValue(value)}</td>)}</tr>)}</tbody></table></div>
        {result.explanation && <p>{result.explanation}</p>}
      </>}
    </div>} /></div>;
}
