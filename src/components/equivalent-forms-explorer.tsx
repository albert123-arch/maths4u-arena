"use client";

import { useState } from "react";
import { checkExact } from "@/lib/exact-answer";
import { recurringFraction, type IgcseAnswerFormat } from "@/lib/igcse-answer-format";
import { decimalFraction, divisionStep, reducedFraction, terminatingDecimal, type EquivalentFormsLab } from "@/lib/equivalent-forms-model";
import type { PowerMethod } from "@/lib/powers-roots-model";
import { MathContent } from "./ui";
import styles from "./number-types-explorer.module.css";

const titles = {
  bar: "Fraction bar explorer", eq: "Equivalent fraction challenge", mix: "Mixed number builder", grid: "Hundred grid lab",
  cv: "Place value and conversion studio", rec: "Recurring alignment lab", ld: "Long division and remainder lab", method: "Choose the method",
};
const simplest = { kind: "simplest-fraction", allowInteger: true } as const;
const decimal = { kind: "decimal-form", allowInteger: true } as const;
const percent = { kind: "percent" } as const;
type Prediction = [label: string, expected: string, format?: IgcseAnswerFormat];

function matches(input: string, expected: string, format?: IgcseAnswerFormat) {
  try {
    return checkExact({ key: "answer", label: "Prediction", type: "number", expected, igcse_format: format }, input);
  } catch { return false; }
}

function BarModel({ bars }: { bars: [shaded: number, denominator: number][] }) {
  return <svg role="img" aria-label="Equal-width fraction bars" viewBox={`0 0 360 ${bars.length * 31}`} style={{ width: "100%", maxWidth: 420 }}>
    {bars.map(([shaded, denominator], row) => Array.from({ length: denominator }, (_, i) =>
      <rect key={`${row}-${i}`} x={4 + i * (352 / denominator)} y={2 + row * 31} width={352 / denominator}
        height={22} fill={i < shaded ? "#9bd9c9" : "#f4f7f9"} stroke="#324c63" />))}
  </svg>;
}

function fractionString(n: bigint, d: bigint) {
  return d === BigInt(1) ? String(n) : n + "/" + d;
}

