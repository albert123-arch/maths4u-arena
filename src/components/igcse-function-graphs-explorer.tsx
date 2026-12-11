"use client";

import { useId, useState, type MouseEvent } from "react";
import { renderToString } from "katex";
import { rationalValue } from "@/lib/igcse-answer-format";
import { functionGraphsControls, functionGraphsModel, functionGraphPaths, graphCoordinateText, graphTicks,
  type Coordinate, type FunctionGraphsLab } from "@/lib/igcse-function-graphs-model";
import styles from "./number-types-explorer.module.css";

type Model=ReturnType<typeof functionGraphsModel>;
const grid={left:48,top:17,width:332,height:231};
const right=grid.left+grid.width,bottom=grid.top+grid.height;
const number=graphCoordinateText;

function numericInput(input:string) {
  if(input.includes("%"))return NaN;
  const value=rationalValue(input);
  return value?Number(value.numerator)/Number(value.denominator):NaN;
}

function Plot({model,points,selected,reveal,onPoint}:{model:Model;points:Coordinate[];selected:Coordinate|null;reveal:boolean;onPoint:(x:number,y:number)=>void}) {
  const clip=useId();
  const [lo,hi,min,max]=model.window;
  const X=(x:number)=>grid.left+(x-lo)*grid.width/(hi-lo);
  const Y=(y:number)=>grid.top+(max-y)*grid.height/(max-min);
  const xTicks=graphTicks(lo,hi), yTicks=graphTicks(min,max);
  const xStep=(xTicks[1]-xTicks[0])/5,yStep=(yTicks[1]-yTicks[0])/5;
  const xy=(ps:Coordinate[])=>ps.map(([x,y])=>`${X(x).toFixed(2)},${Y(y).toFixed(2)}`).join(" ");
  const pointer=(event:MouseEvent<SVGRectElement>)=>{
    const transform=event.currentTarget.getScreenCTM();
    if(!transform)return;
    const pos=new DOMPoint(event.clientX,event.clientY).matrixTransform(transform.inverse());
    const x=lo+(pos.x-grid.left)*(hi-lo)/grid.width;
    const y=max-(pos.y-grid.top)*(max-min)/grid.height;
    const snap=(value:number,step:number,lower:number,upper:number)=>Math.max(lower,Math.min(upper,Number((Math.round(value/step)*step).toFixed(8))));
    onPoint(snap(x,xStep,lo,hi),snap(y,yStep,min,max));
  };

  return <svg viewBox="0 0 402 282" role="img" aria-label="Coordinate graph with independently scaled x and y axes"
    style={{width:"100%",maxWidth:"39rem"}}>
    <defs><clipPath id={clip}><rect x={grid.left} y={grid.top} width={grid.width} height={grid.height} /></clipPath></defs>
    <g clipPath={`url(#${clip})`} stroke="currentColor" opacity=".12">
      {Array.from({length:Math.floor(hi/xStep)-Math.ceil(lo/xStep)+1},(_,i)=>(Math.ceil(lo/xStep)+i)*xStep)
        .map(x=><path key={x} d={`M${X(x)} ${grid.top}V${bottom}`} />)}
      {Array.from({length:Math.floor(max/yStep)-Math.ceil(min/yStep)+1},(_,i)=>(Math.ceil(min/yStep)+i)*yStep)
        .map(y=><path key={y} d={`M${grid.left} ${Y(y)}H${right}`} />)}
    </g>
    <rect x={grid.left} y={grid.top} width={grid.width} height={grid.height} fill="none" stroke="currentColor" opacity=".6" />
    <g fill="currentColor" fontSize="12">
      {xTicks.map(x=><g key={x}><path d={`M${X(x)} ${grid.top}V${bottom}`} stroke="currentColor" opacity={x===0?.72:.22} />
        <text x={X(x)} y={bottom+16} textAnchor="middle">{number(x)}</text></g>)}
      {yTicks.map(y=><g key={y}><path d={`M${grid.left} ${Y(y)}H${right}`} stroke="currentColor" opacity={y===0?.72:.22} />
        <text x={grid.left-6} y={Y(y)+4} textAnchor="end">{number(y)}</text></g>)}
      <text x={right+10} y={bottom+17}>x</text><text x={grid.left-16} y="12">y</text>
    </g>
    <g clipPath={`url(#${clip})`}>
      {reveal&&functionGraphPaths(model).map((trace,i)=><polyline key={i} points={xy(trace)} stroke="#3382ad" strokeWidth="2.8" fill="none" data-function-reference />)}
      {reveal&&model.comparison&&<polyline points={xy([[lo,model.comparison(lo)],[hi,model.comparison(hi)]])}
        stroke="#a16220" strokeWidth="2.2" strokeDasharray="6 4" fill="none" data-function-comparison />}
      {reveal&&model.intersections?.map(x=><g key={x}>
        <path d={`M${X(x)} ${Y(model.valueAt(x)!)}V${Y(0)}`} stroke="#a16220" strokeDasharray="3 3" />
        <circle cx={X(x)} cy={Y(model.valueAt(x)!)} r="4" fill="#a16220" data-function-intersection />
      </g>)}
      {reveal&&selected&&<circle cx={X(selected[0])} cy={Y(selected[1])} r="4" fill="#3382ad" />}
      {points.map(([x,y])=><path key={`${x},${y}`} d={`M${X(x)-4} ${Y(y)-4}l8 8m0-8l-8 8`} stroke="#b86c1c" strokeWidth="2.8" data-function-point />)}
    </g>
    <rect x={grid.left} y={grid.top} width={grid.width} height={grid.height} fill="transparent" onClick={pointer}
      style={{cursor:"crosshair"}} data-function-grid />
  </svg>;
}

