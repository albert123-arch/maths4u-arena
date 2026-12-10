"use client";

import { useState } from "react";
import { rationalValue } from "@/lib/igcse-answer-format";
import { integerInterval, ordered, relation, type OrderingLab, type OrderingMethod } from "@/lib/ordering-model";
import styles from "./number-types-explorer.module.css";

const title = {
  line: "Signed number line", decimal: "Decimal place value lab", fraction: "Fraction comparison studio",
  sort: "Mixed representation sorter", boundary: "Boundary and symbol lab", method: "Choose the method",
};
const ticks = Array.from({ length: 13 }, (_, i) => i - 5);
const decimalPairs = [["-0.41", "-0.401"], ["0.006", "0.06"], ["2.705", "2.75"], ["0.58", "0.580"]];

function NumberLine({ points, interval }: {
  points: [number, string][];
  interval?: { low: number; high: number; left: boolean; right: boolean };
}) {
  const x = (n: number) => 25 + (n + 5) * 27;
  return <svg role="img" aria-label={interval ? "Signed interval" : "Signed number line"} viewBox="0 0 380 84"
    style={{ width: "100%", maxWidth: "26rem" }}>
    <path d="M18 41H355" stroke="#173b59" />
    {interval && <path d={`M${x(interval.low)} 41 H${x(interval.high)}`} stroke="#166756" strokeWidth="4" />}
    {ticks.map(n => <g key={n}><path d={`M${x(n)} 40v8`} stroke="#173b59" />
      <text x={x(n)} y={65} textAnchor="middle" fill="#173b59" fontSize={12}>{n}</text></g>)}
    {interval && [[interval.low, interval.left], [interval.high, interval.right]].map(([n, closed], i) =>
      <circle key={i} cx={x(Number(n))} cy={41} r={5} stroke="#166756" strokeWidth={2} fill={closed ? "#166756" : "white"} />)}
    {points.map(([n, label], i) => <g key={label}>
      <path d={`M${x(n)} 41v${i ? 11 : -15}`} stroke={i ? "#a34c17" : "#265fa8"} strokeWidth={2} />
      <text x={x(n)} y={i ? 82 : 20} textAnchor="middle" fill={i ? "#a34c17" : "#265fa8"} fontSize={13}>{label}</text>
    </g>)}
  </svg>;
}

function ComparisonBars({ values }: { values: [number, number][] }) {
  return <svg role="img" aria-label="Two fraction bars of equal length" viewBox="0 0 360 70" style={{ width: "100%", maxWidth: "24rem" }}>
    {values.map(([n, d], row) => Array.from({ length: d }, (_, i) =>
      <rect key={`${row}-${i}`} x={5 + 350 * i / d} y={5 + row * 33} width={350 / d} height={25}
        stroke="#324c63" fill={i < n ? "#9ad9c4" : "#eff4f9"} />))}
  </svg>;
}

