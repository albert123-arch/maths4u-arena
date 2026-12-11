"use client";

import { useState } from "react";
import { checkRatesPrediction, ratesPrediction, type RatesControl, type RatesFigure, type RatesLab, type RatesMethod } from "@/lib/igcse-rates-model";
import styles from "./number-types-explorer.module.css";

function RatesDiagram({ figure }: { figure: RatesFigure }) {
  switch (figure.kind) {
    case "table":
      return <table><tbody>{figure.rows.map(([label,reading])=><tr key={label}>
        <th scope="row">{label}</th><td>{reading}</td>
      </tr>)}</tbody></table>;
    case "tank":
      return <svg role="img" aria-label={`Tank contents change from ${figure.initial} to ${figure.final} litres`} width="100%" viewBox="0 0 320 150">
        {[figure.initial,figure.final].map((volume,index) => {
          const x = 48+148*index;
          const fill = 92*volume/figure.capacity;
          return <g key={index} fontSize="14">
            <rect x={x} y="16" width="76" height="92" fill="none" stroke="currentColor" />
            <rect x={x+1} y={108-fill} width="74" height={fill} fill="#a4d9ee" />
            <text x={x+38} y="128" textAnchor="middle" fill="currentColor">{index===0 ? "Before" : "After"}</text>
            <text x={x+38} y="146" textAnchor="middle" fill="currentColor">{volume} L</text>
          </g>;
        })}
      </svg>;
    case "bars": {
      const max = Math.max(...figure.sizes);
      return <svg role="img" aria-label={figure.labels.map((label,index)=>`${label}: ${figure.readings[index]} ${figure.unit}`).join(", ")}
        width="100%" viewBox="0 0 340 110">
        {figure.sizes.map((size,index)=>{
          const y = 53*index;
          const width = 188*size/max;
          return <g key={index} fill="currentColor" fontSize="14">
            <text x="12" y={16+y}>{figure.labels[index]}</text>
            <rect x="12" y={22+y} width={width} height="20" rx="2"
              fill={index===0 ? "#cbe5f4" : "#bdf0db"} stroke={index===0 ? "#276387" : "#17654e"} />
            <text x={22+width} y={37+y}>{figure.readings[index]} {figure.unit}</text>
          </g>;
        })}
      </svg>;
    }
    case "cuboid": {
      const x = 51, y = 61, w = 19*figure.length, h = 14*figure.height;
      const dx = 8*figure.width, dy = 5*figure.width;
      return <svg role="img" aria-label={`Cuboid ${figure.length} by ${figure.width} by ${figure.height} centimetres`}
        width="100%" viewBox="0 0 320 176">
        <polygon points={`${x},${y} ${x+dx},${y-dy} ${x+w+dx},${y-dy} ${x+w},${y}`} fill="#bdf0db" stroke="#17654e" />
        <polygon points={`${x+w},${y} ${x+w+dx},${y-dy} ${x+w+dx},${y+h-dy} ${x+w},${y+h}`} fill="#a4d9ee" stroke="#276387" />
        <rect x={x} y={y} width={w} height={h} fill="#cbe5f4" stroke="#276387" />
        <g fill="currentColor" fontSize="14">
          <text x={x+w/2} y={y+h+20} textAnchor="middle">{figure.length} cm</text>
          <text x={x+w+dx+8} y={y+h/2-dy/2}>{figure.height} cm</text>
          <text x={x+dx/2} y={y-dy-10} textAnchor="middle">{figure.width} cm</text>
        </g>
      </svg>;
    }
    case "timeline": {
      const [first,stop,second] = figure.times;
      const px = 286/(first+stop+second);
      return <svg role="img" aria-label={`Journey timeline of ${first} minutes, ${stop} minutes stopped and ${second} minutes`}
        width="100%" viewBox="0 0 320 94">
        <rect x="17" y="18" width={first*px} height="24" fill="#cbe5f4" stroke="#276387" />
        {stop>0 && <rect x={17+first*px} y="18" width={stop*px} height="24" fill="#f9e9b4" stroke="#895711" />}
        <rect x={17+(first+stop)*px} y="18" width={second*px} height="24" fill="#bdf0db" stroke="#17654e" />
        <g fill="currentColor" fontSize="14" textAnchor="middle">
          <text x="60" y="64">{first} min</text><text x="60" y="83">{figure.distances[0]} km</text>
          <text x="160" y="64">{stop} min</text><text x="160" y="83">Stopped</text>
          <text x="260" y="64">{second} min</text><text x="260" y="83">{figure.distances[1]} km</text>
        </g>
      </svg>;
    }
  }
}

export default function IgcseRatesExplorer({ lab, title, controls, methods = [] }: {
  lab: RatesLab; title: string; controls: RatesControl[]; methods?: RatesMethod[];
}) {
  const [values,setValues] = useState(() => Object.fromEntries(controls.map(control=>[control.key,control.value])));
  const [guess,setGuess] = useState("");
  const [attempt,setAttempt] = useState<"correct" | "retry" | "reveal">();
  const prediction = ratesPrediction(lab,values,methods);
  const showAnswer = attempt === "correct" || attempt === "reveal";

  function edit(value: string) {
    setGuess(value);
    setAttempt(undefined);
  }

  function change(key: string, value: string | number) {
    setValues(previous=>({ ...previous,[key]:value }));
    edit("");
  }

  return <section className={"card "+styles.explorer} aria-label={title} data-rates-lab={lab}>
    <h3>{title}</h3>
    <div className={styles.controls}>{controls.filter(control=>control.key!==prediction.hiddenControl).map(control => "options" in control
      ? <label key={control.key}>{control.label}<select value={values[control.key]} onChange={event=>change(control.key,event.currentTarget.value)}>
        {control.options.map(([id,label])=><option key={id} value={id}>{label}</option>)}
      </select></label>
      : <label key={control.key}>{control.label} <span aria-hidden="true">{values[control.key]}</span>
        <input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]}
          onChange={event=>change(control.key,Number(event.currentTarget.value))} />
      </label>)}</div>
    <p>{prediction.prompt}</p>
    <div className={styles.controls}>
      {prediction.options
        ? <label>Your prediction<select value={guess} onChange={event=>edit(event.currentTarget.value)}>
          <option value="">Choose an answer</option>{prediction.options.map(answer=><option key={answer}>{answer}</option>)}
        </select></label>
        : <label>Your prediction<input value={guess} onChange={event=>edit(event.currentTarget.value)} /></label>}
      <button type="button" disabled={!guess.trim()} onClick={()=>setAttempt(checkRatesPrediction(prediction,guess) ? "correct" : "retry")}>Check prediction</button>
      <button type="button" onClick={()=>setAttempt("reveal")}>Show explanation</button>
    </div>
    {attempt && <p role="status">{showAnswer
      ? (attempt === "correct" ? "Correct. " : "Answer. ")+prediction.answer+". "+prediction.explanation
      : "Try again. Check that the quantities use matching time, distance or volume units."}</p>}
    {showAnswer && prediction.figure && <div style={{maxWidth:"28rem"}}><RatesDiagram figure={prediction.figure} /></div>}
  </section>;
}
