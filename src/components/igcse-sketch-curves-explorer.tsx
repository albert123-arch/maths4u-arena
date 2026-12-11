"use client";

import { useId, useRef, useState, type PointerEvent } from "react";
import type { SketchCurvesVariant } from "@/lib/study-lesson-model";
import { Button } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import { YourTurn } from "./study-your-turn";
import styles from "./number-types-explorer.module.css";

type Point = readonly [number, number];
type Stroke = Point[];
const canvas = { width:640, height:400, left:50, top:30, right:600, bottom:358 };

function canvasPoint(event:PointerEvent<SVGSVGElement>) {
  const transform=event.currentTarget.getScreenCTM();
  if (!transform) return;
  return new DOMPoint(event.clientX,event.clientY).matrixTransform(transform.inverse());
}

function SketchCanvas({variant}:{variant:SketchCurvesVariant}) {
  const clip=useId();
  const [strokes,setStrokes]=useState<Stroke[]>([]);
  const [draft,setDraft]=useState<Stroke>([]);
  const [revealed,setRevealed]=useState(false);
  const [status,setStatus]=useState("");
  const active=useRef<{ pointer:number; points:Stroke }|null>(null);
  const begin=(event:PointerEvent<SVGSVGElement>)=>{
    if (event.button!==0 || active.current) return;
    const point=canvasPoint(event);
    if (!point || point.x<canvas.left || point.x>canvas.right || point.y<canvas.top || point.y>canvas.bottom) return;
    if (strokes.length>=80) { setStatus("Undo a stroke or clear the sketch to continue."); return; }
    event.preventDefault();
    const points:Stroke=[[point.x,point.y]];
    active.current={pointer:event.pointerId,points};
    event.currentTarget.setPointerCapture(event.pointerId);
    setDraft(points);
  };
  const move=(event:PointerEvent<SVGSVGElement>)=>{
    const current=active.current;
    if (!current || current.pointer!==event.pointerId || current.points.length>=600) return;
    const point=canvasPoint(event);
    if (!point) return;
    const x=Math.max(canvas.left,Math.min(canvas.right,point.x));
    const y=Math.max(canvas.top,Math.min(canvas.bottom,point.y));
    const points:Stroke=[...current.points,[x,y]];
    active.current={...current,points};
    setDraft(points);
  };
  const end=(event:PointerEvent<SVGSVGElement>)=>{
    const current=active.current;
    if (!current || current.pointer!==event.pointerId) return;
    active.current=null;
    setDraft([]);
    if (current.points.length<2) return;
    setStrokes(previous=>[...previous,current.points]);
    setStatus("Stroke added to the sketch.");
  };

  return <>
    <p>Draw on the axes or sketch on paper. Use separate strokes for separate branches.</p>
    <DiagramZoom>
      <svg viewBox={`0 0 ${canvas.width} ${canvas.height}`} width={canvas.width} height={canvas.height}
        aria-label={revealed?"Sketch with the reference curve visible":"Sketch on blank coordinate axes"} role="img"
        onPointerDown={begin} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
        style={{touchAction:"none",width:"100%",height:"auto",cursor:"crosshair"}} data-sketch-surface>
        <defs><clipPath id={clip}><rect x={canvas.left} y={canvas.top} width={canvas.right-canvas.left} height={canvas.bottom-canvas.top} /></clipPath></defs>
        <image href={revealed?variant.reference:variant.axes} width={canvas.width} height={canvas.height}
          data-sketch-reference={revealed?"visible":undefined} />
        <g clipPath={`url(#${clip})`} stroke="#a04f16" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {strokes.map((stroke,i)=><polyline key={i} points={stroke.map(point=>point.join(",")).join(" ")} data-sketch-stroke />)}
          {draft.length>1&&<polyline points={draft.map(point=>point.join(",")).join(" ")} />}
        </g>
      </svg>
    </DiagramZoom>
    <div className={styles.controls}>
      <Button type="button" disabled={!strokes.length} onClick={()=>{setStrokes(strokes.slice(0,-1));setStatus("Last stroke removed.");}}>Undo stroke</Button>
      <Button type="button" disabled={!strokes.length} onClick={()=>{setStrokes([]);setStatus("Sketch cleared.");}}>Clear sketch</Button>
      <Button type="button" aria-pressed={revealed} onClick={()=>setRevealed(!revealed)}>{revealed?"Hide reference sketch":"Reveal reference sketch"}</Button>
    </div>
    <p role="status">{status}</p>
  </>;
}

export default function IgcseSketchCurvesExplorer({lessonId,title,variants}:{lessonId:string;title:string;variants:SketchCurvesVariant[]}) {
  const [index,setIndex]=useState(0);
  const variant=variants[index];
  return <section className={"card "+styles.explorer} aria-label={title} data-sketch-curves-lab={lessonId.replace(/^igcse-0580-sketch-/,"")}>
    <h3>{title}</h3>
    <label>Sketch case <select value={index} onChange={event=>setIndex(Number(event.target.value))}>
      {variants.map((item,i)=><option key={item.id} value={i}>Case {i+1}</option>)}
    </select></label>
    <YourTurn key={variant.check.id} check={variant.check} lessonId={lessonId} session="ready" supplementary />
    <SketchCanvas key={variant.id} variant={variant} />
  </section>;
}
