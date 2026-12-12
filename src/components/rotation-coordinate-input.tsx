"use client";

import type { MouseEvent } from "react";
import { useState } from "react";
import type { SquareField, SquareQuestion } from "@/lib/square-model";
import { DiagramZoom } from "./diagram-zoom";
import { Input } from "./controls";
import styles from "./rotation-coordinate-input.module.css";

const pad = 35;
const span = 330;
const viewBox = 400;

function coordinates(value: string) {
  const normalised = value.replaceAll("−","-");
  const match = normalised.match(/^\s*\(\s*(-?\d*)\s*,\s*(-?\d*)\s*\)\s*$/)
    ?? normalised.match(/^\s*x\s*=\s*(-?\d+)\s*[,;]\s*y\s*=\s*(-?\d+)\s*$/i);
  return match ? [match[1],match[2]] : ["",""];
}

type Props = {
  grid: NonNullable<SquareQuestion["rotationGrid"]>;
  fields: SquareField[];
  answers: Record<string,string>;
  change: (key: string, value: string) => void;
  disabled: boolean;
  showHint: boolean;
};

export function RotationCoordinateGrid({ grid, fields, answers, change, disabled, showHint }: Props) {
  const [current, setCurrent] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const [showSteps, setShowSteps] = useState(false);
  const toX = (x: number) => pad + (x+grid.extent)*span/(2*grid.extent);
  const toY = (y: number) => pad + (grid.extent-y)*span/(2*grid.extent);
  const points = fields.map((field,index) => {
    const pair = coordinates(answers[field.key] ?? "");
    if (!pair.every(n=>/^-?\d+$/.test(n) && Math.abs(+n)<=grid.extent)) return null;
    return {x:toX(+pair[0]),y:toY(+pair[1]),label:grid.controls[index]};
  });
  const placed = points.filter(point=>point!==null);
  const outside = fields.some(field => coordinates(answers[field.key] ?? "").some(n=>Math.abs(+n)>grid.extent));
  const guide = showHint ? grid.hintLine : undefined;

  function place(event: MouseEvent<SVGSVGElement>) {
    if (disabled) return;
    const matrix = event.currentTarget.getScreenCTM();
    if (!matrix) return;
    const pos = new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
    if (pos.x<pad || pos.x>pad+span || pos.y<pad || pos.y>pad+span) return;
    const x = Math.round((pos.x-pad)*2*grid.extent/span-grid.extent);
    const y = Math.round(grid.extent-(pos.y-pad)*2*grid.extent/span);
    change(fields[current].key,`(${x}, ${y})`);
    setAnnouncement(`${grid.controls[current]} marked at (${x}, ${y}).`);
    if (current<fields.length-1) setCurrent(current+1);
  }

  return <div className={styles.grid} data-rotation-grid>
    {fields.length>1 && <div className={styles.targets} role="group" aria-label="Vertex to mark">
      {grid.controls.map((label,index) => <button type="button" key={label}
        aria-pressed={index===current} disabled={disabled} onClick={()=>setCurrent(index)}>{label}</button>)}
    </div>}
    <p className={styles.note}>Tap the grid or enter the coordinates below.{grid.step>1 && ` Each small square is ${grid.step} units. Zoom in to place a point, or type its exact values.`}</p>
    <DiagramZoom controlsAfter>
      <div className={styles.board}>
        {/* The same immutable figure is used for paper, teacher view and All questions. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={"/api/files/"+grid.file} alt={grid.description} width={viewBox} height={viewBox} />
        <svg viewBox={`0 0 ${viewBox} ${viewBox}`} width={viewBox} height={viewBox}
          aria-hidden="true" className={styles.overlay} onClick={place}>
          {guide && <path data-rotation-hint d={showSteps
            ? `M ${toX(guide.centre[0])} ${toY(guide.centre[1])} H ${toX(guide.source[0])} V ${toY(guide.source[1])}`
            : `M ${toX(guide.centre[0])} ${toY(guide.centre[1])} L ${toX(guide.source[0])} ${toY(guide.source[1])}`}
            fill="none" stroke="#96420a" strokeWidth="2.5" strokeDasharray="6 4" />}
          {placed.length===3 && <polygon points={placed.map(({x,y})=>`${x},${y}`).join(" ")}
            fill="#70429d" fillOpacity=".12" stroke="#70429d" strokeWidth="2.5" strokeDasharray="6 4" />}
          {placed.map(({x,y,label})=><g key={label}>
            <circle cx={x} cy={y} r="6" fill="white" stroke="#70429d" strokeWidth="3" />
            <text x={x+8} y={y-8} fill="#45216b" stroke="white" strokeWidth="2" paintOrder="stroke"
              fontSize="16" fontWeight="700">{label}</text>
          </g>)}
        </svg>
      </div>
    </DiagramZoom>
    {guide && <p className={styles.note}>The dashed line starts at O. <button type="button" className={styles.step}
      aria-pressed={showSteps} onClick={()=>setShowSteps(value=>!value)}>Show steps from O to A</button></p>}
    <details className={styles.note}><summary>Given coordinates</summary>{grid.description}</details>
    <p className={styles.note} role="status">{outside ? "A point is outside this grid. You can still check its coordinates." : announcement}</p>
  </div>;
}

export function RotationCoordinateInput({ label, value, change, disabled, invalid, describedBy }: {
  label: string; value: string; change: (value:string)=>void;
  disabled: boolean; invalid: boolean|undefined; describedBy: string;
}) {
  const vals = coordinates(value);
  return <fieldset className={styles.coordinates} aria-describedby={describedBy}>
    <legend>{label}</legend>
    {["x","y"].map((axis,index)=><label key={axis}>{axis}<Input type="text" value={vals[index]} maxLength={5}
      disabled={disabled} required pattern="-?[0-9]+" aria-label={`${label} ${axis}`} aria-invalid={invalid || undefined}
      onChange={event => {
        const next=event.target.value.replaceAll("−","-").trim();
        if (!/^-?\d*$/.test(next)) return;
        const pair=[...vals];
        pair[index]=next;
        change(`(${pair.join(", ")})`);
      }}/></label>)}
  </fieldset>;
}
