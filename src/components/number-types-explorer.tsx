"use client";

import { useState } from "react";
import { checkExact } from "@/lib/exact-answer";
import { factorPairs, isPrimeLeaf, numberCards, numberFamilies, primeFactors, reciprocal, sharedFactors,
  sieveSteps, splitFactor, type NumberTypesLab } from "@/lib/number-types-model";
import { MathContent } from "./ui";
import styles from "./number-types-explorer.module.css";

const names: Record<NumberTypesLab, string> = {
  classifier: "Number classifier", place: "Place value studio", pairs: "Factor pair builder", sieve: "Prime sieve",
  tree: "Prime factor tree", shared: "Shared factors and cycles", powers: "Square and cube grid", reciprocal: "Reciprocal lab",
};
const predictions = {
  place: ["Change in value"], pairs: ["Number of factors"], shared: ["HCF", "LCM"], powers: ["Square", "Cube"],
  reciprocal: ["Reciprocal"], tree: ["Prime product"],
};
const sieve = sieveSteps();
const numberField = { key: "prediction", label: "Prediction", type: "number" };

function equal(input: string, expected: string) {
  if (expected === "undefined") return /^(?:undefined|none)$/i.test(input.trim());
  try {
    return checkExact({ ...numberField, expected }, input);
  } catch { return false; }
}

