"use client";

import { useState } from "react";
import { renderToString } from "katex";
import { boundaryValue, checkInequalitiesPrediction, inequalitiesPrediction, shadedHalfPlane,
  type Boundary, type InequalitiesControl, type InequalitiesLab, type Interval, type Point,
} from "@/lib/igcse-inequalities-model";
import styles from "./number-types-explorer.module.css";

function Formula({tex}:{tex:string}) {
  return <span dangerouslySetInnerHTML={{__html:renderToString(tex)}} />;
}

function NumberLine({interval:{lower,upper}}:{interval:Interval}) {
  const min=Math.floor(lower?.value??(upper!.value-4))-2;
  const max=Math.ceil(upper?.value??(lower!.value+4))+2;
  const plot=(x:number)=>24+(x-min)*292/(max-min);
  const start=lower?plot(lower.value):10, end=upper?plot(upper.value):330;
  const ticks=Array.from({length:max-min+1},(_,i)=>min+i);
  const ends=[lower,upper].filter(end=>end!==undefined);
  const label=ends.map(end=>`${end.closed?"Filled":"Open"} circle at ${end.exact}.`).join(" ")
    +(lower&&upper?" A line segment joins the circles.":lower?" A ray extends right.":" A ray extends left.");
  return <svg viewBox="0 0 340 78" width="340" height="78" role="img" aria-label={label} style={{maxWidth:"100%",height:"auto"}}>
    <path d="M10 42H330 M16 38l-6 4 6 4 M324 38l6 4-6 4" stroke="currentColor" fill="none" />
    {ticks.map(tick=><g key={tick}>
      <path d={`M${plot(tick)} 43v6`} stroke="currentColor" opacity=".7" />
      <text x={plot(tick)} y="66" textAnchor="middle" fill="currentColor" fontSize="12">{tick}</text>
    </g>)}
    <path d={`M${start} 36H${end}`} stroke="#168272" strokeWidth="4" />
    {!lower && <path d="M17 30l-8 6 8 6Z" fill="#168272" />}
    {!upper && <path d="M323 30l8 6-8 6Z" fill="#168272" />}
    {ends.map(point=><g key={point.exact}>
      <circle cx={plot(point.value)} cy="36" r="5" fill={point.closed?"#168272":"white"} stroke="#168272"
        strokeWidth="2" data-endpoint={point.closed?"closed":"open"} />
      {point.exact.includes("/") && <text x={plot(point.value)} y="21" textAnchor="middle" fill="currentColor" fontSize="12">{point.exact}</text>}
    </g>)}
  </svg>;
}

function Region({boundaries,point}:{boundaries:Boundary[];point?:Point}) {
  const X=(x:number)=>170+x*16, Y=(y:number)=>146-y*16;
  const svgPoint=([x,y]:Point)=>`${X(x)},${Y(y)}`;
  const ticks=Array.from({length:9},(_,i)=>2*i-8);
  const regions=boundaries.map(line=>{
    const vertices=shadedHalfPlane(line);
    const ends=new Map(vertices.filter(p=>Math.abs(boundaryValue(line,p))<1e-8).map(p=>[svgPoint(p),p]));
    return {line,vertices,ends:[...ends.values()]};
  });
  return <svg viewBox="0 0 340 298" width="340" height="298" role="img"
    aria-label="Graph of the boundary lines. The shaded regions are unwanted." style={{maxWidth:"100%",height:"auto"}}>
    <rect x={X(-8)} y={Y(8)} width="256" height="256" fill="white" stroke="#a8b4bf" />
    <g stroke="#d6dee4">
      {ticks.map(i=><path key={i} d={`M${X(i)} ${Y(-8)}V${Y(8)} M${X(-8)} ${Y(i)}H${X(8)}`} />)}
    </g>
    {regions.map(({vertices},i)=><polygon key={i} points={vertices.map(svgPoint).join(" ")}
      fill="#8e9aa8" fillOpacity=".43" data-shaded-side="unwanted" />)}
    <path d={`M${X(-8)} ${Y(0)}H${X(8)} M${X(0)} ${Y(-8)}V${Y(8)}`} fill="none" stroke="#526577" />
    <g fill="#21384d" fontSize="11" textAnchor="middle">
      {ticks.filter(i=>i!==0).map(i=><text key={i} x={X(i)} y="289">{i}</text>)}
      {ticks.filter(i=>i!==0).map(i=><text key={i} x="28" y={Y(i)+4}>{i}</text>)}
      <text x="311" y={Y(0)+4}>x</text><text x={X(0)+9} y="13">y</text>
    </g>
    {regions.map(({line,ends},i)=>{
      const strict=line.op==="<"||line.op===">";
      return <polyline key={i} points={ends.map(svgPoint).join(" ")} fill="none" stroke="#1b6b65" strokeWidth="2.5"
        strokeDasharray={strict?"6 4":undefined} data-boundary={strict?"strict":"inclusive"} />;
    })}
    {point && <circle cx={X(point[0])} cy={Y(point[1])} r="5" stroke="white" strokeWidth="1.5" fill="#3056a3" />}
  </svg>;
}