export default function EquivalentFormsExplorer({ lab, methods = [] }: { lab: EquivalentFormsLab; methods?: PowerMethod[] }) {
  const [value, setValue] = useState(lab === "grid" ? 37 : lab === "mix" ? 13 : lab === "ld" ? 4 : 3);
  const [denominator, setDenominator] = useState(lab === "ld" ? 15 : 5);
  const [scale, setScale] = useState(2);
  const [scenario, setScenario] = useState("0.0048");
  const [repeat, setRepeat] = useState("0.1(6)");
  const [methodIndex, setMethodIndex] = useState(0);
  const [digits, setDigits] = useState("");
  const [history, setHistory] = useState<number[]>([]);
  const [guess, setGuess] = useState<string[]>([]);
  const [result, setResult] = useState("");
  const [shown, setShown] = useState(false);
  const reset = () => { setGuess([]); setResult(""); setShown(false); };
  const resetDivision = () => { setDigits(""); setHistory([]); reset(); };
  const control = (label: string, current: number, min: number, max: number, change: (n: number) => void) =>
    <label>{label} <output>{current}</output><input type="range" min={min} max={max} value={current} onChange={event => {
      change(Number(event.currentTarget.value)); resetDivision();
    }} /></label>;
  const tex = (value: string) => <MathContent html={`<p>\\( ${value} \\)</p>`} />;
  const answer = (i: number, value: string) => {
    const next = [...guess]; next[i] = value; setGuess(next); setResult(""); setShown(false);
  };
  const prediction = (predictions: Prediction[], explanation: string) => <div className={styles.controls}>
    {predictions.map(([label], i) => <label key={label}>{label}<input value={guess[i] ?? ""}
      onChange={event => answer(i, event.currentTarget.value)} /></label>)}
    <button type="button" disabled={!predictions.every((_, i) => guess[i]?.trim())} onClick={() => {
      const correct = predictions.every(([, expected, format], i) => matches(guess[i], expected, format));
      setResult(correct ? "Correct. " + explanation : "Check the exact value and the requested form.");
      setShown(correct);
    }}>Check prediction</button>
    <button type="button" onClick={() => { setResult(explanation); setShown(true); }}>Reveal</button>
  </div>;
  const selected = methods[methodIndex];
  const n = BigInt(value), d = BigInt(denominator);
  const shaded = reducedFraction(n, BigInt(100));
  const converted = decimalFraction(scenario);
  const recurring = recurringFraction(repeat)!;
  const [head, repeated] = repeat.split("(");
  const prefixLength = head.split(".")[1].length, cycleLength = repeated.length - 1;
  const remainder = history.at(-1) ?? value % denominator;
  const step = divisionStep(remainder, denominator);
  const repeats = remainder !== 0 && history.length > 0 && [value % denominator, ...history.slice(0, -1)].includes(remainder);
  const mixed = reducedFraction(n, d);

  return <section className={"card " + styles.explorer} aria-label={titles[lab]} data-equivalent-forms-lab={lab}>
    <h3>{titles[lab]}</h3>
    {(lab === "bar" || lab === "eq") && <>
      <div className={styles.controls}>
        {control("Numerator", value, 0, denominator, setValue)}
        {control("Denominator", denominator, 2, 12, next => { setDenominator(next); setValue(Math.min(value, next)); })}
        {control("Split factor", scale, 2, 5, setScale)}
      </div>
      {tex(`\\frac{${value}}{${denominator}} = \\frac{?}{${denominator * scale}}`)}
      <BarModel bars={[[value, denominator], [shown ? value * scale : 0, denominator * scale]]} />
      {prediction([["New numerator", String(value * scale)]], `Multiply both terms by ${scale}. The new numerator is ${value * scale}.`)}
    </>}
    {lab === "mix" && <>
      <div className={styles.controls}>
        {control("Number of pieces", value, 0, 24, setValue)}{control("Pieces per whole", denominator, 3, 9, setDenominator)}
      </div>
      <BarModel bars={Array.from({ length: Math.max(1, Math.ceil(value / denominator)) }, (_, i) =>
        [Math.min(denominator, value - denominator * i), denominator])} />
      {tex(`\\frac{${value}}{${denominator}}`)}
      {prediction([["Mixed number", fractionString(mixed.n, mixed.d), { kind: "mixed-number" }]],
        `${Math.floor(value / denominator)} wholes and ${value % denominator} of the original pieces remain. Reduce the remainder fraction.`)}
    </>}
    {lab === "grid" && <>
      {control("Shaded cells", value, 0, 100, setValue)}
      <svg role="img" aria-label="Hundred square" viewBox="0 0 200 200" style={{ width: "min(100%, 13rem)" }}>
        {Array.from({ length: 100 }, (_, i) => <rect key={i} x={(i % 10) * 20} y={Math.floor(i / 10) * 20}
          width={20} height={20} fill={i < value ? "#9bd9c9" : "#f4f7f9"} stroke="#324c63" />)}
      </svg>
      {prediction([["Percentage", String(value), percent], ["Fraction", fractionString(shaded.n, shaded.d), simplest]],
        `${value}% equals ${fractionString(shaded.n, shaded.d)}.`)}
    </>}
    {lab === "cv" && <>
      <label>Given value<select value={scenario} onChange={event => { setScenario(event.currentTarget.value); reset(); }}>
        {["0.0048", "0.35%", "2.35", "0", "0.0700", "125%"].map(value => <option key={value}>{value}</option>)}
      </select></label>
      {prediction([
        ["Fraction", fractionString(converted.n, converted.d), simplest],
        ["Decimal", terminatingDecimal(converted.n, converted.d)!, decimal],
        ["Percentage", terminatingDecimal(converted.n * BigInt(100), converted.d)!, percent],
      ], `${fractionString(converted.n, converted.d)} = ${terminatingDecimal(converted.n, converted.d)} = ${terminatingDecimal(converted.n * BigInt(100), converted.d)}%.`)}
    </>}
    {lab === "rec" && <>
      <label>Recurring example<select value={repeat} onChange={event => { setRepeat(event.currentTarget.value); reset(); }}>
        {["0.1(6)", "0.(09)", "1.6(27)", "0.4(18)"].map(value => <option key={value}>{value}</option>)}
      </select></label>
      {tex(`x=${head}\\overline{${repeated.slice(0, -1)}}`)}
      {prediction([["Smaller multiplier", String(10 ** prefixLength)], ["Larger multiplier", String(10 ** (prefixLength + cycleLength))],
        ["Reduced fraction", fractionString(recurring.numerator, recurring.denominator), simplest]],
      `Multiply by ${10 ** prefixLength} and ${10 ** (prefixLength + cycleLength)}, subtract aligned tails and reduce to ${fractionString(recurring.numerator, recurring.denominator)}.`)}
    </>}
    {lab === "ld" && <>
      <div className={styles.controls}>{control("Dividend", value, 1, 25, setValue)}{control("Divisor", denominator, 2, 25, setDenominator)}</div>
      <p>Quotient so far {Math.floor(value / denominator)}.{digits}. Current remainder {remainder}.</p>
      {remainder === 0 ? <p>The decimal terminates.</p> : repeats ? <p>The remainder has repeated. The same digits now recur.</p>
        : prediction([["Next digit", String(step.digit)], ["Next remainder", String(step.remainder)]],
          `${remainder} × 10 = ${step.digit} × ${denominator} + ${step.remainder}.`)}
      {shown && <button type="button" onClick={() => {
        setDigits(digits + step.digit); setHistory([...history, step.remainder]); reset();
      }}>Advance one digit</button>}
      <button type="button" onClick={resetDivision}>Reset division</button>
    </>}
    {lab === "method" && selected && <>
      <p>{selected[0]}</p>
      <div className={styles.controls}>
        <label>First step<select value={guess[0] ?? ""} onChange={event => answer(0, event.currentTarget.value)}>
          <option value="">Choose a method</option>{Array.from(new Set(methods.map(row => row[1]))).sort()
            .map(method => <option key={method}>{method}</option>)}</select></label>
        <button type="button" disabled={!guess[0]} onClick={() => setResult(guess[0] === selected[1]
          ? "Correct. " + selected[2] : "Consider the starting form and the requested result.")}>Check method</button>
        <button type="button" onClick={() => { setMethodIndex((methodIndex + 1) % methods.length); reset(); }}>Next scenario</button>
      </div>
    </>}
    <p role="status">{result}</p>
  </section>;
}
