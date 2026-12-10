"use client";

import { useState } from "react";
import { compareRationalValues } from "@/lib/igcse-answer-format";
import { terminatingDecimal } from "@/lib/equivalent-forms-model";
import { calculateRational, commonDenominator, fractionGroups, rationalText, type Operation,
  type OperationsLab, type OrderScenario } from "@/lib/four-operations-model";
import type { PowerMethod } from "@/lib/powers-roots-model";
import styles from "./number-types-explorer.module.css";

const titles = {
  signed: "Signed number line", sign: "Sign rule lab", decprod: "Decimal place value lab", decdiv: "Decimal division lab",
  fadd: "Common denominator studio", fdiv: "Fraction division lab", orderlab: "Order of operations trainer", methodlab: "Choose the method",
};

function FractionBars({ values }: { values: [number, number][] }) {
  return <svg role="img" aria-label="Fraction bars with equal whole lengths" viewBox="0 0 360 72" style={{ width: "100%", maxWidth: "24rem" }}>
    {values.map(([n, d], row) => Array.from({ length: d }, (_, i) =>
      <rect key={`${row}-${i}`} x={5 + 350 * i / d} y={5 + row * 34} width={350 / d} height={24}
        stroke="#324c63" fill={i < n ? "#9ad9c4" : "#eff4f9"} />))}
  </svg>;
}

