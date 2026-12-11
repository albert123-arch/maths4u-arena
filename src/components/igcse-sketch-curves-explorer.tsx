"use client";

import { useContext, useId, useMemo, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import type { SketchCurvesVariant } from "@/lib/study-lesson-model";
import { Button } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import { YourTurn } from "./study-your-turn";
import { ActorContext } from "./ui";
import styles from "./number-types-explorer.module.css";

type Point = readonly [number, number];
type Stroke = Point[];
const canvas = { width:640, height:400, left:50, top:30, right:600, bottom:358 };
const maxStrokes = 80, maxPoints = 600;
const subscribeToDraft = () => () => {};
const serverDraft = () => null;

function draftStrokes(raw: string | null): Stroke[] {
  if (!raw || raw.length > 2_000_000) return [];
  try {
    const strokes: unknown = JSON.parse(raw);
    if (!Array.isArray(strokes) || strokes.length > maxStrokes) return [];
    return strokes.every(stroke => Array.isArray(stroke) && stroke.length >= 2 && stroke.length <= maxPoints &&
      stroke.every(point => Array.isArray(point) && point.length === 2 &&
        typeof point[0] === "number" && point[0] >= canvas.left && point[0] <= canvas.right &&
        typeof point[1] === "number" && point[1] >= canvas.top && point[1] <= canvas.bottom))
      ? strokes : [];
  } catch { return []; }
}

function canvasPoint(event:PointerEvent<SVGSVGElement>) {
  const transform=event.currentTarget.getScreenCTM();
  if (!transform) return;
  return new DOMPoint(event.clientX,event.clientY).matrixTransform(transform.inverse());
}

function SketchCanvas({ variant, draftKey }: { variant: SketchCurvesVariant; draftKey: string }) {
  const clip=useId();
  const savedDraft = useSyncExternalStore(subscribeToDraft, () => {
    try { return sessionStorage.getItem(draftKey); }
    catch { return null; }
  }, serverDraft);
  const [editedStrokes,setEditedStrokes]=useState<Stroke[] | null>(null);
  const strokes = useMemo(() => editedStrokes ?? draftStrokes(savedDraft), [editedStrokes, savedDraft]);
  const [draft,setDraft]=useState<Stroke>([]);
  const [revealed,setRevealed]=useState(false);
  const [paperSketch, setPaperSketch] = useState(false);
  const [status,setStatus]=useState("");
  const active=useRef<{ pointer:number; points:Stroke }|null>(null);
  function save(strokes: Stroke[], message: string) {
    setEditedStrokes(strokes);
    try {
      if (strokes.length) sessionStorage.setItem(draftKey, JSON.stringify(strokes));
      else sessionStorage.removeItem(draftKey);
      setStatus(message);
    } catch { setStatus(message + " This browser could not save the draft."); }
  }
  const begin=(event:PointerEvent<SVGSVGElement>)=>{
    if (event.button!==0 || active.current) return;
    const point=canvasPoint(event);
    if (!point || point.x<canvas.left || point.x>canvas.right || point.y<canvas.top || point.y>canvas.bottom) return;
    if (strokes.length>=maxStrokes) { setStatus("Undo a stroke or clear the sketch to continue."); return; }
    event.preventDefault();
    const points:Stroke=[[point.x,point.y]];
    active.current={pointer:event.pointerId,points};
    event.currentTarget.setPointerCapture(event.pointerId);
    setDraft(points);
  };
  const move=(event:PointerEvent<SVGSVGElement>)=>{
    const current=active.current;
    if (!current || current.pointer!==event.pointerId || current.points.length>=maxPoints) return;
    const point=canvasPoint(event);
    if (!point) return;
    const x=Math.max(canvas.left,Math.min(canvas.right,point.x));
    const y=Math.max(canvas.top,Math.min(canvas.bottom,point.y));
    const points:Stroke=[...current.points,[x,y]];
    active.current={...current,points};
    setDraft(points);
  };
  const discard=(event:PointerEvent<SVGSVGElement>)=>{
    const current=active.current;
    if (!current || current.pointer!==event.pointerId) return;
    active.current=null;
    setDraft([]);
  };
  const end=(event:PointerEvent<SVGSVGElement>)=>{
    const current=active.current;
    if (!current || current.pointer!==event.pointerId) return;
    discard(event);
    if (current.points.length>=2) save([...strokes,current.points], "Stroke added to the sketch.");
  };

  return <>
    <p>Draw on the axes or sketch on paper. Use separate strokes for separate branches. Your draft is saved in this tab.</p>
    <DiagramZoom>
      <svg viewBox={`0 0 ${canvas.width} ${canvas.height}`} width={canvas.width} height={canvas.height}
        aria-label={revealed?"Sketch with the reference curve visible":"Sketch on blank coordinate axes"} role="img"
        onPointerDown={begin} onPointerMove={move} onPointerUp={end} onPointerCancel={discard} onLostPointerCapture={discard}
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
      <Button type="button" disabled={!strokes.length} onClick={() => save(strokes.slice(0,-1), "Last stroke removed.")}>Undo stroke</Button>
      <Button type="button" disabled={!strokes.length} onClick={() => save([], "Sketch cleared.")}>Clear sketch</Button>
      <Button type="button" aria-pressed={revealed} disabled={!revealed && !paperSketch && strokes.length < (variant.requiredStrokes ?? 0)}
        onClick={()=>setRevealed(!revealed)}>{revealed?"Hide reference sketch":"Reveal reference sketch"}</Button>
    </div>
    {variant.requiredStrokes && <label><input type="checkbox" checked={paperSketch}
      onChange={event=>setPaperSketch(event.target.checked)} /> I drew the sketch on paper</label>}
    <p role="status">{status}</p>
  </>;
}

export default function IgcseSketchCurvesExplorer({lessonId,title,variants}:{lessonId:string;title:string;variants:SketchCurvesVariant[]}) {
  const actor = useContext(ActorContext);
  const [index,setIndex]=useState(0);
  const variant=variants[index];
  const draftKey = `arena-sketch-v1:${actor?.id ?? "guest"}:${lessonId}:${variant.id}`;
  return <section className={"card "+styles.explorer} aria-label={title} data-sketch-curves-lab={lessonId.replace(/^igcse-0580-sketch-/,"")}>
    <h3>{title}</h3>
    <label>Sketch case <select value={index} onChange={event=>setIndex(Number(event.target.value))}>
      {variants.map((item,i)=><option key={item.id} value={i}>Case {i+1}</option>)}
    </select></label>
    <YourTurn key={variant.check.id} check={variant.check} lessonId={lessonId} session="ready" supplementary />
    <SketchCanvas key={draftKey} variant={variant} draftKey={draftKey} />
  </section>;
}
