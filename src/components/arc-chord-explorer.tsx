"use client";

import { useCallback, useId, useState } from "react";
import katex from "katex";
import { Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

const views = {
  arc: "Minor arc",
  chord: "Chord",
  sector: "Minor sector",
  segment: "Minor segment",
  major: "Major segment",
};
type View = keyof typeof views;
const initial = { radius: "6", angle: "2.1" };
const formulas = katex.renderToString(String.raw`\begin{gathered}
  L_{\mathrm{arc}}=r\theta,\quad L_{\mathrm{chord}}=2r\sin(\theta/2)\\
  A_{\mathrm{minor\ segment}}=\tfrac12r^2(\theta-\sin\theta)
  \end{gathered}`, { displayMode: true });
const format = (n: number) => Number(n.toFixed(3));

function comparison(radius: number, theta: number) {
  const sector = radius ** 2 * theta / 2;
  const segment = radius ** 2 * (theta - Math.sin(theta)) / 2;
  return [
    { name: "Minor arc", value: radius * theta, unit: "cm" },
    { name: "Chord", value: 2 * radius * Math.sin(theta / 2), unit: "cm" },
    { name: "Major arc", value: radius * (2 * Math.PI - theta), unit: "cm" },
    { name: "Minor sector", value: sector, unit: "cm²" },
    { name: "Minor segment", value: segment, unit: "cm²" },
    { name: "Major segment", value: Math.PI * radius ** 2 - segment, unit: "cm²" },
  ];
}

function ArcDiagram({ radius, theta, view }: { radius: number; theta: number; view: View }) {
  const centre = 144, r = 12 * radius;
  const x = centre + r * Math.cos(theta / 2);
  const dy = r * Math.sin(theta / 2);
  const a = `${x},${centre - dy}`, b = `${x},${centre + dy}`;
  const minorArc = `A${r},${r} 0 0 1 ${b}`;
  const majorArc = `A${r},${r} 0 1 1 ${a}`;
  const region = view === "sector" ? `M144,144 L${a} ${minorArc} Z` :
    view === "segment" ? `M${a} ${minorArc} Z` : `M${b} ${majorArc} Z`;
  return <svg viewBox="0 0 288 288" role="img" aria-label={views[view] + " between points A and B on a circle centred at O"}>
    <circle cx={centre} cy={centre} r={r} fill="none" stroke="currentColor" strokeOpacity=".55" />
    {view === "sector" || view === "segment" || view === "major"
      ? <path d={region} fill="var(--c-primary)" fillOpacity=".22" stroke="var(--c-primary)" strokeWidth="2.5" />
      : <path d={view === "arc" ? `M${a} ${minorArc}` : `M${a} L${b}`}
        fill="none" stroke="var(--c-primary)" strokeWidth="3.5" />}
    {view !== "sector" && <path d={`M${a} L144,144 L${b}`} fill="none" stroke="currentColor" strokeDasharray="4 4" />}
    <circle cx={centre} cy={centre} r="3" fill="currentColor" />
    <text x="134" y="159" textAnchor="end" fontSize="14">O</text>
    <text x={x + 7} y={centre - dy - 5} fontSize="14">A</text>
    <text x={x + 7} y={centre + dy + 14} fontSize="14">B</text>
  </svg>;
}

export default function ArcChordExplorer() {
  const id = useId();
  const [values, setValues] = useState(initial);
  const [view, setView] = useState<View>("arc");
  const change = useCallback((key: string, value: string) => setValues(previous => ({ ...previous, [key]: value })), []);
  const radius = Number(values.radius), angle = Number(values.angle);
  const valid = radius >= 2 && radius <= 10 && angle >= 0.2 && angle <= 3.15;
  const theta = Math.min(angle, Math.PI);

  return <InteractiveExplorer model="arc-chord" title="Arc, chord and segment explorer"
    introduction={<p>Compare the curved arc, the straight chord and the regions they enclose.</p>}
    controls={<>
      <ExplorerRange id={id + "-radius"} parameter="radius" label="Radius (cm)" min={2} max={10}
        step={0.5} value={values.radius} onChange={change} />
      <ExplorerRange id={id + "-angle"} parameter="angle" label="Minor angle (rad)" min={0.2} max={3.15}
        step={0.05} value={values.angle} onChange={change} />
      <label htmlFor={id + "-view"}>Highlight</label>
      <Select id={id + "-view"} value={view} onChange={e => setView(e.target.value as View)}>
        {Object.entries(views).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
      </Select>
    </>}
    onReset={() => { setValues(initial); setView("arc"); }}
    diagram={valid && <ArcDiagram radius={radius} theta={theta} view={view} />}
    results={valid ? <>
      <p role="status">Angle used: {theta === Math.PI ? "π" : format(theta)} rad.</p>
      <table>
        <thead><tr><th scope="col">Quantity</th><th scope="col">Approximate value</th></tr></thead>
        <tbody>{comparison(radius, theta).map(({ name, value, unit }) =>
          <tr key={name}><th scope="row">{name}</th><td>{format(value)} {unit}</td></tr>)}</tbody>
      </table>
      <div className="math-content" dangerouslySetInnerHTML={{ __html: formulas }} />
    </> : <p role="alert">Enter a radius from 2 to 10 cm and an angle from 0.2 to 3.15 rad.</p>}
    prompt="With the same endpoints, which is longer, the minor arc or the chord?"
  />;
}
