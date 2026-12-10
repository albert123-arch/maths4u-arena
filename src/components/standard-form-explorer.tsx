"use client";

import { useState } from "react";
import { checkIgcseFormat, compareRationalValues } from "@/lib/igcse-answer-format";
import { normalizeDecimal, scaleDecimal, standardFormOperation, type StandardFormCase, type StandardFormLab, type StandardFormMethod } from "@/lib/standard-form-model";
import { MathContent } from "./ui";
import styles from "./number-types-explorer.module.css";

const titles = {
  shuttle: "Place Value Shuttle", convert: "Conversion Challenge", balance: "Normalisation Balancer",
  compare: "Magnitude Comparator", product: "Product and Quotient Lab", power: "Power and Root Machine",
  root: "Root Machine · Extended", align: "Common Exponent Lab", method: "Choose the Method",
};
const methods = ["place value", "normalise", "multiply", "divide", "align", "power"];
const notation = ([a, n]: StandardFormCase) => `${a}\\times 10^{${n}}`;
const math = (expression: string) => <MathContent html={`<p>\\(${expression}\\)</p>`} />;

function MagnitudeScale({ first, second }: { first: StandardFormCase; second: StandardFormCase }) {
  const low = Math.min(first[1], second[1]), high = Math.max(first[1], second[1]) + 1;
  const pos = (power: number) => 22 + 276 * (power - low) / (high - low);
  const ticks = [...new Set([low, first[1], second[1], high])];
  return <svg role="img" aria-label="Logarithmic magnitude scale for A and B" viewBox="0 0 320 92" style={{ width: "100%", maxWidth: "25rem" }}>
    <path d="M22 55 H298" stroke="#29597a" />
    {ticks.filter((z, i) => i === 0 || ticks.every((other, j) => j >= i || Math.abs(pos(other) - pos(z)) >= 28)).map(z =>
      <g key={z}><path d={`M${pos(z)} 51 v8`} stroke="#29597a" />
        <text x={pos(z)} y="77" textAnchor="middle" fontSize="11" fill="#17324a">10<tspan dy="-4" fontSize="8">{z}</tspan></text></g>)}
    {[first, second].map(([a, n], i) => {
      const x = pos(n + Math.log10(Number(a))), y = 18 + i * 17;
      return <g key={i}><path d={`M${x} ${y + 4} V53`} stroke={i ? "#177263" : "#2c63a0"} />
        <text x={x} y={y} textAnchor="middle" fontSize="13" fill="#17324a">{i ? "B" : "A"}</text></g>;
    })}
  </svg>;
}