export default function NumberTypesExplorer({ lab }: { lab: NumberTypesLab }) {
  const [a, setA] = useState(lab === "place" ? 5_040_726 : lab === "pairs" ? 36 : lab === "tree" ? 264 : lab === "shared" ? 36 : lab === "reciprocal" ? -4 : lab === "classifier" ? 0 : 5);
  const [b, setB] = useState(lab === "shared" ? 60 : lab === "reciprocal" ? 9 : 4);
  const [position, setPosition] = useState(4);
  const [prediction, setPrediction] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [families, setFamilies] = useState<string[]>([]);
  const [step, setStep] = useState(0);
  const [sharedMode, setSharedMode] = useState("powers");
  const [leaves, setLeaves] = useState([a]);
  const [leaf, setLeaf] = useState(0);
  const [split, setSplit] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");
  const reset = () => { setPrediction([]); setRevealed(false); setFeedback(""); };
  const input = (label: string, value: number, min: number, max: number, set: (n: number) => void) => (
    <label>{label}<input type="number" value={value} min={min} max={max} onChange={event => {
      const next = event.currentTarget.valueAsNumber;
      if (Number.isInteger(next) && next >= min && next <= max) { set(next); reset(); }
    }} /></label>
  );
  const card = numberCards[a] ?? numberCards[0];
  const pairs = lab === "pairs" ? factorPairs(a) : [];
  const shared = lab === "shared" ? sharedFactors(a, b) : { hcf: 1, lcm: 1 };
  const inverse = lab === "reciprocal" ? reciprocal(a, b) : null;
  const delta = lab === "place" ? (b - Math.floor(a / 10 ** position) % 10) * 10 ** position : 0;
  const values: Partial<Record<NumberTypesLab, string[]>> = {
    place: [String(delta)], pairs: [String(pairs.reduce((count, [d, q]) => count + (d === q ? 1 : 2), 0))],
    shared: [String(shared.hcf), String(shared.lcm)], powers: [String(a * a), String(a ** 3)],
    reciprocal: [inverse ? inverse.join("/") : "undefined"], tree: [primeFactors(lab === "tree" ? a : 1).join(" × ") || "1"],
  };
  const labels = lab in predictions ? predictions[lab as keyof typeof predictions] : [];
  function reveal() {
    setRevealed(true);
    if (lab === "classifier") {
      setFeedback(families.length === card.families.length && card.families.every(family => families.includes(family))
        ? "Correct." : "Compare your choices with the complete classification.");
      return;
    }
    if (lab === "tree") {
      let correct = a === 1 && prediction[0]?.trim() === "1";
      if (a > 1 && prediction[0]?.trim()) {
        try {
          correct = checkExact({ ...numberField, expected: String(a), igcse_format: { kind: "prime-product", indexForm: false } }, prediction[0]);
        } catch { correct = false; }
      }
      setFeedback(correct ? "Correct." : "Each leaf in the product must be prime.");
      return;
    }
    if (prediction.some(value => value.trim())) {
      setFeedback(values[lab]?.every((value, index) => equal(prediction[index] ?? "", value))
        ? "Correct." : "Compare your prediction with the result.");
    }
  }

  return <section className={"card " + styles.explorer} aria-label={names[lab]} data-number-types-lab={lab}>
    <h3>{names[lab]}</h3>
    <div className={styles.controls}>
      {lab === "classifier" && <label>Exact value<select value={a < numberCards.length ? a : 0}
        onChange={event => { setA(Number(event.target.value)); setFamilies([]); reset(); }}>
        {numberCards.map(({ label }, i) => <option key={label} value={i}>{label}</option>)}
      </select></label>}
      {lab === "place" && <>{input("Starting number", a, 0, 9_999_999_999, setA)}
        {input("Place exponent", position, 0, 9, setPosition)}{input("Replacement digit", b, 0, 9, setB)}
        <p>{a.toLocaleString("en-GB")}</p></>}
      {lab === "pairs" && input("Positive integer", a, 1, 144, setA)}
      {lab === "shared" && <>{input("First integer", a, 1, 120, setA)}{input("Second integer", b, 1, 120, setB)}
        <label>Representation<select value={sharedMode} onChange={event => setSharedMode(event.target.value)}>
          <option value="powers">Prime factors</option><option value="packs">Identical packs</option><option value="events">Repeating events</option>
        </select></label></>}
      {lab === "powers" && input("Side length", a, 1, 15, setA)}
      {lab === "reciprocal" && <>{input("Numerator", a, -15, 15, setA)}{input("Denominator", b, 1, 15, setB)}</>}
      {lab === "tree" && input("Starting integer", a, 1, 360, n => { setA(n); setLeaves([n]); setLeaf(0); setHistory([]); })}
    </div>
    {lab === "classifier" && <fieldset className={styles.controls}><legend>Choose every family that applies</legend>
      {numberFamilies.map(family => <label key={family}><input type="checkbox" checked={families.includes(family)}
        onChange={event => {
          setFamilies(event.target.checked ? [...families, family] : families.filter(value => value !== family));
          setRevealed(false);
        }} />{family}</label>)}
    </fieldset>}
    {lab === "tree" && <>
      <div className={styles.controls}>
        <label>Leaf to split<select value={leaf} onChange={event => { setLeaf(Number(event.target.value)); reset(); }}>
          {leaves.map((n, i) => <option key={i} value={i}>{n}{isPrimeLeaf(n) ? " (prime)" : ""}</option>)}
        </select></label>
        <label>Proper factor<input inputMode="numeric" value={split} onChange={event => setSplit(event.target.value)} /></label>
        <button type="button" disabled={leaves[leaf] === 1 || isPrimeLeaf(leaves[leaf])} onClick={() => {
          const children = splitFactor(leaves[leaf], Number(split));
          if (!children) { setFeedback("Enter a proper factor of the selected leaf."); return; }
          setHistory([...history, leaves[leaf] + " = " + children.join(" × ")]);
          setLeaves([...leaves.slice(0, leaf), ...children, ...leaves.slice(leaf + 1)]);
          setSplit("");
          reset();
        }}>Split leaf</button>
      </div>
      {history.length > 0 && <ul>{history.map((entry, index) => <li key={index}>{entry}</li>)}</ul>}
    </>}
    {lab === "sieve" && <>
      <p>{step === 0 ? "Start by removing 1." : step < 5 ? "Predict which squares the next step will remove." : "The remaining numbers are prime."}</p>
      <div className={styles.grid} aria-label="Integers 1 to 100">{Array.from({ length: 100 }, (_, i) =>
        <span className={sieve[step].includes(i + 1) ? styles.crossed : undefined} key={i}>{i + 1}</span>)}</div>
      <div className={styles.controls}><button type="button" disabled={step === 5} onClick={() => setStep(step + 1)}>
        {["Remove 1", "Remove multiples of 2", "Remove multiples of 3", "Remove multiples of 5", "Remove multiples of 7", "Complete"][step]}
      </button><button type="button" onClick={() => setStep(0)}>Reset sieve</button></div>
      {step === 5 && <p role="status">Every composite up to 100 has a prime factor no greater than 10.</p>}
    </>}
    {lab !== "sieve" && <>
      <div className={styles.controls}>
        {labels.map((label, i) => <label key={label}>Predict {label}<input value={prediction[i] ?? ""} onChange={event => {
          const next = [...prediction];
          next[i] = event.target.value;
          setPrediction(next);
          setRevealed(false);
        }} /></label>)}
        <button type="button" onClick={reveal}>Reveal and check</button>
      </div>
      <div role="status">
        {feedback && <p>{feedback}</p>}
        {revealed && <>
          {lab === "classifier" && <p>{card.families.join(", ")}. {card.reason}</p>}
          {values[lab] && <dl className={styles.results}>{labels.map((label, i) => <div key={label}><dt>{label}</dt><dd>{values[lab]![i]}</dd></div>)}</dl>}
          {lab === "place" && <p>New number { (a + delta).toLocaleString("en-GB") }.</p>}
          {lab === "pairs" && <p>Factor pairs {pairs.map(pair => pair.join(" × ")).join(", ")}.</p>}
          {lab === "shared" && sharedMode === "powers" && <p>{a} = {primeFactors(a).join(" × ") || "1"}, {b} = {primeFactors(b).join(" × ") || "1"}.</p>}
          {lab === "shared" && sharedMode === "packs" && <p>{shared.hcf} identical packs of {a / shared.hcf} and {b / shared.hcf}.</p>}
          {lab === "shared" && sharedMode === "events" && <p>Both cycles next meet after {shared.lcm} units of time.</p>}
          {lab === "powers" && <MathContent html={`<p>One layer has \\( ${a}^2 \\) cells. There are \\( ${a} \\) layers in the cube.</p>`} />}
          {lab === "reciprocal" && !inverse && <p>Zero has no reciprocal.</p>}
        </>}
      </div>
    </>}
  </section>;
}
