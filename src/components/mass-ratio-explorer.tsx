"use client";

import { useState } from "react";
import { checkMassInUnit, checkMassRatio, massInUnit, ratioSharingFigure, type MassUnit } from "@/lib/ratio-proportion-model";
import { RatioDiagram } from "./ratio-proportion-explorer";
import styles from "./number-types-explorer.module.css";

type Result = "retry" | "correct" | "shown" | null;
const portions = ["A", "B", "C"] as const;
const parts = [2, 3, 5];
const totalParts = parts.reduce((total, part) => total + part, 0);

export default function MassRatioExplorer() {
  const [prediction, setPrediction] = useState("");
  const [pairResult, setPairResult] = useState<Result>(null);
  const [total, setTotal] = useState(1500);
  const [answers, setAnswers] = useState({ A: "", B: "", C: "" });
  const [answerUnit, setAnswerUnit] = useState<MassUnit>("g");
  const [displayUnit, setDisplayUnit] = useState<MassUnit>("g");
  const [shareResult, setShareResult] = useState<Result>(null);
  const perPart = total / totalParts;
  const figure = ratioSharingFigure(parts, perPart);
  const showPair = pairResult === "correct" || pairResult === "shown";
  const showShares = shareResult === "correct" || shareResult === "shown";

  function changeTotal(grams: number) {
    setTotal(grams);
    setAnswers({ A: "", B: "", C: "" });
    setShareResult(null);
  }

  const mass = (grams: number) => `${massInUnit(grams, displayUnit)} ${displayUnit}`;
  return <section className={`card ${styles.explorer}`} aria-label="Compare and share clay" data-ratio-lab="mass">
    <h3>Compare and share clay</h3>
    <p>Bag A holds <strong>0.3 kg</strong>. Bag B holds <strong>450 g</strong>. Predict the ratio of A to B.</p>
    <form className={styles.controls} onSubmit={event => {
      event.preventDefault();
      setPairResult(checkMassRatio(prediction, 300, 450) ? "correct" : "retry");
    }}>
      <label>Ratio of A to B
        <input value={prediction} maxLength={60} placeholder="e.g. 1:2"
          onChange={event => { setPrediction(event.currentTarget.value); setPairResult(null); }} />
      </label>
      <button disabled={!prediction.trim()}>Check ratio</button>
      {pairResult === "retry" && <button type="button" onClick={() => setPairResult("shown")}>Show the comparison</button>}
    </form>
    {pairResult === "retry" && <p role="status">Put both masses in the same unit first. One kilogram is 1,000 grams.</p>}
    {showPair && <p role="status">{pairResult === "correct" && "Correct. "}Bag A holds {mass(300)} and bag B holds {mass(450)}. The ratio is 2:3 in either unit.</p>}

    <h4>Share a new bag</h4>
    <p>Split the clay between portions A, B and C in the ratio <strong>2:3:5</strong>. Predict all three masses in the unit you choose.</p>
    <div className={styles.controls}>
      <label>Total mass
        <select value={total} onChange={event => changeTotal(Number(event.currentTarget.value))}>
          <option value={1000}>1 kg</option><option value={1500}>1.5 kg</option><option value={2000}>2 kg</option>
        </select>
      </label>
      <button type="button" onClick={() => { changeTotal(1500); setAnswerUnit("g"); }}>Reset the share</button>
    </div>
    <form className={styles.controls} onSubmit={event => {
      event.preventDefault();
      setShareResult(portions.every((portion, index) => checkMassInUnit(answers[portion], figure.shares[index], answerUnit)) ? "correct" : "retry");
    }}>
      <label>Enter masses in
        <select value={answerUnit} onChange={event => {
          setAnswerUnit(event.currentTarget.value === "kg" ? "kg" : "g");
          setShareResult(null);
        }}><option value="g">Grams (g)</option><option value="kg">Kilograms (kg)</option></select>
      </label>
      {portions.map(portion => <label key={portion}>Portion {portion}
        <input value={answers[portion]} maxLength={60} onChange={event => {
          setAnswers({ ...answers, [portion]: event.currentTarget.value });
          setShareResult(null);
        }} />
      </label>)}
      <button disabled={portions.some(portion => !answers[portion].trim())}>Check shares</button>
      {shareResult === "retry" && <button type="button" onClick={() => setShareResult("shown")}>Show the shares</button>}
    </form>
    {shareResult === "retry" && <p role="status">Add the ratio terms to find the number of equal parts. Find the mass of one part in your chosen unit.</p>}
    {(showPair || showShares) && <div className={styles.controls}>
      <label>Show masses in
        <select value={displayUnit} onChange={event => setDisplayUnit(event.currentTarget.value === "kg" ? "kg" : "g")}>
          <option value="g">Grams (g)</option><option value="kg">Kilograms (kg)</option>
        </select>
      </label>
    </div>}
    {showShares && <div className={styles.explorerResult}>
      <p role="status">{shareResult === "correct" && "Correct. "}One part is {mass(perPart)}.</p>
      <RatioDiagram figure={{ kind: "strip", parts }} />
      <table>
        <thead><tr><th scope="col">Portion</th><th scope="col">Equal parts</th><th scope="col">Mass</th></tr></thead>
        <tbody>{portions.map((portion, index) => <tr key={portion}>
          <th scope="row">{portion}</th><td>{parts[index]}</td><td>{mass(figure.shares[index])}</td>
        </tr>)}</tbody>
      </table>
      <p>Why do the numbers for the masses change while the ratio stays 2:3:5?</p>
    </div>}
  </section>;
}
