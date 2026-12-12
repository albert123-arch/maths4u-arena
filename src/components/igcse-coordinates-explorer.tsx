"use client";

import { useId, useState, type PointerEvent } from "react";
import katex from "katex";
import { checkExact } from "@/lib/exact-answer";
import { coordinatesControls, coordinatesModel, type CoordinatesLab, type CoordinateStroke } from "@/lib/igcse-coordinates-model";
import type { Coordinate } from "@/lib/igcse-function-graphs-model";
import { Button, Input, Select } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import { MathContent } from "./ui";
import styles from "./number-types-explorer.module.css";

type Model = ReturnType<typeof coordinatesModel>;
const grid = { left:40, top:20, size:288 };
const right = grid.left+grid.size, bottom = grid.top+grid.size;
const centerX = (grid.left+right)/2, centerY = (grid.top+bottom)/2;
const colors = { geometry:"#0b6874",construction:"#694098",guide:"#994509" };

function CoordinateGrid({ model, revealed, plotted, onPlot,waitForCheck }: {
  waitForCheck?:boolean;
  model: Model; revealed: boolean; plotted: Coordinate[]; onPlot?: (point: Coordinate) => void;
}) {
  const clip = useId(), xLimit = model.xLimit ?? 8, yLimit = model.yLimit ?? 8;
  const xScale = grid.size/(2*xLimit), yScale = grid.size/(2*yLimit);
  const x = (value: number) => centerX+value*xScale, y = (value: number) => centerY-value*yScale;
  function pointer(event: PointerEvent<SVGSVGElement>) {
    if (event.button!==0) return;
    const transform=event.currentTarget.getScreenCTM();
    if (!transform) return;
    const pos=new DOMPoint(event.clientX,event.clientY).matrixTransform(transform.inverse());
    if (pos.x<grid.left||pos.x>right||pos.y<grid.top||pos.y>bottom) return;
    onPlot?.([Math.round((pos.x-centerX)/xScale),Math.round((centerY-pos.y)/yScale)]);
  }
  function renderLine({start,end,kind,infinite}: CoordinateStroke,index: number) {
    let [x1,y1]=start, [x2,y2]=end;
    if (infinite) {
      const dx=x2-x1,dy=y2-y1;
      if (dx) {
        const slope=dy/dx, intercept=y1-slope*x1;
        x1=-xLimit; x2=xLimit; y1=intercept-slope*xLimit; y2=intercept+slope*xLimit;
      } else {
        y1=-yLimit; y2=yLimit;
      }
    }
    return <line key={index} x1={x(x1)} y1={y(y1)} x2={x(x2)} y2={y(y2)} stroke={colors[kind]} strokeWidth="2.6"
      strokeDasharray={kind==="guide"?"6 4":undefined} data-coordinate-line={kind} />;
  }
  const shown = model.strokes.filter(line=>revealed||!line.after);
  const markers = model.markers.filter(marker=>revealed||!marker.after);
  if (plotted.length>=2 && model.lineTable && (!waitForCheck || revealed)) {
    const [A,B]=plotted, run=B[0]-A[0];
    const valueAt=(n:number)=>A[1]+(B[1]-A[1])*(n-A[0])/run;
    shown.push(run ? {start:[-4,valueAt(-4)],end:[4,valueAt(4)],kind:"construction"} :
      {start:[A[0],-yLimit],end:[A[0],yLimit],kind:"construction"});
  }
  function ticks(limit: number) {
    const step=limit>8 ? 2 : 1;
    return Array.from({length:2*Math.floor(limit/step)+1},(_,i)=>(i-Math.floor(limit/step))*step);
  }
  return <svg viewBox="0 0 352 337" width="352" height="337" role="img"
    aria-label={onPlot ? "Coordinate grid. Tap to plot a point or use the coordinate fields." : "Labelled Cartesian coordinate grid"}
    style={{width:"100%",height:"auto",cursor:onPlot?"crosshair":undefined,touchAction:onPlot?"none":undefined}}
    onPointerDown={onPlot ? pointer : undefined} data-coordinate-grid data-x-scale={xScale} data-y-scale={yScale}>
    <rect width="352" height="337" fill="#fff" />
    <defs><clipPath id={clip}><rect x={grid.left} y={grid.top} width={grid.size} height={grid.size} /></clipPath></defs>
    <g fontFamily="Arial, sans-serif" fontSize="10.5" fill="#233748">
      {ticks(xLimit).map(n=><g key={n}>
        <line x1={x(n)} x2={x(n)} y1={grid.top} y2={bottom} stroke="#dce5eb" />
        {n%2===0&&<text x={x(n)} y={bottom+15} textAnchor="middle">{n}</text>}
      </g>)}
      {ticks(yLimit).map(n=><g key={n}>
        <line x1={grid.left} x2={right} y1={y(n)} y2={y(n)} stroke="#dce5eb" />
        {n%(yLimit===16?4:2)===0&&<text x={grid.left-7} y={y(n)+4} textAnchor="end">{n}</text>}
      </g>)}
      <path d={`M${grid.left} ${centerY}H${right} M${centerX} ${grid.top}V${bottom}`} stroke="#233748" />
      <text x={right+7} y={centerY+4}>x</text><text x={centerX+7} y={grid.top-7}>y</text>
      <g clipPath={`url(#${clip})`}>{shown.map(renderLine)}</g>
      {[...markers,...plotted.map((at,i)=>({at,label:model.lineTable?`P${i+1}`:"Your point"}))].map(({at:[a,b],label},i)=>
        <g key={i} data-coordinate-point={label} data-x={a} data-y={b}>
          <circle cx={x(a)} cy={y(b)} r={i>=markers.length?3.5:4.5} fill={i>=markers.length?colors.construction:colors.geometry} />
          <text x={x(a)+(a>=xLimit-2?-6:6)} y={y(b)+(b>=yLimit-1?13:-7)} textAnchor={a>=xLimit-2?"end":"start"}
            style={{paintOrder:"stroke"}} stroke="#fff" strokeWidth="3" fontWeight="bold">{label}</text>
        </g>)}
    </g>
  </svg>;
}

