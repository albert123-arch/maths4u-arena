"use client";

import { useId, useState } from "react";
import { prime, vennLabels } from "@/lib/igcse-answer-format";
import { circles, expressions, fromThree, fromTwo, masks, membership, regionPositions, setEqual,
  validCounts, type SetsLab, type VennSets } from "@/lib/venn-model";
import { MathContent } from "./ui";
import styles from "./number-types-explorer.module.css";

const titles = {
  roster: "Set builder workshop", subset: "Membership and subset lab", shade: "Venn shading studio",
  sort: "Element placement studio", two: "Two-set count lab", three: "Three-set count lab",
};
const candidates = Array.from({ length: 15 }, (_, index) => index + 1);
const roster = [
  { u: candidates.map(n => n - 5), rule: "Integers from −2 inclusive to 6 exclusive", test: (n: number) => n >= -2 && n < 6 },
  { u: [...candidates, 16, 17, 18], rule: "Positive factors of 24", test: (n: number) => 24 % n === 0 },
  { u: candidates, rule: "Prime numbers", test: prime },
];
const setPresets = [
  [candidates.filter(n => n % 2 === 0), candidates.filter(n => n % 3 === 0), [1, 4, 9]],
  [candidates.filter(prime), candidates.filter(n => n <= 10), candidates.filter(n => n % 2 !== 0)],
];
const setRules = [["Even numbers", "Multiples of three", "Square numbers"], ["Prime numbers", "Numbers up to 10", "Odd numbers"]];

function VennDiagram({ sets, selected, values }: { sets: VennSets; selected: number[]; values: string[] }) {
  const id = useId().replace(/[^\w-]/g, "");
  const height = sets === 3 ? 298 : 235;
  const geometry = circles.slice(0, sets);
  return <svg viewBox={`0 0 360 ${height}`} role="img" aria-label={`${sets}-set Venn diagram`} style={{ width: "100%", maxWidth: 400 }}>
    <defs>
      {geometry.map(([x, y, r], i) => <clipPath id={`${id}-clip-${i}`} key={i}><circle cx={x} cy={y} r={r} /></clipPath>)}
      {selected.map(mask => <mask id={`${id}-mask-${mask}`} maskUnits="userSpaceOnUse" x={0} y={0} width={360} height={height} key={mask}>
        <rect width={360} height={height} fill="white" />
        {geometry.map(([x, y, r], i) => mask & (1 << i) ? null : <circle key={i} cx={x} cy={y} r={r} fill="black" />)}
      </mask>)}
    </defs>
    <rect x={8} y={8} width={344} height={height - 16} rx={4} fill="#f4fbfa" stroke="#324c63" />
    {selected.map(mask => geometry.reduceRight((figure, _, i) => mask & (1 << i)
      ? <g key={i} clipPath={`url(#${id}-clip-${i})`}>{figure}</g> : figure,
    <rect x={9} y={9} width={342} height={height - 18} fill="#9bd9c9" mask={`url(#${id}-mask-${mask})`}/>)
    ).map((element, i) => <g key={selected[i]}>{element}</g>)}
    {geometry.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="none" stroke="#324c63" />)}
    <text x={18} y={28} fill="#17324a">ℰ</text>
    <text x={70} y={41} fill="#17324a">A</text>
    <text x={291} y={41} fill="#17324a">B</text>
    {sets === 3 && <text x={248} y={245} fill="#17324a">C</text>}
    {regionPositions[sets].map(([x, y], i) => {
      const lines = (values[i] ?? "").split("\n");
      return lines.map((line, index) => <text key={`${i}-${index}`} x={x} y={y + 13 * index} textAnchor="middle" fill="#17324a"
        fontSize={line.length > 9 ? 10 : 13}>{line}</text>);
    })}
  </svg>;
}

