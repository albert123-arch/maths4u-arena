"use client";

import { useState } from "react";
import { checkExact } from "@/lib/exact-answer";
import { cubeLayers, recallFacts, rootBounds, type PowerMethod, type PowersRootsLab } from "@/lib/powers-roots-model";
import { MathContent } from "./ui";
import styles from "./number-types-explorer.module.css";

const title: Record<PowersRootsLab, string> = {
  "square-builder": "Square builder", "cube-layers": "Cube layers", "root-bounds": "Root bounds lab", "power-root": "Power and root machine",
  "sign-brackets": "Sign and brackets lab", recall: "Recall trainer", "method-challenge": "Choose the method",
};

function equivalent(input: string, expected: string) {
  if (expected === "no real root") return /^(?:no real root|not real|non-real)$/i.test(input.trim());
  try {
    return checkExact({ key: "answer", label: "Prediction", type: "number", expected }, input);
  } catch { return false; }
}

function TileArray({ n }: { n: number }) {
  return <svg role="img" aria-label="Original square with a border for the next square" viewBox="0 0 180 180" style={{ width: "min(100%, 14rem)" }}>
    {Array.from({ length: (n + 1) ** 2 }, (_, i) => {
      const side = 176 / (n + 1), x = i % (n + 1), y = Math.floor(i / (n + 1));
      return <rect key={i} x={2 + x * side} y={2 + y * side} width={side - 1} height={side - 1} rx={1}
        fill={x === n || y === n ? "#8ad5ba" : "#aac9ed"} stroke="#455c77" strokeWidth=".5" />;
    })}
  </svg>;
}

function LayerDiagram({ n, removed }: { n: number; removed: number }) {
  return <svg role="img" aria-label="Cube layers with removed layers outlined" viewBox="0 0 220 160" style={{ width: "min(100%, 18rem)" }}>
    {Array.from({ length: n }, (_, i) => {
      const y = 123 - 11 * i, active = i < n - removed;
      return <g key={i} stroke="#455c77" strokeDasharray={active ? undefined : "4 4"}>
        <polygon points={`12,${y} 114,${y - 42} 207,${y - 17} 105,${y + 25}`} fill={active ? "#aac9ed" : "none"} />
        <path d={`M12 ${y} V${y + 10} L105 ${y + 35} L207 ${y - 7} V${y - 17} M105 ${y + 25} V${y + 35}`}
          fill={active ? "#77abce" : "none"} />
      </g>;
    })}
  </svg>;
}

