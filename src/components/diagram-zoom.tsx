"use client";
import {useId, useState, type ReactNode} from "react";
import styles from "./diagram-zoom.module.css";

/** Scale the artwork itself, with scrolling confined to this diagram. */
export function DiagramZoom({children,controlsAfter=false}: {children: ReactNode; controlsAfter?:boolean}) {
  const [zoom, setZoom] = useState(100);
  const id = useId();
  const controls = <div className={styles.controls} role="group" aria-label="Diagram size">
      <label htmlFor={id}>Diagram size</label>
      <button type="button" aria-label="Reduce diagram" disabled={zoom === 25} onClick={() => setZoom(Math.max(25, zoom - 25))}>−</button>
      <input id={id} type="range" min="25" max="300" step="25" value={zoom} aria-valuetext={`${zoom}%`} onChange={event => setZoom(Number(event.target.value))}/>
      <button type="button" aria-label="Enlarge diagram" disabled={zoom === 300} onClick={() => setZoom(Math.min(300, zoom + 25))}>+</button>
      <output htmlFor={id} aria-live="polite">{zoom}%</output>
      <button type="button" onClick={() => setZoom(100)}>Fit diagram</button>
    </div>;
  return <div className={styles.diagram} data-diagram-zoom>
    {!controlsAfter && controls}
    <div className={styles.viewport} tabIndex={0} role="region" aria-label="Diagram; scroll horizontally when enlarged">
      <div className={styles.canvas} style={{width: `${zoom}%`}}>{children}</div>
    </div>
    {controlsAfter && controls}
  </div>;
}
