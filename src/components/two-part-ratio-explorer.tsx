"use client";

import { useId, useState } from "react";
import { compareRationalValues } from "@/lib/igcse-answer-format";
import { splitWholeItems, twoPartRatio } from "@/lib/ratio-proportion-model";
import styles from "./number-types-explorer.module.css";

export default function TwoPartRatioExplorer() {
  const stripes = useId();
  const [total, setTotal] = useState("30");
  const [green, setGreen] = useState("");
  const [white, setWhite] = useState("");
  const [result, setResult] = useState<"retry" | "correct" | "explanation">();
  const split = /^\d{1,3}$/.test(total.trim()) && Number(total) <= 100
    ? splitWholeItems(Number(total), ...twoPartRatio) : undefined;
  const showModel = split && (result === "correct" || result === "explanation");

  function changeTotal(value: string) {
    setTotal(value);
    setGreen("");
    setWhite("");
    setResult(undefined);
  }

  function checkPrediction() {
    if (!split) return;
    const correct = compareRationalValues(green, String(split.first)) === 0
      && compareRationalValues(white, String(split.second)) === 0;
    setResult(correct ? "correct" : "retry");
  }

  return <section className={`card ${styles.explorer}`} aria-label="Share the garden tiles" data-ratio-lab="two-part">
    <h3>Share the garden tiles</h3>
    <p>A sign for the school garden uses green and white tiles in the ratio <strong>2:3</strong>. How many of each colour will it use?</p>
    <div className={styles.controls}>
      <label>Total tiles
        <input inputMode="numeric" value={total} onChange={event => changeTotal(event.currentTarget.value)} />
      </label>
      <button type="button" onClick={() => changeTotal("30")}>Reset to 30 tiles</button>
    </div>
    {!split && <p role="status">Enter a multiple of 5 from 5 to 100. Each of the five equal parts needs a whole number of tiles.</p>}
    <form className={styles.controls} onSubmit={event => { event.preventDefault(); checkPrediction(); }}>
      <label>Green tiles
        <input inputMode="numeric" value={green} onChange={event => { setGreen(event.currentTarget.value); setResult(undefined); }} />
      </label>
      <label>White tiles
        <input inputMode="numeric" value={white} onChange={event => { setWhite(event.currentTarget.value); setResult(undefined); }} />
      </label>
      <button disabled={!split || !green.trim() || !white.trim()}>Check prediction</button>
      {result === "retry" && <button type="button" onClick={() => setResult("explanation")}>Show explanation</button>}
    </form>
    {result === "retry" && <p role="status">Count all five parts first. How many tiles are in one part?</p>}
    {showModel && <div className={styles.explorerResult}>
      <p role="status">{result === "correct" && "Correct. "}One part is {split.perPart} tiles. There are {split.first} green tiles and {split.second} white tiles.</p>
      <svg viewBox="0 0 350 86" width="100%" role="img" aria-label={`Two green parts and three white parts, with ${split.perPart} tiles in each part`}>
        <defs>
          <pattern id={stripes} width="7" height="7" patternUnits="userSpaceOnUse">
            <rect width="7" height="7" fill="#fff" />
            <path d="M0 7L7 0" stroke="#c9d2da" />
          </pattern>
        </defs>
        <text x="70" y="18" textAnchor="middle" fill="currentColor" fontSize="16">Green</text>
        <text x="245" y="18" textAnchor="middle" fill="currentColor" fontSize="16">White</text>
        {Array.from({ length: 5 }, (_, index) => <g key={index}>
          <rect x={index * 70 + 2} y="27" width="66" height="43" rx="4" stroke="#2c5b4a" strokeWidth="2"
            fill={index < 2 ? "#bde1ce" : `url(#${stripes})`} />
          <text x={index * 70 + 35} y="53" textAnchor="middle" fill="#162424" fontSize="15">
            {split.perPart}
          </text>
        </g>)}
      </svg>
      <details>
        <summary>Read the numbers in a table</summary>
        <table>
          <thead><tr><th scope="col">Colour</th><th scope="col">Equal parts</th><th scope="col">Tiles</th></tr></thead>
          <tbody><tr><th scope="row">Green</th><td>2</td><td>{split.first}</td></tr>
            <tr><th scope="row">White</th><td>3</td><td>{split.second}</td></tr></tbody>
        </table>
      </details>
      <p>The green tiles are {split.firstFraction} of the whole sign. Change the total and predict again. What stays the same?</p>
    </div>}
  </section>;
}