export default function FourOperationsExplorer({ lab, orders = [], methods = [] }: {
  lab: OperationsLab; orders?: OrderScenario[]; methods?: PowerMethod[];
}) {
  const [a, setA] = useState(lab === "signed" || lab === "sign" ? -6 : lab === "decprod" ? 7 : lab === "decdiv" ? 48 : 3);
  const [b, setB] = useState(lab === "decdiv" ? 6 : 4);
  const [c, setC] = useState(2);
  const [d, setD] = useState(5);
  const [operator, setOperator] = useState<Operation>(lab === "sign" ? "×" : "+");
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  const [visible, setVisible] = useState(false);
  const [scenario, setScenario] = useState(0);
  const [step, setStep] = useState(0);
  const reset = () => { setGuess(""); setFeedback(""); setVisible(false); };
  const range = (label: string, value: number, min: number, max: number, change: (next: number) => void) =>
    <label>{label} <output>{value}</output><input type="range" min={min} max={max} value={value} onChange={e => {
      change(Number(e.currentTarget.value)); reset();
    }}/></label>;
  const operation = (options: Operation[]) => <label>Operation<select value={operator} onChange={e => {
    setOperator(e.currentTarget.value as Operation); reset();
  }}>{options.map(op => <option key={op}>{op}</option>)}</select></label>;
  const prediction = (label: string, expected: string, detail: string) => <div className={styles.controls}>
    <label>{label}<input value={guess} onChange={e => { setGuess(e.currentTarget.value); setFeedback(""); setVisible(false); }}/></label>
    <button type="button" disabled={!guess.trim()} onClick={() => {
      const correct = expected === "undefined" ? /^(?:undefined|not defined)$/i.test(guess.trim())
        : compareRationalValues(guess, expected) === 0;
      setVisible(correct);
      setFeedback(correct ? "Correct. " + detail : "Try again using exact values.");
    }}>Check prediction</button>
    <button type="button" onClick={() => { setVisible(true); setFeedback(detail); }}>Show explanation</button>
  </div>;
  const signResult = calculateRational(String(a), String(b), operator);
  const decimalResult = lab === "decprod" ? calculateRational(a + "/10", b + "/10", "×")
    : lab === "decdiv" ? calculateRational(a + "/100", b + "/100", "÷") : undefined;
  const decimalText = decimalResult && (terminatingDecimal(decimalResult.n, decimalResult.d) ?? rationalText(decimalResult));
  const fractionA = `${a}/${b}`, fractionB = `${c}/${d}`;
  const fractionResult = lab === "fadd" ? calculateRational(fractionA, fractionB, operator) : undefined;
  const ordersNow = orders[scenario], currentStep = ordersNow?.steps[step], method = methods[scenario];
  const position = (value: number) => 180 + 8 * value;
  const end = operator === "−" ? a - b : a + b;
  return <section className={"card " + styles.explorer} aria-label={titles[lab]} data-operations-lab={lab}>
    <h3>{titles[lab]}</h3>
    {lab === "signed" && <>
      <div className={styles.controls}>{range("Start", a, -10, 10, setA)}{range("Signed change", b, -10, 10, setB)}
        {operation(["+", "−"])}</div>
      <svg role="img" aria-label="Signed number line showing the start" viewBox="0 0 360 68" style={{ width: "100%", maxWidth: "24rem" }}>
        <path d="M12 34H348" stroke="#324c63" />
        {[-20, -15, -10, -5, 0, 5, 10, 15, 20].map(n => <g key={n}>
          <path d={`M${position(n)} 34v6`} stroke="#324c63"/>
          <text x={position(n)} y={57} textAnchor="middle" fill="#324c63" fontSize={12}>{n}</text>
        </g>)}
        <circle cx={position(a)} cy={34} r={4} fill="#265fa8" />
        {visible && <><path d={`M${position(a)} 23H${position(end)}`} stroke="#166756" strokeWidth={2}/>
          <circle cx={position(end)} cy={23} r={4} fill="#166756"/></>}
      </svg>
      <p>{a} {operator} ({b})</p>
      {prediction("Final position", String(end), `Start at ${a}. The directed change is ${operator === "−" ? -b : b}. The final position is ${end}.`)}
    </>}
    {lab === "sign" && <>
      <div className={styles.controls}>{range("First value", a, -12, 12, setA)}{range("Second value", b, -12, 12, setB)}
        {operation(["×", "÷"])}</div>
      <p>{a} {operator} ({b})</p>
      {prediction("Exact result", rationalText(signResult), signResult ? `The result is ${rationalText(signResult)}.` : "Division by zero is undefined.")}
    </>}
    {lab === "decprod" && <>
      <div className={styles.controls}>{range("Tenths in first factor", a, 0, 10, setA)}{range("Tenths in second factor", b, 0, 10, setB)}</div>
      <svg role="img" aria-label="Hundred-square area model" viewBox="0 0 170 170" style={{ width: "min(100%, 13rem)" }}>
        {Array.from({ length: 100 }, (_, i) => <rect key={i} x={(i % 10) * 17} y={Math.floor(i / 10) * 17}
          width={17} height={17} fill={i % 10 < a && Math.floor(i / 10) < b ? "#9ad9c4" : "#eff4f9"} stroke="#324c63" />)}
      </svg>
      {prediction("Exact product", decimalText!, `There are ${a * b} shaded hundredths. The product is ${decimalText}.`)}
    </>}
    {lab === "decdiv" && <>
      <div className={styles.controls}>{range("Dividend in hundredths", a, 0, 100, setA)}
        {range("Divisor in hundredths", b, 1, 25, setB)}</div>
      <p>{(a / 100).toFixed(2)} ÷ {(b / 100).toFixed(2)}</p>
      {prediction("Exact quotient", decimalText!, `Multiply both operands by 100. ${a} ÷ ${b} = ${decimalText}.`)}
    </>}
    {(lab === "fadd" || lab === "fdiv") && <>
      <div className={styles.controls}>{range("First numerator", a, 0, b, setA)}
        {range("First denominator", b, 2, 12, n => { setB(n); setA(Math.min(a, n)); })}
        {range("Second numerator", c, lab === "fdiv" ? 1 : 0, d, setC)}
        {range("Second denominator", d, 2, 12, n => { setD(n); setC(Math.min(c, n)); })}
        {lab === "fadd" && operation(["+", "−"])}</div>
      <FractionBars values={[[a, b], [c, d]]}/>
      <p>{fractionA} {lab === "fdiv" ? "÷" : operator} {fractionB}</p>
      {lab === "fadd" ? prediction("Exact fraction", rationalText(fractionResult),
        `Use a common denominator of ${commonDenominator(b, d)}. The simplified result is ${rationalText(fractionResult)}.`)
        : prediction("Number of complete groups", String(fractionGroups(a, b, c, d).whole),
          `The quotient is ${rationalText(fractionGroups(a, b, c, d).quotient)}. After the complete groups, ${rationalText(fractionGroups(a, b, c, d).remainder)} of the original unit remains.`)}
    </>}
    {lab === "orderlab" && ordersNow && <>
      <label>Expression<select value={scenario} onChange={e => { setScenario(Number(e.currentTarget.value)); setStep(0); reset(); }}>
        {orders.map(({ name }, i) => <option key={name} value={i}>{name}</option>)}</select></label>
      <p>{currentStep?.[0] ?? ordersNow.steps.at(-1)?.[3]}</p>
      {currentStep && <div className={styles.controls}>{currentStep[1].map(option =>
        <button type="button" key={option} onClick={() => {
          if (option !== currentStep[2]) { setFeedback("Check brackets and priority. Work left to right at the same priority."); return; }
          setStep(step + 1); setFeedback("Correct next operation: " + option + ".");
        }}>{option}</button>)}</div>}
      {step > 0 && <button type="button" onClick={() => { setStep(0); reset(); }}>Restart expression</button>}
    </>}
    {lab === "methodlab" && method && <>
      <p>{method[0]}</p>
      <div className={styles.controls}><label>First method<select value={guess} onChange={e => { setGuess(e.currentTarget.value); setFeedback(""); }}>
        <option value="">Choose a method</option>{Array.from(new Set(methods.map(row => row[1]))).sort()
          .map(method => <option key={method}>{method}</option>)}</select></label>
        <button type="button" disabled={!guess} onClick={() => setFeedback(guess === method[1]
          ? "Correct. " + method[2] : "Check the quantities and the operation you need first.")}>Check method</button>
        <button type="button" onClick={() => { setScenario((scenario + 1) % methods.length); reset(); }}>Next scenario</button>
      </div>
    </>}
    <p role="status">{feedback}</p>
  </section>;
}
