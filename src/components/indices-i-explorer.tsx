"use client";

import { useState } from "react";
import { compareRationalValues } from "@/lib/igcse-answer-format";
import { rationalText } from "@/lib/four-operations-model";
import { combineIndices, commonBaseIndex, integerPower, perfectRootPower, type IndexMethod, type IndicesLab } from "@/lib/indices-i-model";
import { MathContent } from "./ui";
import styles from "./number-types-explorer.module.css";

const titles = {
  factor: "Factor builder", stairs: "Exponent staircase", cancel: "Factor cancellation lab", groups: "Power of a power grid",
  common: "Common base workshop", reciprocal: "Reciprocal and sign lab", fractional: "Fractional index machine", method: "Choose the method",
};

function Factors({ base, groups, size }: { base: string; groups: number; size: number }) {
  return <svg role="img" aria-label="Grouped repeated factors" viewBox={`0 0 320 ${groups * 34}`} style={{ width: "100%", maxWidth: "24rem" }}>
    {Array.from({ length: groups }, (_, row) => <g key={row}>{Array.from({ length: size }, (_, column) => {
      const x = 3 + column * (310 / size), y = 3 + row * 34, width = 310 / size - 3;
      return <g key={column}><rect x={x} y={y} width={width} height={26} rx={3} fill="#cde5f3" stroke="#324c63"/>
        <text x={x + width / 2} y={y + 18} textAnchor="middle" fill="#17324a" fontSize={13}>{base}</text></g>;
    })}</g>)}
  </svg>;
}

