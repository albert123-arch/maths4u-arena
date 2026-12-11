"use client";

import { useState, type KeyboardEvent } from "react";
import { emptyDrawing, onDrawingGrid, readDrawingDraft, type DrawingDraft, type DrawingGrid, type GridPoint } from "@/lib/transformation-drawing";
import { rationalValue } from "@/lib/igcse-answer-format";
import { Button, Input } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import { gridColours, TransformationGrid } from "./transformation-grid";
import styles from "./number-types-explorer.module.css";

const pointText=([x,y]:GridPoint)=>"("+x+", "+y+")";

function coordinate(text:string,snap:DrawingGrid["snap"]) {
  if (text.length>24||text.includes("%")) return NaN;
  const parsed=rationalValue(text);
  if(!parsed||parsed.numerator*BigInt(snap===1?1:2)%parsed.denominator!==BigInt(0)) return NaN;
  return Number(parsed.numerator)/Number(parsed.denominator);
}

export function TransformationDrawingInput({ grid,value,onChange,disabled=false,describedBy }: {
  grid:DrawingGrid; value:string; onChange:(value:string)=>void; disabled?:boolean; describedBy?:string;
}) {
  const draft=readDrawingDraft(value)??emptyDrawing;
  const [editing,setEditing]=useState<number>();
  const [x,setX]=useState(""), [y,setY]=useState(""), [message,setMessage]=useState("");
  const [history,setHistory]=useState<DrawingDraft[]>([]);
  const selected=editing!==undefined && editing<draft.vertices.length ? editing : undefined;
  function commit(next:DrawingDraft) {
    setHistory(h=>[...h.slice(-29),draft]);
    setMessage("");
    onChange(JSON.stringify(next));
  }
  function place(point:GridPoint) {
    if(!onDrawingGrid(point,grid)) {
      setMessage("Enter coordinates on the "+(grid.snap===1?"one-unit":"half-unit")+" grid, within its bounds.");
      return;
    }
    if(draft.vertices.some((p,i)=>i!==selected&&p[0]===point[0]&&p[1]===point[1])) {
      setMessage("That corner is already on the polygon.");
      return;
    }
    if(selected===undefined && (draft.closed||draft.vertices.length>=8)) {
      setMessage(draft.closed?"Reopen the polygon before adding corners.":"Select a corner to move or remove it.");
      return;
    }
    const vertices=selected===undefined?[...draft.vertices,point]:draft.vertices.map((p,i)=>i===selected?point:p);
    commit({...draft,vertices});
    setEditing(undefined);setX("");setY("");
  }
  function enter(event:KeyboardEvent<HTMLInputElement>) {
    if(event.key!=="Enter")return;
    event.preventDefault();
    place([coordinate(x,grid.snap),coordinate(y,grid.snap)]);
  }
  function select(index:number) {
    if(selected===index){setEditing(undefined);setX("");setY("");return;}
    setEditing(index);
    const [u,v]=draft.vertices[index];
    setX(String(u));setY(String(v));
  }
  const images=[{points:grid.source,colour:gridColours.original,label:"Original A"},
    {points:draft.vertices,colour:gridColours.image,label:"Your image",closed:draft.closed,marked:selected},
    ...(draft.stage ? [{points:draft.stage,colour:gridColours.intermediate,label:"Intermediate image"}] : [])];
  return <div className={styles.explorer} data-transformation-drawing aria-describedby={describedBy}>
    <p><strong>Draw the image</strong></p>
    <p>Place each corner in boundary order, then close the polygon. Select a corner to move or remove it.</p>
    <div style={{maxWidth:480}}><DiagramZoom>
      <TransformationGrid extent={grid.extent} snap={grid.snap} polygons={images} references={grid.references}
        onPlace={disabled?undefined:place} />
    </DiagramZoom></div>
    <p>Original A (teal): {grid.source.map(pointText).join(", ")}. Your image is purple.
      {draft.stage?" The saved intermediate image is brown.":""}</p>
    {!disabled && <div className={styles.controls}>
      <label>x-coordinate <Input value={x} onChange={event=>setX(event.target.value)} onKeyDown={enter} maxLength={24} inputMode="decimal" /></label>
      <label>y-coordinate <Input value={y} onChange={event=>setY(event.target.value)} onKeyDown={enter} maxLength={24} inputMode="decimal" /></label>
      <Button type="button" onClick={()=>place([coordinate(x,grid.snap),coordinate(y,grid.snap)])}>{selected===undefined?"Add corner":"Move corner"}</Button>
      {selected!==undefined && <Button type="button" onClick={()=>{
        const vertices=draft.vertices.filter((_,i)=>i!==selected);
        commit({...draft,vertices,closed:draft.closed&&vertices.length>=3});
        setEditing(undefined);setX("");setY("");
      }}>Remove corner</Button>}
    </div>}
    <div className={styles.controls} aria-label="Corners in boundary order">
      {draft.vertices.map((p,i)=><Button type="button" key={i} disabled={disabled} aria-pressed={i===selected}
        onClick={()=>select(i)}>{"Corner "+(i+1)+" "+pointText(p)}</Button>)}
    </div>
    <p role="status">{message || (draft.closed?"Polygon closed.":"Polygon open.")}</p>
    {!disabled && <div className={styles.controls}>
      <Button type="button" disabled={draft.vertices.length<3} onClick={()=>commit({...draft,closed:!draft.closed})}>
        {draft.closed?"Reopen polygon":"Close polygon"}
      </Button>
      {grid.intermediate && <Button type="button" disabled={!draft.closed} onClick={()=>{
        commit({...emptyDrawing,stage:draft.vertices});setEditing(undefined);setX("");setY("");
      }}>{draft.stage?"Replace intermediate image":"Save intermediate image"}</Button>}
      <Button type="button" disabled={!history.length} onClick={()=>{
        onChange(JSON.stringify(history[history.length-1]));
        setHistory(h=>h.slice(0,-1));setEditing(undefined);setX("");setY("");setMessage("");
      }}>Undo</Button>
      <Button type="button" disabled={!draft.vertices.length&&!draft.stage} onClick={()=>{
        commit(emptyDrawing);setEditing(undefined);setX("");setY("");
      }}>Clear drawing</Button>
    </div>}
  </div>;
}
