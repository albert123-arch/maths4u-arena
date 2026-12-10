"use client";

import { useState } from "react";
import { checkIgcseFormat, compareRationalValues } from "@/lib/igcse-answer-format";
import { estimateExpression, estimateNotation, groupQuantities, reasonableMagnitude, roundDecimalPlaces, roundSignificantFigures,
  roundToMultiple, type EstimateCase, type EstimationLab, type EstimationScenarios } from "@/lib/estimation-model";
import { MathContent } from "./ui";
import styles from "./number-types-explorer.module.css";

const titles = {
  line: "Rounding Number Line", dp: "Decimal Place Studio", sf: "Significant Digit Inspector",
  carry: "Carry and Double Rounding Lab", estimate: "Estimate Builder", direction: "Direction of Error Explorer",
  context: "Context Rounding Lab", reasonable: "Reasonableness Check", method: "Choose the Method",
};
const math = (formula: string) => <MathContent html={`<p>\\(${formula}\\)</p>`} />;
const equal = (a: string, b: string) => compareRationalValues(a, b) === 0;

function RoundingLine({ value, unit }: { value: number; unit: number }) {
  const left = Math.floor(value / unit) * unit, right = left + unit;
  const x = 28 + (value - left) / unit * 264;
  return <svg role="img" aria-label="Number and adjacent rounding multiples" viewBox="0 0 320 90" style={{ width: "100%", maxWidth: "25rem" }}>
    <path d="M28 51 H292 M28 45 v12 M292 45 v12" stroke="#29597a" strokeWidth="2" />
    <circle cx={x} cy="51" r="5" fill="#177263" />
    <g textAnchor="middle" fill="#17324a" fontSize="14">
      <text x={x} y="28">{value}</text><text x="28" y="75">{left}</text><text x="292" y="75">{right}</text>
    </g>
  </svg>;
}

function RetainedDigits({ value, count, significant }: { value: string; count: number; significant: boolean }) {
  const start = significant ? value.search(/[1-9]/) : value.indexOf(".") + 1;
  const eligible = Array.from(value, (digit, index) => /\d/.test(digit) && index >= start ? index : -1).filter(i => i >= 0);
  const deciding = eligible[count];
  return <p aria-label={`Value ${value}. ${deciding !== undefined ? "Deciding digit " + value[deciding] : "No further digits"}`}>
    <span aria-hidden="true">{Array.from(value, (digit, index) => index === deciding
      ? <strong key={index} style={{ textDecoration: "underline" }}>{digit}</strong>
      : <span key={index} style={eligible.slice(0, count).includes(index) ? { fontWeight: "bold" } : undefined}>{digit}</span>)}</span>
    {deciding !== undefined && <span aria-hidden="true"> · Underlined digit decides the rounding.</span>}
  </p>;
}