export default function IgcseFunctionGraphsExplorer({lab,title}:{lab:FunctionGraphsLab;title:string}) {
  const controls=functionGraphsControls[lab];
  const [state,setState]=useState(()=>Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [points,setPoints]=useState<Coordinate[]>([]);
  const [reveal,setReveal]=useState(false);
  const [x,setX]=useState(""),[y,setY]=useState("");
  const [feedback,setFeedback]=useState("");
  const model=functionGraphsModel(lab,state);
  const reset=()=>{setPoints([]);setReveal(false);setFeedback("");};
  const change=(key:string,value:number)=>{setState(previous=>({...previous,[key]:value}));reset();};
  const add=(input:number,output:number)=>{
    const [lo,hi,min,max]=model.window;
    if(!Number.isFinite(input)||!Number.isFinite(output)){setFeedback("Enter two finite numbers or fractions.");return;}
    if(input<lo||input>hi||output<min||output>max){setFeedback("This point is outside the grid.");return;}
    if(model.valueAt(input)===null){setFeedback("This input is outside the real domain.");return;}
    if(points.some(([a,b])=>a===input&&b===output)){setFeedback("This point is already on your graph.");return;}
    if(points.length>=120){setFeedback("Undo a point or reset the graph to continue.");return;}
    setPoints([...points,[input,output]]);setFeedback(`Plotted (${number(input)}, ${number(output)}).`);
  };
  const check=()=>{
    const input=numericInput(x),output=numericInput(y);
    if(!Number.isFinite(input)||!Number.isFinite(output)){setFeedback("Enter two finite numbers or fractions.");return;}
    const expected=model.valueAt(input);
    setFeedback(expected===null?"This input is outside the real domain.":
      Math.abs(output-expected)<1e-6?"Correct output. Add the point to the graph.":"Substitute the input into each term and check the signs.");
  };
  const chosenX=numericInput(x),outputAtX=Number.isFinite(chosenX)&&chosenX>=model.window[0]&&chosenX<=model.window[1]?model.valueAt(chosenX):null;
  const selected:Coordinate|null=outputAtX!==null?[chosenX,outputAtX]:null;
  const formula=renderToString(`y=${model.rule}`);
  return <section className={"card "+styles.explorer} aria-label={title} data-function-graphs-lab={lab}>
    <h3>{title}</h3>
    <div className={styles.controls}>{controls.map(control=>"options" in control
      ? <label key={control.key}>{control.label}<select value={state[control.key]} onChange={e=>change(control.key,Number(e.target.value))}>
        {control.options.map(([value,label])=><option key={value} value={value}>{label}</option>)}
      </select></label>
      : <label key={control.key}>{control.label} <span aria-hidden="true">{number(state[control.key])}</span>
        <input type="range" min={control.min} max={control.max} value={state[control.key]} onChange={e=>{
          const value=Number(e.target.value);
          change(control.key,control.nonzero&&value===0?(state[control.key]>0?-1:1):value);
        }} />
      </label>)}</div>
    <p><span dangerouslySetInnerHTML={{__html:formula}} />{lab==="graphical-equations"&&<> · Comparison line <span
      dangerouslySetInnerHTML={{__html:renderToString(`y=${state.m?`${state.m}x${state.level>=0?"+":""}${state.level}`:state.level}`)}} /></>}
      {lab==="exponential-plots"&&<> · Threshold <span dangerouslySetInnerHTML={{__html:renderToString(`y=${state.level}`)}} /></>}</p>
    <Plot model={model} points={points} selected={selected} reveal={reveal} onPoint={add} />
    <form className={styles.controls} onSubmit={event=>{event.preventDefault();add(numericInput(x),numericInput(y));}}>
      <label>Plot x<input value={x} onChange={event=>setX(event.target.value)} /></label>
      <label>Plot y<input value={y} onChange={event=>setY(event.target.value)} /></label>
      <button type="submit">Add point</button><button type="button" onClick={check}>Check output</button>
    </form>
    <div className={styles.controls}>
      <button type="button" disabled={!points.length} onClick={()=>{setPoints(points.slice(0,-1));setFeedback("Last point removed.");}}>Undo point</button>
      <button type="button" onClick={reset}>Reset graph</button>
      <button type="button" aria-expanded={reveal} onClick={()=>setReveal(!reveal)}>{reveal?"Hide reference curve":"Reveal reference curve"}</button>
    </div>
    <p role="status">{feedback||"Predict and plot points before revealing the reference."}</p>
    {!!points.length&&<p>Your points {points.map(([a,b])=>`(${number(a)}, ${number(b)})`).join(", ")}</p>}
    {reveal&&model.intersections&&<p>{model.intersections.length?`Intersection x-values ${model.intersections.map(number).join(", ")}.`:"No intersection in the displayed interval."} {model.readout}</p>}
    <table><thead><tr><th scope="col">Input x</th><th scope="col">Output y</th></tr></thead>
      <tbody>{model.inputs.map(input=>{
        const output=model.valueAt(input);
        return <tr key={input}><th scope="row">{number(input)}</th><td>{reveal?(output===null?"Undefined":number(output)):"?"}</td></tr>;
      })}</tbody></table>
  </section>;
}