export default function IgcseInequalitiesExplorer({lab,title,controls}:{
  lab:InequalitiesLab; title:string; controls:InequalitiesControl[];
}) {
  const [values,setValues]=useState(()=>Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [guess,setGuess]=useState("");
  const [attempt,setAttempt]=useState<"correct"|"retry"|"reveal">();
  const prediction=inequalitiesPrediction(lab,values);
  const showAnswer=attempt==="correct"||attempt==="reveal";
  const diagram=prediction.diagram;
  const placeholder={interval:"For example x <= 3",number:"Exact value",membership:"Yes or no",symbol:"<, <=, > or >="}[prediction.format];

  function edit(value:string) {
    setGuess(value);
    setAttempt(undefined);
  }

  function change(key:string,value:string|number) {
    setValues(previous=>({...previous,[key]:value}));
    edit("");
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-inequalities-lab={lab}>
    <h3>{title}</h3>
    <div className={styles.controls}>{controls.map(control=>"values" in control
      ? <label key={control.key}>{control.label}<select value={values[control.key]} onChange={event=>change(control.key,event.currentTarget.value)}>
        {control.values.map(value=><option key={value}>{value}</option>)}
      </select></label>
      : <label key={control.key}>{control.label} <span aria-hidden="true">{values[control.key]}</span>
        <input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]}
          onChange={event=>change(control.key,Number(event.currentTarget.value))} />
      </label>)}</div>
    <p>{prediction.prompt} {prediction.problem && <Formula tex={prediction.problem} />}</p>
    {diagram?.kind==="region" && <Region boundaries={diagram.boundaries} point={diagram.point} />}
    {diagram?.kind==="number-line" && (diagram.showBeforeAnswer||showAnswer) && <NumberLine interval={diagram.interval} />}
    <form className={styles.controls} onSubmit={event=>{
      event.preventDefault();
      if(guess.trim())setAttempt(checkInequalitiesPrediction(prediction,guess)?"correct":"retry");
    }}>
      <label>Your prediction<input value={guess} placeholder={placeholder} onChange={event=>edit(event.currentTarget.value)} /></label>
      <button type="submit" disabled={!guess.trim()}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </form>
    {attempt && <p role="status">{showAnswer
      ? <>{attempt==="correct"?"Correct. ":"Answer. "}<Formula tex={prediction.answer} /></>
      : "Try again. Check the direction and whether equality is allowed."}</p>}
    {showAnswer && <table><tbody>{prediction.steps.map(([label,tex])=><tr key={label}>
      <th scope="row">{label}</th><td><Formula tex={tex} /></td>
    </tr>)}</tbody></table>}
  </section>;
}