export default function EstimationExplorer({ lab, dpCases = [], sfCases = [], carryCases = [],
  estimateCases = [], directionCases = [], reasonableCases = [], methodCases = [] }: EstimationScenarios & { lab: EstimationLab }) {
  const [number, setNumber] = useState(27);
  const [unit, setUnit] = useState("10");
  const [places, setPlaces] = useState(lab === "carry" ? "1" : lab === "sf" ? "3" : "2");
  const [scenario, setScenario] = useState(0);
  const [size, setSize] = useState(8);
  const [total, setTotal] = useState(47);
  const [task, setTask] = useState("needed");
  const [guess, setGuess] = useState("");
  const [rounded, setRounded] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");
  const reset = () => { setGuess(""); setRounded([]); setFeedback(""); };
  const slider = (label: string, value: number, min: number, max: number, setValue: (value: number) => void) =>
    <label>{label} <output>{value}</output><input type="range" min={min} max={max} value={value} onChange={event => {
      setValue(Number(event.currentTarget.value)); reset();
    }} /></label>;
  const select = (label: string, value: string, options: [string, string][], onChange: (value: string) => void) =>
    <label>{label}<select value={value} onChange={event => { onChange(event.currentTarget.value); reset(); }}>
      {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select></label>;
  const choose = (label: string, options: string[]) => select(label, String(scenario),
    options.map((option, index) => [String(index), option]), value => setScenario(Number(value)));
  const precision = (name: string, digits: string[]) => select(name, places, digits.map(value => [value, value]), setPlaces);
  const check = (label: string, expected: string, explanation: string, options?: string[],
    accepts = (value: string) => equal(value, expected), inputsReady = true) => <div className={styles.controls}>
    {options
      ? <label>{label}<select value={guess} onChange={event => { setGuess(event.currentTarget.value); setFeedback(""); }}>
        <option value="">Choose an answer</option>{options.map(option => <option key={option}>{option}</option>)}</select></label>
      : <label>{label}<input value={guess} onChange={event => { setGuess(event.currentTarget.value); setFeedback(""); }} /></label>}
    <button type="button" disabled={!guess.trim()} onClick={() => setFeedback(!inputsReady
      ? "Check each rounded input before evaluating the expression."
      : accepts(guess) ? "Correct. " + explanation : "Try again. Check the calculation and the requested precision.")}>Check prediction</button>
    <button type="button" onClick={() => setFeedback(explanation)}>Show explanation</button>
  </div>;
  const roundingCases = lab === "dp" ? dpCases : lab === "sf" ? sfCases : carryCases;
  const roundedValue = roundingCases[scenario];
  const digits = Number(places);
  const dp = (value: string, count = digits) => roundDecimalPlaces(value, count);
  const triplet = (a: string, b: string, op: EstimateCase[3]): EstimateCase => [a, b, "1", op];
  const estimate = estimateCases[scenario];
  const direction = directionCases[scenario];
  const report = reasonableCases[scenario];
  const method = methodCases[scenario];
  const grouped = groupQuantities(String(total), String(size));
  return <section className={"card " + styles.explorer} aria-label={titles[lab]} data-estimation-lab={lab}>
    <h3>{titles[lab]}</h3>
    {lab === "line" && <>
      <div className={styles.controls}>{slider("Number", number, -48, 48, setNumber)}
        {select("Nearest multiple of", unit, [["10","10"],["20","20"],["1","1"]], setUnit)}</div>
      <RoundingLine value={number} unit={Number(unit)} />
      {check("Rounded number", roundToMultiple(String(number), Number(unit)),
        `Use the nearer multiple of ${unit}. Halfway values round away from zero. The result is ${roundToMultiple(String(number), Number(unit))}.`)}
    </>}
    {(lab === "dp" || lab === "sf" || lab === "carry") && roundedValue !== undefined && (() => {
      const significant = lab === "sf";
      const expected = significant ? roundSignificantFigures(roundedValue, digits) : dp(roundedValue);
      const double = lab === "carry" ? dp(dp(roundedValue, digits + 1)) : undefined;
      return <>
        <div className={styles.controls}>{choose("Value", roundingCases)}
          {precision(significant ? "Significant figures" : lab === "carry" ? "Final decimal places" : "Decimal places",
            significant ? ["1","2","3","4"] : lab === "carry" ? ["0","1","2"] : ["0","1","2","3","4"])}</div>
        <RetainedDigits value={roundedValue} count={digits} significant={significant} />
        {check("Rounded value", expected, double === undefined ? `The result at the requested precision is ${expected}.`
            : `Direct rounding gives ${expected}. Rounding first to ${digits + 1} decimal places and then again gives ${double}.`,
          undefined, answer => checkIgcseFormat(significant ? { kind: "significant-figures", figures: digits }
            : { kind: "decimal-form", places: digits }, answer, expected, equal))}
      </>;
    })()}
    {lab === "estimate" && estimate && (() => {
      const result = estimateExpression(estimate);
      const inputs = estimate.slice(0, ["product","quotient","square_product"].includes(estimate[3]) ? 2 : 3);
      return <>
        <div className={styles.controls}>{choose("Expression", estimateCases.map((_, index) => `Expression ${index + 1}`))}</div>
        {math(estimateNotation(estimate))}
        <div className={styles.controls}>{inputs.map((value, index) => <label key={index}>
          {value} to 1 s.f.<input aria-label={`Rounded input ${index + 1}`} value={rounded[index] ?? ""} onChange={event => {
            const answer = event.currentTarget.value;
            setRounded(old => Object.assign([...old], { [index]: answer })); setFeedback("");
          }} /></label>)}</div>
        {check("Estimate", result.estimate,
          `Rounded inputs give \\(${estimateNotation(result.inputs)}\\), which equals ${result.estimate}. The exact calculation gives ${result.exact}.`,
          undefined, undefined, inputs.every((_, index) => equal(rounded[index] ?? "", result.inputs[index])))}
      </>;
    })()}
    {lab === "direction" && direction && (() => {
      const expression = triplet(...direction), result = estimateExpression(expression);
      const choices = ["Smaller", "Equal", "Larger"], judgment = choices[result.direction + 1];
      return <>
        <div className={styles.controls}>{choose("Case", directionCases.map((_, index) => `Case ${index + 1}`))}</div>
        {math(estimateNotation(expression))}
        {check("Estimate compared with exact value", judgment, `The estimate is ${result.estimate}; the exact value is ${result.exact}. The estimate is ${judgment.toLowerCase()}.`,
          choices, value => value === judgment)}
      </>;
    })()}
    {lab === "context" && <>
      <div className={styles.controls}>{slider("Quantity", total, 10, 100, setTotal)}{slider("Group size", size, 2, 15, setSize)}
        {select("Task", task, [["needed","Minimum containers"],["full","Complete groups"],["remaining","Remainder"]], setTask)}</div>
      {math(`${total}\\div${size}`)}
      {check("Result", task === "needed" ? grouped.needed : task === "full" ? grouped.full : grouped.remaining,
        `There are ${grouped.full} complete groups and ${grouped.remaining} left over. Use ${grouped.needed} containers to hold everything.`)}
    </>}
    {lab === "reasonable" && report && (() => {
      const expression = triplet(report[0], report[1], report[2]);
      const result = estimateExpression(expression);
      const judgment = reasonableMagnitude(result.estimate, report[3]) ? "Reasonable" : "Unreasonable";
      return <>
        <div className={styles.controls}>{choose("Reported result", reasonableCases.map((_, index) => `Case ${index + 1}`))}</div>
        {math(`${estimateNotation(expression)}=${report[3]}`)}
        {check("Is the reported magnitude reasonable?", judgment,
          `The estimate is ${result.estimate}. The reported magnitude is ${judgment.toLowerCase()}. A magnitude check can flag large errors.`,
          ["Reasonable","Unreasonable"], value => value === judgment)}
      </>;
    })()}
    {lab === "method" && method && <>
      <div className={styles.controls}>{choose("Scenario", methodCases.map((_, index) => `Scenario ${index + 1}`))}</div>
      <p>{method[0]}</p>
      {check("First method", method[1], method[2], [...new Set(methodCases.map(c => c[1]))], value => value === method[1])}
    </>}
    {feedback && <div role="status"><MathContent html={`<p>${feedback}</p>`} /></div>}
  </section>;
}
