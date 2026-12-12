"use client";

import { useId, useState } from "react";
import katex from "katex";
import { mensurationControls, mensurationModels, type MensurationModel } from "@/lib/igcse-mensuration-model";
import { Button, Input, Select } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import styles from "./number-types-explorer.module.css";

type LabResult = ReturnType<(typeof mensurationModels)[MensurationModel]["evaluate"]>;
const ink = "#19364b", fill = "#d9eeef", guide = "#087374";

function Schematic({ description, shapes }: { description: string; shapes: LabResult["shapes"] }) {
  return <div style={{ maxWidth:420 }}><DiagramZoom>
    <svg viewBox="0 0 420 242" width="420" height="242" role="img" aria-label={description} data-mensuration-figure
      style={{ width:"100%", height:"auto", display:"block" }}>
      <rect width="420" height="242" rx="5" fill="#fff" />
      <g stroke={ink} strokeWidth="2" fill={fill}>
        {shapes.map((shape, i) => {
          switch (shape.kind) {
            case "line": return <line key={i} x1={shape.x} y1={shape.y} x2={shape.endX} y2={shape.endY}
              stroke={shape.guide ? guide : ink} strokeDasharray={shape.guide ? "5 4" : undefined} />;
            case "text": return <text key={i} x={shape.x} y={shape.y} stroke="none" fill={ink}
              fontFamily="system-ui, sans-serif" fontSize="15" textAnchor="middle">{shape.value}</text>;
            case "polygon": return <polygon key={i} points={shape.points} fill={shape.highlight ? "#f6d487" : undefined} />;
            case "rectangle": return <rect key={i} x={shape.x} y={shape.y} width={shape.width} height={shape.height} />;
            case "ellipse": return <ellipse key={i} cx={shape.x} cy={shape.y} rx={shape.rx} ry={shape.ry}
              fill={shape.outline ? "none" : fill} />;
            case "path": return <path key={i} d={shape.d} />;
          }
        })}
      </g>
    </svg>
  </DiagramZoom></div>;
}

function resultMath({ amount, unit, pi }: LabResult["results"][number]) {
  const number = String(Number(amount.toPrecision(6)));
  const units = unit?.replace("²","^2").replace("³","^3").match(/^([a-z]+)(\^[23])?$/i);
  return katex.renderToString(number+(pi && amount ? "\\pi" : "")+
    (units ? "\\,\\mathrm{"+units[1]+"}"+(units[2] ?? "") : ""));
}

export default function IgcseMensurationExplorer({ title, model, core }: { title: string; model: MensurationModel; core: boolean }) {
  const heading = useId(), resultId = useId(), spec = mensurationModels[model], controls = mensurationControls(model,core);
  const [values,setValues] = useState(() => Object.fromEntries(controls.map(control => [control.key,control.initial])));
  const [revealed,setRevealed] = useState(false);
  const { shapes,results } = spec.evaluate(values);
  function change(key: string, selected: string) {
    setValues(previous => ({...previous,[key]:Number(selected)}));
    setRevealed(false);
  }
  return <section className={"card "+styles.explorer} aria-labelledby={heading} data-mensuration-lab={model}>
    <h3 id={heading}>{title}</h3>
    <p>{spec.ask}</p>
    <div className={styles.controls}>
      {controls.map(control => <label key={control.key}>
        <span>{control.label} {"min" in control && <output>{values[control.key]}</output>}</span>
        {"options" in control
          ? <Select value={values[control.key]} onChange={event=>change(control.key,event.target.value)}>
              {control.options.map(([key,option])=><option key={key} value={key}>{option}</option>)}
            </Select>
          : <Input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]}
              aria-label={control.label} onChange={event=>change(control.key,event.target.value)} />}
      </label>)}
    </div>
    <Schematic description={spec.figure} shapes={shapes} />
    <div><Button type="button" aria-expanded={revealed} aria-controls={resultId} onClick={()=>setRevealed(previous=>!previous)}>
      {revealed ? "Hide calculations" : "Reveal calculations"}
    </Button></div>
    <div id={resultId} aria-live="polite">
      {revealed && <div data-mensuration-results>
        <p>{spec.explain}</p>
        <dl className={styles.results}>{results.map(result=><div key={result.label}>
          <dt>{result.label}</dt>
          <dd dangerouslySetInnerHTML={{ __html:resultMath(result) }} />
        </div>)}</dl>
      </div>}
    </div>
    <p className="muted">The diagram is a schematic. Decimal results in this explorer are rounded for display.</p>
  </section>;
}
