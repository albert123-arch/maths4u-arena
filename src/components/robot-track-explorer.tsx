"use client";

import { useState } from "react";
import { finishMark, robotB, robotSpeeds, robotStarts, robotTrackCases, robotTrackModel } from "@/lib/0862-robot-track-model";
import PracticalGraphsPlot from "./practical-graphs-plot";
import styles from "./number-types-explorer.module.css";

const title = "Will the robots meet before the finish?";
const outcomes = {
  before: "They meet before the finish",
  finish: "They meet exactly at the finish",
  no: "They do not meet",
};

export default function RobotTrackExplorer() {
  const [robotA, setRobotA] = useState(robotTrackCases.chase);
  const [prediction, setPrediction] = useState("");
  const [checked, setChecked] = useState(false);
  const model = robotTrackModel(robotA.start, robotA.speed);

  function changeCase(next: typeof robotA) {
    setRobotA(next);
    setPrediction("");
    setChecked(false);
  }

  return <section className={"card " + styles.explorer} aria-label={title}>
    <h3>{title}</h3>
    <p>Both robots move away from the start towards the {finishMark} m finish at steady speeds.
      Robot B starts {robotB.start} m along the track and moves {robotB.speed} m each second.</p>
    <div className={styles.controls} role="group" aria-label="Compare cases">
      <button type="button" onClick={() => changeCase(robotTrackCases.chase)}>Chase</button>
      <button type="button" onClick={() => changeCase(robotTrackCases.parallel)}>Same speed</button>
      <button type="button" onClick={() => changeCase(robotTrackCases.finish)}>Start A at 0 m</button>
    </div>
    <div className={styles.controls}>
      <label>Robot A starting position (m)
        <select value={robotA.start} onChange={event => changeCase({ ...robotA, start: Number(event.currentTarget.value) })}>
          {robotStarts.map(start => <option key={start} value={start}>{start}</option>)}
        </select>
      </label>
      <label>Robot A speed (m/s)
        <select value={robotA.speed} onChange={event => changeCase({ ...robotA, speed: Number(event.currentTarget.value) })}>
          {robotSpeeds.map(speed => <option key={speed} value={speed}>{speed}</option>)}
        </select>
      </label>
    </div>
    <div className={styles.controls}>
      <label>Your prediction
        <select value={prediction} onChange={event => {
          setPrediction(event.currentTarget.value);
          setChecked(false);
        }}>
          <option value="">Choose an outcome</option>
          {Object.entries(outcomes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <button type="button" disabled={!prediction} onClick={() => setChecked(true)}>Check prediction</button>
    </div>
    <p role="status">{checked && <>
      <strong>{prediction === model.outcome ? "Correct. " : "Check the gap. "}</strong>
      {model.meeting
        ? `Both robots are ${model.meeting[1]} m from the start at ${model.meeting[0]} s. The meeting is ${model.outcome === "finish" ? "exactly at" : "before"} the finish.`
        : "They move the same distance each second, so the starting gap stays the same. The lines are parallel."}
    </>}</p>
    {checked && <div className={styles.explorerResult}>
      <p>Solid line: Robot A. Dashed line: Robot B. Dotted line: finish at {finishMark} m.</p>
      <PracticalGraphsPlot model={model.plot} />
      <table>
        <caption>Robot positions until B reaches the finish</caption>
        <thead><tr><th scope="col">Time (s)</th><th scope="col">A (m)</th><th scope="col">B (m)</th></tr></thead>
        <tbody>{model.rows.map(({ time, a, b }) => <tr key={time}>
          <th scope="row">{time}</th><td>{a ?? "Finished"}</td><td>{b}</td>
        </tr>)}</tbody>
      </table>
      <p>Use two points on the solid line to find how many metres A moves in one second.
        Compare Chase and Same speed. Only A’s speed changes. What happens to the gap each second?</p>
    </div>}
  </section>;
}