export default function StandardFormExplorer({ lab, cases = [], methodCases = [] }: {
  lab: StandardFormLab; cases?: StandardFormCase[]; methodCases?: StandardFormMethod[];
}) {
  const [a, setA] = useState(37);
  const [b, setB] = useState(82);
  const [m, setM] = useState(-3);
  const [n, setN] = useState(1);
  const [shift, setShift] = useState(2);
  const [scenario, setScenario] = useState(0);
  const [divisor, setDivisor] = useState("2");
  const [alternate, setAlternate] = useState(false);
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  const reset = () => { setGuess(""); setFeedback(""); };
  const range = (label: string, value: number, min: number, max: number, update: (value: number) => void) =>
    <label>{label} <output>{value}</output><input type="range" min={min} max={max} value={value} onChange={event => {
      update(Number(event.currentTarget.value)); reset();
    }} /></label>;
  const toggle = (label: string, first: string, second: string) =>
    <label>{label}<select value={alternate ? "second" : "first"} onChange={event => {
      setAlternate(event.currentTarget.value === "second"); reset();
    }}><option value="first">{first}</option><option value="second">{second}</option></select></label>;
  const prediction = (label: string, check: (value: string) => boolean, explanation: string) =>
    <div className={styles.controls}>
      <label>{label}<input value={guess} onChange={event => { setGuess(event.currentTarget.value); setFeedback(""); }} /></label>
      <button type="button" disabled={!guess.trim()} onClick={() => setFeedback(
        check(guess) ? "Correct. " + explanation : "Try again. Check the value and the requested form.",
      )}>Check prediction</button>
      <button type="button" onClick={() => setFeedback(explanation)}>Show explanation</button>
    </div>;
  const check = (ordinary: string, standard: boolean) => (answer: string) => checkIgcseFormat(
    { kind: standard ? "standard-form" : "ordinary-decimal" }, answer, ordinary, (x, y) => compareRationalValues(x, y) === 0,
  );
  const first: StandardFormCase = [String(a / 10), m], second: StandardFormCase = [String(b / 10), n];
  const ordinary = scaleDecimal(...first);
  const resultText = (value: string, standard?: StandardFormCase) =>
    standard ? `\\(${notation(standard)}\\)` : value;
  const arithmetic = lab === "product" || lab === "align";
  const compare = lab === "compare";
  const right: StandardFormCase = lab === "product" && alternate ? [divisor, n] : second;
  const operator = lab === "align" ? (alternate ? "−" : "+") : (alternate ? "÷" : "×");
  const result = arithmetic ? standardFormOperation(first, right, operator)! : undefined;
  const sample = cases[scenario], method = methodCases[scenario];
  const degree = alternate ? 3 : 2, digit = Math.floor(a / 10);
  const rootOrPower = lab === "power" || lab === "root";
  const poweredCoefficient = String(digit ** degree), poweredExponent = m * degree;
  const powered = rootOrPower ? scaleDecimal(poweredCoefficient, poweredExponent) : "";
  const radicand = rootOrPower ? normalizeDecimal(powered)! : undefined;
  return <section className={"card " + styles.explorer} aria-label={titles[lab]} data-standard-form-lab={lab}>
    <h3>{titles[lab]}</h3>
    {(lab === "shuttle" || lab === "balance" || compare || arithmetic || rootOrPower) &&
      <div className={styles.controls}>
        {rootOrPower ? range("Base digit", digit, 1, 9, value => setA(value * 10)) : range("Coefficient (tenths)", a, 10, 99, setA)}
        {range("Exponent", m, -7, 7, setM)}
        {(compare || arithmetic) && <>{lab === "product" && alternate
          ? <label>Divisor coefficient<select value={divisor} onChange={event => { setDivisor(event.currentTarget.value); reset(); }}>
            {["2", "4", "5", "8"].map(value => <option key={value}>{value}</option>)}</select></label>
          : range("Second coefficient (tenths)", b, 10, 99, setB)}{range("Second exponent", n, -7, 7, setN)}</>}
        {lab === "balance" && range("Coefficient shift", shift, -3, 3, setShift)}
        {arithmetic && toggle("Operation", lab === "align" ? "Add" : "Multiply", lab === "align" ? "Subtract" : "Divide")}
        {rootOrPower && toggle("Operation", lab === "power" ? "Square" : "Square root", lab === "power" ? "Cube" : "Cube root")}
      </div>}
    {lab === "shuttle" && <>{math(notation(first))}
      {prediction("Ordinary number", check(ordinary, false), `Shift the decimal point ${Math.abs(m)} places${m ? (m < 0 ? " left" : " right") : ""}. The value is ${ordinary}.`)}</>}
    {lab === "convert" && sample && <>
      <div className={styles.controls}>{range("Scenario", scenario + 1, 1, cases.length, value => setScenario(value - 1))}
        {toggle("Direction", "Ordinary to standard form", "Standard form to ordinary")}</div>
      {math(alternate ? notation(sample) : scaleDecimal(...sample))}
      {prediction(alternate ? "Ordinary number" : "Standard form", check(scaleDecimal(...sample), !alternate),
        `The expression \\(${notation(sample)}\\) equals ${scaleDecimal(...sample)}.`)}
    </>}
    {lab === "balance" && <>{math(`${notation(first)}=${scaleDecimal(first[0], shift)}\\times10^{?}`)}
      {prediction("New exponent", value => compareRationalValues(value, String(m - shift)) === 0,
        `Adjust the exponent by ${-shift}. The new exponent is ${m - shift}.`)}</>}
    {compare && <>
      {math(`A=${notation(first)},\\quad B=${notation(second)}`)}
      {prediction("Compare A and B using <, = or >", value =>
        value.trim() === ["<","=",">"][compareRationalValues(ordinary, scaleDecimal(...second))! + 1],
      "Compare exponents first. Equal exponents let you compare the coefficients directly.")}
      {feedback && <MagnitudeScale first={first} second={second} />}
    </>}
    {result && <>{math(`(${notation(first)})${operator === "÷" ? "\\div" : operator === "×" ? "\\times" : operator}(${notation(right)})`)}
      {prediction(result.standard ? "Standard form" : "Ordinary result", check(result.ordinary, !!result.standard),
        `${lab === "align" ? "Use the common exponent" : "Combine the indices to get"} ${result.exponent}. Calculate ${result.x} ${operator} ${result.y} = ${result.coefficient}. The result is ${resultText(result.ordinary, result.standard)}.`)}
    </>}
    {radicand && <>{math(lab === "power" ? `(${notation([String(digit), m])})^{${degree}}` : `\\sqrt[${degree}]{${notation(radicand)}}`)}
        {prediction("Standard form", check(lab === "power" ? powered : scaleDecimal(String(digit), m), true),
          lab === "power" ? `Raise both factors to power ${degree}. The result is ${resultText(powered, radicand)}.`
            : `Rewrite the radicand as \\(${notation([poweredCoefficient, poweredExponent])}\\). The root is \\(${notation([String(digit), m])}\\).`)}
    </>}
    {lab === "method" && method && <>
      <div className={styles.controls}>{range("Scenario", scenario + 1, 1, methodCases.length, value => setScenario(value - 1))}</div>
      <p>{method[0]}</p>
      <div className={styles.controls}>{methods.map(option => <button type="button" key={option} onClick={() => setFeedback(
        option === method[1] ? "Correct. " + method[2] : "Try a different first step.",
      )}>{option[0].toUpperCase() + option.slice(1)}</button>)}</div>
    </>}
    {feedback && <div role="status"><MathContent html={`<p>${feedback}</p>`} /></div>}
  </section>;
}