export default function IndicesIExplorer({ lab, methodCases = [] }: { lab: IndicesLab; methodCases?: IndexMethod[] }) {
  const [base, setBase] = useState(lab === "reciprocal" ? -4 : 3);
  const [m, setM] = useState(lab === "reciprocal" || lab === "stairs" ? -2 : 2);
  const [n, setN] = useState(lab === "fractional" ? 3 : 4);
  const [p, setP] = useState(2);
  const [q, setQ] = useState(3);
  const [operator, setOperator] = useState<"×" | "÷">("÷");
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  const [shown, setShown] = useState(false);
  const [scenario, setScenario] = useState(0);
  const reset = () => { setGuess(""); setFeedback(""); setShown(false); };
  const range = (label: string, value: number, min: number, max: number, change: (value: number) => void) =>
    <label>{label} <output>{value}</output><input type="range" min={min} max={max} value={value} onChange={e => {
      change(Number(e.currentTarget.value)); reset();
    }} /></label>;
  const math = (text: string) => <MathContent html={`<p>\\( ${text} \\)</p>`} />;
  const prediction = (label: string, expected: string, explanation: string) => <div className={styles.controls}>
    <label>{label}<input value={guess} onChange={e => { setGuess(e.currentTarget.value); setFeedback(""); setShown(false); }}/></label>
    <button type="button" disabled={!guess.trim()} onClick={() => {
      const correct = expected === "undefined" ? /^(?:undefined|not defined)$/i.test(guess.trim())
        : compareRationalValues(guess, expected) === 0;
      setShown(correct);
      setFeedback(correct ? "Correct. " + explanation : "Use the exact value and check the index rule.");
    }}>Check prediction</button>
    <button type="button" onClick={() => { setShown(true); setFeedback(explanation); }}>Show explanation</button>
  </div>;
  const power = (b: number | string, exponent: number) => rationalText(integerPower(String(b), exponent));
  const current = methodCases[scenario];
  const cancellation = combineIndices(m, n, "÷"), groupSize = combineIndices(m, n, "power");
  const common = commonBaseIndex(p, m, q, n, operator);
  const fractional = perfectRootPower(base, m, n);
  const reciprocal = power(`${base}/${p}`, m);
  return <section className={"card " + styles.explorer} aria-label={titles[lab]} data-indices-lab={lab}>
    <h3>{titles[lab]}</h3>
    {lab === "factor" && <>
      <div className={styles.controls}>{range("Base", base, -5, 8, setBase)}{range("Positive index", m, 1, 6, setM)}</div>
      {math(`(${base})^{${m}}`)}<Factors base={String(base)} groups={1} size={m} />
      {prediction("Product", power(base,m), `Multiply the ${m} equal factors to get ${power(base,m)}.`)}
    </>}
    {lab === "stairs" && <>
      <div className={styles.controls}>{range("Nonzero base", base, 2, 8, setBase)}{range("Missing index", m, -5, 4, setM)}</div>
      <table><thead><tr><th>Index</th><th>Power</th></tr></thead><tbody>{[m + 1, m, m - 1].map(i => <tr key={i}>
        <th scope="row">{i}</th><td>{i === m && !shown ? "?" : power(base, i)}</td></tr>)}</tbody></table>
      {prediction("Missing value", power(base,m), `Divide by ${base} at each step down. The missing value is ${power(base,m)}.`)}
    </>}
    {lab === "cancel" && <>
      <div className={styles.controls}>{range("Numerator index", m, 1, 8, setM)}{range("Denominator index", n, 1, 8, setN)}</div>
      {math(`\\frac{${base}^{${m}}}{${base}^{${n}}}`)}
      {prediction("Remaining index", String(cancellation), `Cancel ${Math.min(m,n)} matching factors. The signed index is ${m} − ${n} = ${cancellation}.`)}
    </>}
    {lab === "groups" && <>
      <div className={styles.controls}>{range("Inner index", m, 1, 6, setM)}{range("Number of groups", n, 1, 6, setN)}</div>
      {math(`(${base}^{${m}})^{${n}}`)}<Factors base={String(base)} groups={n} size={m} />
      {prediction("Combined index", String(groupSize), `There are ${n} groups of ${m} factors, so the index is ${groupSize}.`)}
    </>}
    {lab === "common" && <>
      <div className={styles.controls}>{range("Common base", base, 2, 5, setBase)}{range("Left base index", p, 1, 5, setP)}
        {range("Right base index", q, 1, 5, setQ)}{range("Left outer index", m, 1, 4, setM)}
        {range("Right outer index", n, 1, 4, setN)}
        <label>Operation<select value={operator} onChange={e => { setOperator(e.currentTarget.value as "×" | "÷"); reset(); }}>
          <option>÷</option><option>×</option></select></label></div>
      {math(`${base ** p}^{${m}}${operator === "÷" ? "\\div" : "\\times"} ${base ** q}^{${n}}`)}
      {prediction("Index of the common base", String(common), `Rewrite the indices as ${p*m} and ${q*n}; the combined index is ${common}.`)}
    </>}
    {lab === "reciprocal" && <>
      <div className={styles.controls}>{range("Signed numerator", base, -8, 8, setBase)}{range("Denominator", p, 1, 8, setP)}
        {range("Negative index", m, -6, -1, setM)}</div>
      {math(`\\left(\\frac{${base}}{${p}}\\right)^{${m}}`)}
      {prediction("Exact power", reciprocal, reciprocal === "undefined" ? "Zero has no reciprocal." : `Raise to the positive index ${-m}, then take the reciprocal ${reciprocal}.`)}
    </>}
    {lab === "fractional" && <>
      <div className={styles.controls}>{range("Perfect root", base, 1, 6, setBase)}{range("Numerator of index", m, -5, 5, setM)}
        {range("Denominator of index", n, 2, 5, setN)}</div>
      {math(`${rationalText(fractional.base)}^{${m}/${n}}`)}
      {prediction("Exact result", rationalText(fractional.value),
        `Take the ${n}th root to get ${base}. Then apply the integer index ${m}, giving ${rationalText(fractional.value)}.`)}
    </>}
    {lab === "method" && current && <>
      <p>{current[0]}</p>
      <div className={styles.controls}><label>First method<select value={guess} onChange={e => {
        setGuess(e.currentTarget.value); setFeedback("");
      }}><option value="">Choose a method</option>{Array.from(new Set(methodCases.flatMap(row => [row[1], ...row[4]]))).sort()
        .map(method => <option key={method}>{method}</option>)}</select></label>
        <button type="button" disabled={!guess} onClick={() => setFeedback(
          guess === current[1] || current[4].includes(guess) ? "Correct. " + current[2] : "Check how the powers are combined.")}>Check method</button>
        <button type="button" onClick={() => { setScenario((scenario + 1) % methodCases.length); reset(); }}>Next case</button>
      </div>
    </>}
    <p role="status">{feedback}</p>
  </section>;
}