export default function PowersRootsExplorer({ lab, methods = [] }: { lab: PowersRootsLab; methods?: PowerMethod[] }) {
  const [n, setN] = useState(lab === "root-bounds" ? 58 : lab === "power-root" ? -3 : 5);
  const [index, setIndex] = useState(lab === "cube-layers" ? 1 : 2);
  const [guess, setGuess] = useState<string[]>([]);
  const [result, setResult] = useState("");
  const [card, setCard] = useState(0);
  const [correct, setCorrect] = useState<number[]>([]);
  const root = rootBounds(n, index);
  const fact = recallFacts[card];
  const scenario = methods[card];
  const reset = () => { setGuess([]); setResult(""); };
  const range = (label: string, value: number, min: number, max: number, change: (n: number) => void) =>
    <label>{label} <output>{value}</output><input type="range" value={value} min={min} max={max} onChange={event => {
      change(Number(event.currentTarget.value)); reset();
    }} /></label>;
  const predictions = (requirements: string[], keys: string[], detail: string) => <>
    <div className={styles.controls}>{requirements.map((label, i) => <label key={label}>{label}
      <input value={guess[i] ?? ""} onChange={event => {
        const next = [...guess]; next[i] = event.currentTarget.value; setGuess(next); setResult("");
      }} /></label>)}
      <button type="button" onClick={() => {
        const right = keys.every((value, i) => equivalent(guess[i] ?? "", value));
        if (lab === "recall" && right && !correct.includes(card)) setCorrect([...correct, card]);
        setResult((right ? "Correct. " : "Check your prediction. ") + detail);
      }}>Check prediction</button>
    </div>
  </>;
  const tex = (math: string) => <MathContent html={`<p>\\( ${math} \\)</p>`} />;
  const removed = Math.min(index, n);
  return <section className={"card " + styles.explorer} aria-label={title[lab]} data-powers-roots-lab={lab}>
    <h3>{title[lab]}</h3>
    {lab === "square-builder" && <>
      {range("Original side", n, 1, 15, setN)}
      <TileArray n={n} />
      {predictions(["New tiles"], [String(2 * n + 1)], `The new border adds ${n} + ${n} + 1 = ${2 * n + 1} tiles.`)}
    </>}
    {lab === "cube-layers" && <>
      <div className={styles.controls}>{range("Cube edge", n, 1, 8, value => { setN(value); setIndex(Math.min(value, index)); })}
        {range("Layers removed", removed, 0, n, setIndex)}</div>
      <LayerDiagram n={n} removed={removed} />
      {predictions(["Blocks remaining"], [String(cubeLayers(n, removed).remaining)],
        `${n - removed} layers of ${n * n} blocks give ${cubeLayers(n, removed).remaining} blocks.`)}
    </>}
    {lab === "root-bounds" && <>
      <div className={styles.controls}>{range("Radicand", n, -150, 250, setN)}{range("Root index", index, 2, 5, setIndex)}</div>
      {tex(`\\sqrt[${index}]{${n}}`)}
      {!root ? predictions(["Real value"], ["no real root"], "A negative radicand has no real even root.")
        : root.lo === root.hi ? predictions(["Exact root"], [String(root.lo)], `The exact root is ${root.lo}.`)
          : predictions(["Lower integer", "Upper integer"], [String(root.lo), String(root.hi)],
            `The root lies between ${root.lo} and ${root.hi} because their powers enclose ${n}.`)}
    </>}
    {lab === "power-root" && <>
      <div className={styles.controls}>{range("Signed base", n, -8, 8, setN)}{range("Index", index, 2, 6, setIndex)}</div>
      {tex(`(${n})^{${index}}\\qquad \\sqrt[${index}]{(${n})^{${index}}}`)}
      {predictions(["Power", "Corresponding root"], [String(n ** index), String(index % 2 ? n : Math.abs(n))],
        `The power is ${n ** index}. The principal root is ${index % 2 ? n : Math.abs(n)}.`)}
    </>}
    {lab === "sign-brackets" && <>
      <div className={styles.controls}>{range("Magnitude", n, 1, 9, setN)}{range("Index", index, 2, 5, setIndex)}</div>
      {tex(`-${n}^{${index}}\\qquad(-${n})^{${index}}`)}
      {predictions(["External minus", "Negative base"], [String(-(n ** index)), String((-n) ** index)],
        `External minus: ${-(n ** index)}. Negative base: ${(-n) ** index}.`)}
    </>}
    {lab === "recall" && fact && <>
      <p>Fact {card + 1} of {recallFacts.length}. Correct so far {correct.length}.</p>
      {tex(fact.tex)}
      {predictions(["Value"], [String(fact.value)], `The value is ${fact.value}.`)}
      <div className={styles.controls}>
        <button type="button" onClick={() => { setCard((card + 1) % recallFacts.length); reset(); }}>Next fact</button>
        <button type="button" onClick={() => { setCard(0); setCorrect([]); reset(); }}>Restart</button>
      </div>
    </>}
    {lab === "method-challenge" && scenario && <>
      <p>{scenario[0]}</p>
      <div className={styles.controls}>
        <label>First operation<select value={guess[0] ?? ""} onChange={event => { setGuess([event.target.value]); setResult(""); }}>
          <option value="">Choose a method</option>{Array.from(new Set(methods.map(method => method[1]))).sort()
            .map(method => <option key={method}>{method}</option>)}</select></label>
        <button type="button" disabled={!guess[0]} onClick={() => setResult(
          (guess[0] === scenario[1] ? "Correct. " : "A useful first step is " + scenario[1].toLowerCase() + ". ") + scenario[2])}>Check choice</button>
        <button type="button" onClick={() => { setCard((card + 1) % methods.length); reset(); }}>Next scenario</button>
      </div>
    </>}
    <p role="status">{result}</p>
  </section>;
}