export default function IgcseCoordinatesExplorer({lab,title,id}: {lab:CoordinatesLab;title:string;id?:string}) {
  const school=id==="plot-three-points";
  const heading=useId(), controls=coordinatesControls[lab];
  const [values,setValues]=useState(()=>Object.fromEntries(controls.map(c=>[c.key,c.initial])));
  const [doubleY,setDoubleY]=useState(false), [revealed,setRevealed]=useState(false);
  const [answer,setAnswer]=useState(""), [feedback,setFeedback]=useState("");
  const [plotted,setPlotted]=useState<Coordinate[]>([]);
  const [coordinates,setCoordinates]=useState(["",""]), [plotFeedback,setPlotFeedback]=useState("");
  const drawing=lab==="drawing-lines", locator=lab==="coordinates";
  const model=coordinatesModel(lab,values,doubleY);
  function reset() {
    setRevealed(false);
    setAnswer("");
    setFeedback("");
    setPlotted([]);
    setCoordinates(["",""]);
    setPlotFeedback("");
  }
  function addPoint([x,y]: Coordinate) {
    if (locator) {
      setPlotted([[x,y]]);
      setAnswer(`(${x}, ${y})`);
    } else {
      if (!Number.isInteger(x)||!Number.isInteger(y)||Math.abs(x)>4||Math.abs(y)>(model.yLimit??8)) {
        setPlotFeedback("Enter integer grid coordinates with x from −4 to 4.");
        return;
      }
      if (school && plotted.length<3 && plotted.some(([a])=>a===x)) { setPlotFeedback("Choose a different x-value.");return; }
      if (plotted.some(([a,b])=>a===x&&b===y)) { setPlotFeedback("Choose a different point.");return; }
      const next=plotted.length===3?[[x,y] as Coordinate]:[...plotted,[x,y] as Coordinate];
      setPlotted(next);
      setPlotFeedback(`Added (${x}, ${y}). ${next.length} plotted.`);
    }
    setRevealed(false);
    setFeedback("");
  }
  function reveal() {
    if (revealed) { setRevealed(false);setFeedback("");return; }
    if (school && plotted.length<3) { setFeedback("Plot three distinct points first.");return; }
    if (drawing&&plotted.length<2) { setFeedback("Plot two distinct points before revealing the line.");return; }
    try {
      const correct=checkExact(model.expected,answer);
      const pointsCorrect=!drawing||plotted.every(([x,y])=>y===values.a*x+values.b);
      setFeedback(!pointsCorrect ? "Some plotted points miss the line. Compare the two lines and check the table." :
        correct ? "Correct prediction." : "Compare your prediction with the worked steps.");
      setRevealed(true);
    } catch { setFeedback("Check the answer format and try again."); }
  }
  return <section className={"card "+styles.explorer} aria-labelledby={heading} data-coordinate-lab={lab}>
    <h3 id={heading}>{title}</h3>
    <div className={styles.controls}>
      {controls.map(({key,label,min,max})=><label key={key}>{label}<output aria-hidden="true"> {values[key]}</output>
        <input type="range" aria-label={label} min={min} max={max} value={values[key]}
          onChange={event=>{setValues({...values,[key]:Number(event.target.value)});reset();}} /></label>)}
      {lab==="grid-gradients"&&<label><input type="checkbox" checked={doubleY} onChange={event=>{setDoubleY(event.target.checked);reset();}} /> Double the units per y-grid step</label>}
    </div>
    <MathContent html={katex.renderToString(model.statement)} />
    {drawing&&<form onSubmit={event=>{event.preventDefault();addPoint([Number(coordinates[0]),Number(coordinates[1])]);}}>
      <p>{school?"Make a table on paper. Plot three points with different x-values. Check the third point in the rule before revealing the line.":"Plot two points to draw the line. A third point checks the placement."}</p>
      <div className={styles.controls}>
        {["x","y"].map((axis,i)=><label key={axis}>Plot {axis}<Input type="number" required step={1} value={coordinates[i]}
          onChange={event=>setCoordinates(coordinates.map((value,j)=>j===i?event.target.value:value))} /></label>)}
        <Button type="submit">Add point</Button>
        <Button type="button" disabled={!plotted.length} onClick={()=>{setPlotted([]);setRevealed(false);setFeedback("");setPlotFeedback("Points cleared.");}}>Clear points</Button>
      </div>
      <p role="status">{plotFeedback}</p>
    </form>}
    <DiagramZoom><CoordinateGrid model={model} revealed={revealed} plotted={plotted} waitForCheck={school} onPlot={drawing||locator?addPoint:undefined} /></DiagramZoom>
    <form onSubmit={event=>{event.preventDefault();reveal();}}>
      <div className={styles.controls}>
        <label>{model.expected.label}{model.expected.options
          ? <Select required value={answer} onChange={event=>setAnswer(event.target.value)}>
            <option value="">Choose</option>
            {Object.entries(model.expected.options).map(([key,label])=><option key={key} value={key}>{label}</option>)}
          </Select>
          : <Input required value={answer} onChange={event=>setAnswer(event.target.value)} />}</label>
        <Button type="submit">{revealed?"Hide result":"Check prediction and reveal"}</Button>
      </div>
      <p role="status">{feedback}</p>
    </form>
    {revealed&&<div data-coordinate-result>
      {model.result&&<MathContent html={katex.renderToString(model.result)} />}
      {model.lineTable&&<table>
        <thead><tr><th scope="col">x</th><th scope="col">y</th></tr></thead>
        <tbody>{model.lineTable.map(([x,y])=><tr key={x}><th scope="row">{x}</th><td>{y}</td></tr>)}</tbody>
      </table>}
      <p>{model.reasoning}</p>
    </div>}
  </section>;
}
