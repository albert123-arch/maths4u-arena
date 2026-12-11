"use client";

import { useId, useState } from "react";
import { renderToString } from "katex";
import { Button, Select } from "./controls";
import { InteractiveExplorer } from "./interactive-explorer";

function Formula({ expression }: { expression: string }) {
  return <span dangerouslySetInnerHTML={{ __html: renderToString(expression) }} />;
}

type SignCase = {
  expression: string;
  cuts: number[];
  value: (x: number) => number;
  satisfies: (y: number) => boolean;
};
const signs: SignCase[] = [
  { expression: "(x+2)(x-1)>0", cuts: [-2, 1], value: x => (x + 2) * (x - 1), satisfies: y => y > 0 },
  { expression: "-(x+2)(x-1)\\ge0", cuts: [-2, 1], value: x => -(x + 2) * (x - 1), satisfies: y => y >= 0 },
  { expression: "(x-1)^2\\le0", cuts: [1], value: x => (x - 1) ** 2, satisfies: y => y <= 0 },
  { expression: "(x-1)^2+2>0", cuts: [], value: x => (x - 1) ** 2 + 2, satisfies: y => y > 0 },
  { expression: "-(x-1)^2-2\\ge0", cuts: [], value: x => -((x - 1) ** 2) - 2, satisfies: y => y >= 0 },
];

type LinePart = { label: string; sample: number; point: boolean };
function partition(cuts: number[]): LinePart[] {
  if (!cuts.length) return [{ label: "All real numbers", sample: 0, point: false }];
  const parts = cuts.flatMap((cut, i) => [
    { label: i === 0 ? `x < ${cut}` : `${cuts[i - 1]} < x < ${cut}`,
      sample: i === 0 ? cut - 1 : (cuts[i - 1] + cut) / 2, point: false },
    { label: `x = ${cut}`, sample: cut, point: true },
  ]);
  const last = cuts[cuts.length - 1];
  return [...parts, { label: `x > ${last}`, sample: last + 1, point: false }];
}

function SelectedLine({ parts, selected }: { parts: LinePart[]; selected: number[] }) {
  const dx = 296 / parts.length;
  return <svg viewBox="0 0 336 72" width="336" height="72" role="img"
    aria-label={selected.length ? "Selected: " + parts.filter((_, i) => selected.includes(i)).map(part => part.label).join(", ") : "No values selected"}>
    <path d="M12 32H324m-7 -5 7 5-7 5M19 27l-7 5 7 5" fill="none" stroke="currentColor" />
    {parts.map((part, i) => {
      const left = 20 + i * dx;
      const x = left + dx / 2;
      const active = selected.includes(i);
      if (part.point) return <g key={part.label}>
        <circle cx={x} cy="32" r="5" fill={active ? "#0e7368" : "white"} stroke="#0e7368" strokeWidth="2" />
        <text x={x} y="58" fill="currentColor" fontSize="12" textAnchor="middle">{part.sample}</text>
      </g>;
      if (!active) return null;
      return <path key={part.label}
        d={`M${i === 0 ? 13 : left - dx / 2 + 7} 32H${i === parts.length - 1 ? 323 : left + dx + dx / 2 - 7}`}
        stroke="#0e7368" strokeWidth="4" />;
    })}
  </svg>;
}

