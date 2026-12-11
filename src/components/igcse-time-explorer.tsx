"use client";

import { useState } from "react";
import { formatClock } from "@/lib/igcse-clock-format";
import { checkTimePrediction, timePrediction, type TimeControl, type TimeFigure, type TimeLab } from "@/lib/igcse-time-model";
import styles from "./number-types-explorer.module.css";

function ClockFace({ minutes }: { minutes: number }) {
  const centre = 85;
  const position = (fraction: number, radius: number) => {
    const radians = 2*Math.PI*fraction;
    return [centre+radius*Math.sin(radians),centre-radius*Math.cos(radians)];
  };
  const hour = Math.floor(minutes/60)%12 || 12, minute = minutes%60;
  const [hx,hy] = position((minutes%720)/720,39), [mx,my] = position(minute/60,56);
  const hourPosition = minute ? `between ${hour} and ${hour%12+1}` : `at ${hour}`;
  const tick = Math.floor(minute/5) || 12;
  const minutePosition = minute%5 ? `${minute%5} small marks past ${tick}` : `at ${tick}`;
  return <svg role="img" aria-label={`Analogue clock. Short hand ${hourPosition}. Long hand ${minutePosition}.`}
    width="100%" viewBox="0 0 170 170" style={{maxWidth:"15rem"}}>
    <circle cx={centre} cy={centre} r="78" fill="#f8fbfd" stroke="#173b59" strokeWidth="2" />
    {Array.from({length:60},(_,index)=>{
      const [x1,y1]=position(index/60,index%5===0 ? 67 : 71), [x2,y2]=position(index/60,75);
      return <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#526d84" strokeWidth={index%5===0 ? 1.5 : 1} />;
    })}
    {Array.from({length:12},(_,index)=>{
      const [x,y]=position(index/12,58);
      return <text key={index} x={x} y={y} dy=".33em" fontSize="12" textAnchor="middle" fill="#19364c">{index||12}</text>;
    })}
    <path d={`M85 85 L${hx} ${hy}`} stroke="#173b59" strokeWidth="5" strokeLinecap="round" />
    <path d={`M85 85 L${mx} ${my}`} stroke="#186c61" strokeWidth="3" strokeLinecap="round" />
    <circle cx={centre} cy={centre} r="4" fill="#173b59" />
  </svg>;
}

function TimeDiagram({ figure }: { figure: TimeFigure }) {
  switch (figure.kind) {
    case "clock":
      return <ClockFace minutes={figure.minutes} />;
    case "table":
      return <table><tbody>{figure.rows.map(([label,value])=>
        <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table>;
    case "timetable":
      return <table>
        <thead><tr><th scope="col">Train</th><th scope="col">Departure</th></tr></thead>
        <tbody>{figure.departures.map((time,index)=><tr key={time}><th scope="row">{index+1}</th><td>{formatClock(time)}</td></tr>)}</tbody>
      </table>;
    case "timeline": {
      const midnight = figure.start+figure.duration>=1440 ? 32+256*(1440-figure.start)/figure.duration : undefined;
      return <svg role="img" aria-label={`Timeline from ${formatClock(figure.start)} for ${figure.duration} minutes`}
        width="100%" viewBox="0 0 320 110">
        <path d="M32 45 H288" stroke="currentColor" strokeWidth="2" />
        <circle cx="32" cy="45" r="4" fill="currentColor" /><circle cx="288" cy="45" r="4" fill="currentColor" />
        <g fontSize="14" fill="currentColor" textAnchor="middle">
          <text x="32" y="25">{formatClock(figure.start)}</text><text x="288" y="25">Finish</text>
          <text x="160" y="100">{figure.duration} minutes</text>
          {midnight!==undefined && <g>
            <path d={`M${midnight} 37 V56`} fill="none" stroke="#a0641e" strokeWidth="2" />
            <text x={Math.min(285,midnight)} y="75">00:00</text>
          </g>}
        </g>
      </svg>;
    }
  }
}

export default function IgcseTimeExplorer({ lab,title,controls }: { lab: TimeLab; title: string; controls: TimeControl[] }) {
  const [values,setValues] = useState(() => Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [guess,setGuess] = useState("");
  const [attempt,setAttempt] = useState<"correct" | "retry" | "reveal">();
  const prediction = timePrediction(lab,values);
  const showAnswer = attempt==="correct" || attempt==="reveal";
  const showFigure = prediction.figure && (prediction.figure.kind!=="table" || showAnswer);

  function edit(value: string) {
    setGuess(value);
    setAttempt(undefined);
  }

  function change(key: string,value: string | number) {
    setValues(previous=>({...previous,[key]:value}));
    edit("");
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-time-lab={lab}>
    <h3>{title}</h3>
    <div className={styles.controls}>{controls.map(control=>"values" in control
      ? <label key={control.key}>{control.label}<select value={values[control.key]} onChange={event=>change(control.key,event.currentTarget.value)}>
        {control.values.map(value=><option key={value}>{value}</option>)}
      </select></label>
      : <label key={control.key}>{control.label} <span aria-hidden="true">{values[control.key]}</span>
        <input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]}
          onChange={event=>change(control.key,Number(event.currentTarget.value))} />
      </label>)}</div>
    <p>{prediction.prompt}</p>
    {showFigure && prediction.figure && <div style={{maxWidth:"28rem"}}><TimeDiagram figure={prediction.figure} /></div>}
    <div className={styles.controls}>
      <label>Your prediction<input value={guess} onChange={event=>edit(event.currentTarget.value)} /></label>
      <button type="button" disabled={!guess.trim()} onClick={()=>setAttempt(checkTimePrediction(prediction,guess) ? "correct" : "retry")}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </div>
    {attempt && <p role="status">{showAnswer
      ? (attempt==="correct" ? "Correct. " : "Answer. ")+prediction.answer+". "+prediction.explanation
      : "Try again. Check the time units and the day or clock format requested."}</p>}
  </section>;
}
