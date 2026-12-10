"use client";

import { useCallback, useId, useState } from "react";
import katex from "katex";
import { Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

type Mode = "square" | "signed";
const ratios = [-1.2, -1, -0.8, -0.5, 0, 0.5, 0.8, 0.95, 1, 1.2];
const initial = { count: "5", first: "4", ratio: "-0.5" };
const math = (formula: string) => katex.renderToString(formula, { displayMode: true });
const limitFormula = math(String.raw`S_\infty=\frac{a}{1-r},\quad |r|<1`);
const format = (value: number) => Number(value.toPrecision(7)).toString();

function UnitSquare({ count }: { count: number }) {
  return <svg viewBox="0 0 286 270" role="img" aria-label={`Unit square filled by ${count} successive half-width strips`}>
    {Array.from({ length: count }, (_, i) => {
      const width = 248 / 2 ** (i + 1), x = 19 + 248 * (1 - 2 ** -i);
      return <rect key={i} x={x} y="10" width={width} height="248" fill="var(--c-primary)" fillOpacity={i % 2 ? 0.24 : 0.4} />;
    })}
    <rect x="19" y="10" width="248" height="248" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>;
}

function PartialSums({ sums, limit }: { sums: number[]; limit: number | null }) {
  const last = sums.length - 1;
  const low = Math.min(0, ...sums, limit ?? 0), high = Math.max(0, ...sums, limit ?? 0);
  const span = high - low || 1;
  const x = (n: number) => 54 + 308 * n / last;
  const y = (value: number) => 183 - 148 * (value - low + span * 0.12) / (span * 1.24);
  const levels = [...new Set([0, low, high])];
  const xLabels = [...new Set([0, Math.floor(last / 2), last])];
  return <svg viewBox="0 0 384 220" role="img" aria-label="Discrete partial sums and the limit when it exists">
    <path d={`M54 24V183 M54 ${y(0)}H372`} fill="none" stroke="currentColor" strokeOpacity=".6" />
    <text x="18" y="18" fontSize="14">Sₙ</text>
    <text x="372" y="209" fontSize="13">n</text>
    {levels.map(value => <text key={value} x="48" y={y(value) + 4} textAnchor="end" fontSize="11">
      {Math.abs(value) < 0.001 && value !== 0 ? value.toExponential(1) : Number(value.toPrecision(3))}
    </text>)}
    {limit !== null && <line x1="54" x2="372" y1={y(limit)} y2={y(limit)}
      stroke="currentColor" strokeDasharray="5 4" />}
    {sums.map((sum, i) => <g key={i}>
      <line x1={x(i)} y1={y(0)} x2={x(i)} y2={y(sum)} stroke="var(--c-primary)" strokeOpacity=".45" />
      <circle cx={x(i)} cy={y(sum)} r={i === last ? 4.8 : 3} fill="var(--c-primary)" />
    </g>)}
    {xLabels.map(i => <text key={i} x={x(i)} y="205" textAnchor="middle" fontSize="12">{i}</text>)}
  </svg>;
}

function signedSeries(first: number, ratio: number, count: number) {
  const sums = [0, ...Array.from({ length: count }, (_, i) => ratio === 1
    ? first * (i + 1) : first * (1 - ratio ** (i + 1)) / (1 - ratio))];
  const limit = first === 0 ? 0 : Math.abs(ratio) < 1 ? first / (1 - ratio) : null;
  const remainder = limit === null ? null : limit * ratio ** count;
  const classification = first === 0 ? "Zero series" : limit === null ? "Divergent"
    : ratio < 0 ? "Alternating convergence" : "Convergent";
  return { sums, limit, remainder, classification };
}

export default function SeriesConvergenceExplorer() {
  const id = useId();
  const [mode, setMode] = useState<Mode>("square");
  const [values, setValues] = useState(initial);
  const change = useCallback((key: string, value: string) => setValues(previous => ({ ...previous, [key]: value })), []);
  const max = mode === "square" ? 12 : 20;
  const count = Number(values.count), first = Number(values.first), ratio = Number(values.ratio);
  const validCount = Number.isInteger(count) && count >= 1 && count <= max;
  const validFirst = values.first.trim() && Number.isInteger(first) && first >= -8 && first <= 8;
  const square = mode === "square" && validCount;
  const signed = mode === "signed" && validCount && validFirst ? signedSeries(first, ratio, count) : undefined;
  const denominator = square ? 2 ** count : 1;
  return <InteractiveExplorer model="series-convergence" title="Geometric series convergence explorer"
    introduction={<p>Build a unit square from smaller strips, or compare partial sums for positive and negative ratios.</p>}
    controls={<>
      <label htmlFor={id + "-mode"}>Visual mode</label>
      <Select id={id + "-mode"} value={mode} onChange={e => {
        const next = e.target.value as Mode;
        if (next === "square" && count > 12) change("count", "12");
        setMode(next);
      }}>
        <option value="square">Unit square</option><option value="signed">Signed partial sums</option>
      </Select>
      <ExplorerRange id={id + "-count"} parameter="count" label="Terms included" min={1} max={max}
        step={1} value={values.count} onChange={change} />
      {mode === "signed" && <>
        <ExplorerRange id={id + "-first"} parameter="first" label="First term" min={-8} max={8}
          step={1} value={values.first} onChange={change} />
        <label htmlFor={id + "-ratio"}>Common ratio</label>
        <Select id={id + "-ratio"} value={values.ratio} onChange={e => change("ratio", e.target.value)}>
          {ratios.map(r => <option key={r} value={r}>{r}</option>)}
        </Select>
      </>}
    </>}
    onReset={() => { setMode("square"); setValues(initial); }}
    diagram={square ? <UnitSquare count={count} /> : signed && <PartialSums sums={signed.sums} limit={signed.limit} />}
    results={square ? <div role="status">
      <div className="math-content" dangerouslySetInnerHTML={{
        __html: math(`S_{${count}}=\\frac{${denominator - 1}}{${denominator}},\\qquad 1-S_{${count}}=\\frac{1}{${denominator}}`),
      }} />
    </div> : signed ? <div role="status">
      <p><strong>{signed.classification}</strong></p>
      <dl>
        <dt>Current sum</dt><dd>{format(signed.sums[count])}</dd>
        <dt>Sum to infinity</dt><dd>{signed.limit === null ? "Does not exist" : format(signed.limit)}</dd>
        <dt>Signed remainder</dt><dd>{signed.remainder === null ? "Not defined" : format(signed.remainder)}</dd>
      </dl>
      <div className="math-content" dangerouslySetInnerHTML={{ __html: limitFormula }} />
      <p>The zero series always sums to zero. The dashed line marks the limit when one exists.</p>
    </div> : <p role="alert">Enter a whole number of terms and, for signed sums, a whole first term from −8 to 8.</p>}
    prompt="With a negative ratio between −1 and 0, do successive partial sums stay on the same side of the limit?"
  />;
}