export default function OrderingExplorer({ lab, methods = [], cards = [] }: {
  lab: OrderingLab; methods?: OrderingMethod[]; cards?: string[][];
}) {
  const [a, setA] = useState(lab === "fraction" ? 7 : -3);
  const [b, setB] = useState(lab === "fraction" ? 12 : 2);
  const [c, setC] = useState(11);
  const [d, setD] = useState(18);
  const [left, setLeft] = useState(true);
  const [right, setRight] = useState(false);
  const [picked, setPicked] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState("");
  const reset = () => { setPicked([]); setFeedback(""); };
  const range = (label: string, value: number, min: number, max: number, set: (n: number) => void) =>
    <label>{label} <output>{value}</output><input type="range" value={value} min={min} max={max} onChange={e => {
      set(Number(e.currentTarget.value)); reset();
    }}/></label>;
  const symbols = (x: string, y: string, explain: () => string) => <div className={styles.controls}>
    {["<", "=", ">"].map(symbol => <button type="button" key={symbol} onClick={() => {
      const correct = relation(x, y);
      setFeedback((symbol === correct ? "Correct. " : "Check the signs and values. ") + explain() + ` ${x} ${correct} ${y}.`);
    }}>{symbol}</button>)}
  </div>;
  const decimal = decimalPairs[index % decimalPairs.length];
  const values = cards[index % cards.length] ?? [];
  const scenario = methods[index % methods.length];
  const closed = { low: a, high: b, left, right };
  const target = integerInterval(a, b, left, right);
  return <section className={"card " + styles.explorer} aria-label={title[lab]} data-ordering-lab={lab}>
    <h3>{title[lab]}</h3>
    {lab === "line" && <>
      <div className={styles.controls}>{range("Value A", a, -5, 7, setA)}{range("Value B", b, -5, 7, setB)}</div>
      <NumberLine points={[[a, "A"], [b, "B"]]} />
      <p>Compare A and B by position.</p>
      {symbols(String(a), String(b), () => "Values increase from left to right.")}
    </>}
    {lab === "decimal" && <>
      <p>{decimal[0]} □ {decimal[1]}</p>
      {symbols(decimal[0], decimal[1], () => {
        const places = Math.max(...decimal.map(value => value.split(".")[1].length));
        return decimal.map(value => value.padEnd(value.indexOf(".") + places + 1, "0")).join(" and ") + " align at the decimal point.";
      })}
      <button type="button" onClick={() => { setIndex(index + 1); reset(); }}>Next pair</button>
    </>}
    {lab === "fraction" && <>
      <div className={styles.controls}>{range("First numerator", a, 0, b, setA)}
        {range("First denominator", b, 2, 20, value => { setB(value); setA(Math.min(a, value)); })}
        {range("Second numerator", c, 0, d, setC)}
        {range("Second denominator", d, 2, 20, value => { setD(value); setC(Math.min(c, value)); })}</div>
      <ComparisonBars values={[[a, b], [c, d]]}/>
      <p>{a}/{b} □ {c}/{d}</p>
      {symbols(`${a}/${b}`, `${c}/${d}`, () => `The cross-products are ${a * d} and ${c * b}.`)}
    </>}
    {lab === "sort" && <>
      <p>{index % 2 ? "Largest to smallest" : "Smallest to largest"}. Select every card, including ties.</p>
      <div className={styles.controls}>{values.map((value, i) => <button type="button" key={i} disabled={picked.includes(i)}
        onClick={() => { setPicked([...picked, i]); setFeedback(""); }}>{value}</button>)}</div>
      <p>Your order {picked.map(i => values[i]).join(", ")}</p>
      <div className={styles.controls}>
        <button type="button" disabled={picked.length !== values.length} onClick={() => {
          if (ordered(picked.map(i => values[i]), index % 2 === 1)) { setFeedback("Correct complete order."); return; }
          setFeedback("Compare exactly on a common scale. " + values.map(value => {
            const exact = rationalValue(value)!;
            return value + " = " + exact.numerator + "/" + exact.denominator;
          }).join(", ") + ".");
        }}>Check order</button>
        <button type="button" onClick={() => { setPicked(picked.slice(0, -1)); setFeedback(""); }}>Undo</button>
        <button type="button" onClick={() => { setIndex(index + 1); reset(); }}>New challenge</button>
      </div>
    </>}
    {lab === "boundary" && <>
      <div className={styles.controls}>{range("Lower bound", a, -5, 1, setA)}{range("Upper bound", b, 2, 7, setB)}
        <label><input type="checkbox" checked={left} onChange={e => { setLeft(e.target.checked); reset(); }}/>Include lower end</label>
        <label><input type="checkbox" checked={right} onChange={e => { setRight(e.target.checked); reset(); }}/>Include upper end</label>
      </div>
      <p>{a} {left ? "≤" : "<"} n {right ? "≤" : "<"} {b}</p>
      <NumberLine points={[]} interval={closed} />
      <div className={styles.controls}>{ticks.map(n => <button type="button" key={n} aria-pressed={picked.includes(n)}
        onClick={() => { setPicked(picked.includes(n) ? picked.filter(value => value !== n) : [...picked, n]); setFeedback(""); }}>{n}</button>)}</div>
      <button type="button" onClick={() => setFeedback(picked.length === target.length && target.every(n => picked.includes(n))
        ? "Correct complete set." : "Check both endpoints and all integers between them.")}>Check selected integers</button>
    </>}
    {lab === "method" && scenario && <>
      <p>{scenario[0]}</p>
      <div className={styles.controls}>{[1, 2, 3].map((_, i) => (i + index) % 3 + 1).map(option =>
        <button type="button" key={option} onClick={() => setFeedback(option === 1
          ? "Correct. " + scenario[4] : "Choose a comparison that preserves the exact quantities.")}>{scenario[option]}</button>)}</div>
      <button type="button" onClick={() => { setIndex(index + 1); reset(); }}>Next scenario</button>
    </>}
    <p role="status">{feedback}</p>
  </section>;
}
