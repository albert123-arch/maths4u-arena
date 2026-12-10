"use client";

import { memo, useId, type ReactNode } from "react";
import { Button, Input } from "./controls";
import styles from "./interactive-explorer.module.css";
import mechanicsStyles from "./mechanics-explorer.module.css";

export function InteractiveExplorer({ model, title, introduction, controls, onReset, diagram, results, prompt }: {
  model: string;
  title: string;
  introduction?: ReactNode;
  controls: ReactNode;
  onReset: () => void;
  diagram?: ReactNode;
  results: ReactNode;
  prompt?: ReactNode;
}) {
  const heading = useId();
  return <section className={`${mechanicsStyles.explorer} ${styles.explorer}`} data-mechanics-explorer={model} aria-labelledby={heading}>
    <h3 id={heading}>{title}</h3>
    {introduction && <div className={styles.introduction}>{introduction}</div>}
    <div className={styles.layout}>
      <div className={styles.controls}>
        <fieldset className={styles.fields} aria-label="Explorer parameters">{controls}</fieldset>
        <Button type="button" variant="outline" onClick={onReset}>Reset explorer</Button>
        {prompt && <details className={styles.prompt}>
          <summary>Stop and think</summary>
          <p>{prompt}</p>
        </details>}
      </div>
      <div className={styles.visuals}>
        {diagram && <div className={styles.diagram}>{diagram}</div>}
        <div className={styles.results}>{results}</div>
      </div>
    </div>
  </section>;
}

export const ExplorerRange = memo(function ExplorerRange({ id, parameter, label, value, min, max, step, onChange }: {
  id: string; parameter: string; label: string; value: string; min: number; max: number; step: number;
  onChange: (parameter: string, value: string) => void;
}) {
  return <div className={styles.range}>
    <label htmlFor={id}>{label}</label>
    <Input id={id} type="number" min={min} max={max} step={step} value={value} onChange={event => onChange(parameter, event.target.value)} />
    <input type="range" aria-label={label + " slider"} min={min} max={max} step={step} value={value || min}
      onChange={event => onChange(parameter, event.target.value)} />
  </div>;
});