function SignsExplorer() {
  const id = useId();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const current = signs[index];
  const parts = partition(current.cuts);
  function clear() { setSelected([]); setChecked(false); }
  const mismatch = checked ? parts.findIndex((part, i) => selected.includes(i) !== current.satisfies(current.value(part.sample))) : -1;
  const wrong = parts[mismatch];
  return <InteractiveExplorer model="quadratic-signs" title="Build a quadratic solution set"
    introduction={<p>Select every section of the number line that satisfies the inequality. Select a root separately if equality is allowed. For an empty solution set, leave every box clear.</p>}
    controls={<>
      <label htmlFor={id}>Practice case</label>
      <Select id={id} value={index} onChange={event => { setIndex(Number(event.target.value)); clear(); }}>
        {signs.map((_, i) => <option key={i} value={i}>Case {i + 1}</option>)}
      </Select>
      {parts.map((part, i) => <label key={part.label}>
        <input type="checkbox" checked={selected.includes(i)} onChange={event => {
          setSelected(event.target.checked ? [...selected, i] : selected.filter(value => value !== i));
          setChecked(false);
        }} /> {part.label}
      </label>)}
      <Button type="button" onClick={() => setChecked(true)}>Check solution set</Button>
    </>}
    onReset={clear}
    diagram={<SelectedLine parts={parts} selected={selected} />}
    results={<>
      <p><Formula expression={current.expression} /></p>
      {checked && <p role="status">{!wrong ? "Correct. The selected values form the complete solution set."
        : wrong.point ? `Check equality at x = ${wrong.sample}. Does zero satisfy the sign in the question?`
          : `Test x = ${wrong.sample} in the section “${wrong.label}”. The sign is constant throughout that section.`}</p>}
    </>} />;
}

const families = [
  { formula: "x^2+kx+4=0", values: [-5, -4, -1, 0, 4, 5], coefficients: (k: number) => [1, k, 4] },
  { formula: "(k-1)x^2-2x+1=0", values: [-1, 0, 1, 2, 3], coefficients: (k: number) => [k - 1, -2, 1] },
];
const classifications = ["Two distinct real roots", "One repeated real root", "No real roots", "Linear equation"];

function DiscriminantExplorer() {
  const id = useId();
  const [familyIndex, setFamilyIndex] = useState(0);
  const family = families[familyIndex];
  const [parameter, setParameter] = useState(families[0].values[0]);
  const [choice, setChoice] = useState("");
  const [checked, setChecked] = useState(false);
  const [a, b, c] = family.coefficients(parameter);
  const delta = b * b - 4 * a * c;
  const expected = a === 0 ? 3 : delta > 0 ? 0 : delta === 0 ? 1 : 2;
  function clear() { setChoice(""); setChecked(false); }
  return <InteractiveExplorer model="quadratic-discriminant" title="Decide how many roots the equation has"
    introduction={<p>Choose a parameter value. Decide first whether the equation remains quadratic, then predict the number of roots.</p>}
    controls={<>
      <label htmlFor={id + "-family"}>Parameter location</label>
      <Select id={id + "-family"} value={familyIndex} onChange={event => {
        const next = Number(event.target.value);
        setFamilyIndex(next); setParameter(families[next].values[0]); clear();
      }}>
        <option value="0">Linear coefficient</option>
        <option value="1">Leading coefficient</option>
      </Select>
      <label htmlFor={id + "-parameter"}>Value of k</label>
      <Select id={id + "-parameter"} value={parameter} onChange={event => { setParameter(Number(event.target.value)); clear(); }}>
        {family.values.map(value => <option key={value} value={value}>{value}</option>)}
      </Select>
      <label htmlFor={id + "-classification"}>Your classification</label>
      <Select id={id + "-classification"} value={choice} onChange={event => { setChoice(event.target.value); setChecked(false); }}>
        <option value="">Choose a classification</option>
        {classifications.map((label, index) => <option key={label} value={index}>{label}</option>)}
      </Select>
      <Button type="button" disabled={choice === ""} onClick={() => setChecked(true)}>Check classification</Button>
    </>}
    onReset={clear}
    results={<>
      <p><Formula expression={family.formula + `,\\quad k=${parameter}`} /></p>
      {checked && <div role="status">{Number(choice) !== expected
        ? <p>Try again. {a === 0 ? "Check the coefficient of x² before using a discriminant." : "Recalculate b² − 4ac and check what its sign implies."}</p>
        : <p>Correct. {a === 0 ? <>The quadratic term vanishes. The equation becomes <Formula expression="-2x+1=0" />.</>
          : <>The discriminant is {delta}. {classifications[expected]}.</>}</p>}</div>}
    </>} />;
}

export default function QuadraticDecisionExplorer({ mode }: { mode: "signs" | "discriminant" }) {
  return mode === "signs" ? <SignsExplorer /> : <DiscriminantExplorer />;
}