export default function SetsExplorer({ lab, sets }: { lab: SetsLab; sets: VennSets }) {
  const [scenario, setScenario] = useState(0);
  const [chosen, select] = useState<number[]>([]);
  const [a, setA] = useState([1, 3]);
  const [b, setB] = useState([1, 2, 3, 4]);
  const [predicate, setPredicate] = useState("subset");
  const [item, setItem] = useState(1);
  const [assignments, setAssignments] = useState<Record<number, number>>({});
  const [inputs, setInputs] = useState(sets === 2 ? ["45", "22", "19", "8"] : ["75", "32", "31", "30", "12", "10", "9", "4"]);
  const [entries, setEntries] = useState<string[]>([]);
  const [result, setResult] = useState("");
  const [reveal, show] = useState(false);
  const labels = vennLabels[sets];
  const toggle = (values: number[], value: number) => values.includes(value) ? values.filter(n => n !== value) : [...values, value];
  const reset = () => { show(false); setResult(""); };
  const choices = (values: number[], selected: number[], change: (n: number) => void) =>
    <div className={styles.controls}>{values.map(n => <button key={n} type="button" aria-pressed={selected.includes(n)}
      onClick={() => { change(n); reset(); }}>{n}</button>)}</div>;
  const next = () => { setScenario(scenario + 1); select([]); setAssignments({}); reset(); };
  const check = (correct: boolean) => setResult(correct ? "Correct." : "Check each condition and try again.");
  const rosterCase = roster[scenario % roster.length];
  const expectedRoster = rosterCase.u.filter(rosterCase.test);
  const expression = expressions[sets][scenario % expressions[sets].length];
  const shaded = masks(sets).filter(expression.test);
  const preset = setPresets[scenario % setPresets.length].slice(0, sets);
  const correctAssignments = Object.fromEntries(candidates.map(n => [n, membership(n, preset)]));
  const values = inputs.map(value => value.trim() && /^\d+$/.test(value) ? Number(value) : NaN);
  const counts = sets === 2 ? fromTwo(values[0], values[1], values[2], values[3])
    : fromThree(values[0], values[1], values[2], values[3], values[4], values[5], values[6], values[7]);
  const countLabels = sets === 2 ? ["Universe", "A", "B", "Intersection"] : ["Universe", "A", "B", "C", "AB inclusive", "AC inclusive", "BC inclusive", "All three"];

  return <section className={"card " + styles.explorer} aria-label={titles[lab]} data-sets-lab={lab}>
    <h3>{titles[lab]}</h3>
    {lab === "roster" && <>
      <p>{rosterCase.rule}. Select every qualifying element.</p>
      {choices(rosterCase.u, chosen, value => select(toggle(chosen, value)))}
      <div className={styles.controls}>
        <button type="button" onClick={() => check(setEqual(chosen, expectedRoster))}>Check roster</button>
        <button type="button" onClick={() => show(true)}>Reveal roster</button>
        <button type="button" onClick={next}>Next rule</button>
      </div>
      {reveal && <p>Correct roster {"{" + expectedRoster.join(", ") + "}"}. Cardinality {expectedRoster.length}.</p>}
    </>}
    {lab === "subset" && <>
      <p>Change the members of both sets, then decide whether the statement is true.</p>
      <h4>Set A</h4>{choices([1, 2, 3, 4, 5, 6], a, n => setA(toggle(a, n)))}
      <h4>Set B</h4>{choices([1, 2, 3, 4, 5, 6], b, n => setB(toggle(b, n)))}
      <label>Statement<select value={predicate} onChange={e => { setPredicate(e.target.value); reset(); }}>
        <option value="subset">A is a subset of B</option><option value="member">2 belongs to A</option>
      </select></label>
      <div className={styles.controls}>{[true, false].map(answer => <button type="button" key={String(answer)}
        onClick={() => check(answer === (predicate === "subset" ? a.every(n => b.includes(n)) : a.includes(2)))}>{answer ? "True" : "False"}</button>)}</div>
    </>}
    {lab === "shade" && <>
      <MathContent html={`<p>Shade \\( ${expression.math} \\).</p>`} />
      <VennDiagram sets={sets} selected={reveal ? shaded : chosen} values={labels} />
      <div className={styles.controls}>{labels.map((label, mask) => <button type="button" aria-pressed={chosen.includes(mask)}
        key={label} onClick={() => { select(toggle(chosen, mask)); reset(); }}>{label}</button>)}</div>
      <div className={styles.controls}>
        <button type="button" onClick={() => check(setEqual(chosen, shaded))}>Check shading</button>
        <button type="button" onClick={() => show(true)}>Reveal shading</button>
        <button type="button" onClick={next}>Next expression</button>
      </div>
      {reveal && <p>{expression.reason}</p>}
    </>}
    {lab === "sort" && <>
      <p>{preset.map((_, i) => "ABC"[i] + " contains " + setRules[scenario % setRules.length][i].toLowerCase()).join(". ")}.</p>
      <VennDiagram sets={sets} selected={[]} values={labels.map((_, mask) => {
        const placed = candidates.filter(n => (reveal ? correctAssignments : assignments)[n] === mask);
        return Array.from({ length: Math.ceil(placed.length / 3) }, (_, i) => placed.slice(i * 3, i * 3 + 3).join(", ")).join("\n");
      })} />
      <div className={styles.controls}>
        <label>Element<select value={item} onChange={e => setItem(Number(e.target.value))}>
          {candidates.map(n => <option value={n} key={n}>{n}{assignments[n] !== undefined ? " · " + labels[assignments[n]] : ""}</option>)}
        </select></label>
        <label>Place in<select value={assignments[item] ?? ""} onChange={e => {
          setAssignments({ ...assignments, [item]: Number(e.target.value) }); reset();
        }}><option disabled value="">Choose a region</option>{labels.map((label, mask) => <option key={label} value={mask}>{label}</option>)}</select></label>
      </div>
      <div className={styles.controls}>
        <button type="button" onClick={() => check(candidates.every(n => assignments[n] === correctAssignments[n]))}>Check placement</button>
        <button type="button" onClick={() => show(true)}>Reveal placement</button>
        <button type="button" onClick={next}>Next sets</button>
      </div>
    </>}
    {(lab === "two" || lab === "three") && <>
      <p>Change the inclusive totals and calculate the count in each region.</p>
      <div className={styles.controls}>{countLabels.map((label, i) => <label key={label}>{label}
        <input type="number" min={0} value={inputs[i]} onChange={e => {
          setInputs(inputs.map((value, index) => index === i ? e.target.value : value)); reset();
        }} /></label>)}</div>
      <VennDiagram sets={sets} selected={[]} values={reveal && validCounts(counts) ? counts.map(String) : labels} />
      <div className={styles.controls}>{labels.map((label, i) => <label key={label}>{label}
        <input type="number" min={0} value={entries[i] ?? ""} onChange={e => {
          const nextEntries = [...entries]; nextEntries[i] = e.target.value; setEntries(nextEntries); reset();
        }} /></label>)}</div>
      <div className={styles.controls}>
        <button type="button" onClick={() => validCounts(counts)
          ? check(counts.every((count, i) => /^\d+$/.test(entries[i] ?? "") && Number(entries[i]) === count))
          : setResult("These totals cannot form a valid Venn diagram.")}>Check counts</button>
        <button type="button" onClick={() => validCounts(counts) ? show(true) : setResult("These totals cannot form a valid Venn diagram.")}>Reveal counts</button>
      </div>
      {reveal && <p>{labels.map((label, i) => label + " " + counts[i]).join(", ")}.</p>}
    </>}
    <p role="status">{result}</p>
  </section>;
}
