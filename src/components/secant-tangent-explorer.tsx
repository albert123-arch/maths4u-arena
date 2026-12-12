"use client";

import { useCallback, useId, useState } from "react";
import katex from "katex";
import { Button, Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

const curves = {
  quadratic: { label: "x² − 2x + 3", formula: "x^2-2x+3", value: (x: number) => x * x - 2 * x + 3,
    slope: (x: number) => 2 * x - 2, overview: { minY: -4, maxY: 20, stepY: 4 } },
  cubic: { label: "x³ − 3x", formula: "x^3-3x", value: (x: number) => x ** 3 - 3 * x,
    slope: (x: number) => 3 * x ** 2 - 3, overview: { minY: -20, maxY: 20, stepY: 5 } },
  shifted: { label: "2x² + x − 1", formula: "2x^2+x-1", value: (x: number) => 2 * x * x + x - 1,
    slope: (x: number) => 4 * x + 1, overview: { minY: -4, maxY: 24, stepY: 4 } },
};
type Curve = keyof typeof curves;
const separations = [-1, -0.1, -0.01, 0, 0.01, 0.1, 1];
const comparison = [-0.1, -0.01, 0.01, 0.1];
const initial = { contact: "1", separation: "0.1", view: "overview" };
const overviewMinX = -3, overviewMaxX = 3, zoomRadius = 0.35;
const format = (n: number) => Number(n.toFixed(5));
const chord = (f: (x: number) => number, a: number, h: number) => (f(a + h) - f(a)) / h;
const formulas = Object.fromEntries(Object.entries(curves).map(([key, curve]) => [
  key, katex.renderToString(`f(x)=${curve.formula},\\quad m_h=\\frac{f(a+h)-f(a)}{h}\\ (h\\ne0)`, { displayMode: true }),
]));

function SecantPlot({ curve, a, h, zoom, showTangent, normal, clip }: {
  curve: Curve; a: number; h: number; zoom: boolean; showTangent: boolean; normal: boolean; clip: string;
}) {
  const { value, slope, overview } = curves[curve];
  const minX = zoom ? a - zoomRadius : overviewMinX, maxX = zoom ? a + zoomRadius : overviewMaxX;
  const yP = value(a);
  const samples = Array.from({ length: 121 }, (_, i) => {
    const x = minX + i * (maxX - minX) / 120;
    return { x, y: value(x) };
  });
  const heights = samples.map(point => point.y);
  const lo = Math.min(yP, ...heights), hi = Math.max(yP, ...heights), pad = Math.max((hi - lo) * 0.18, 0.12);
  const minY = zoom ? lo - pad : overview.minY, maxY = zoom ? hi + pad : overview.maxY;
  const xTicks = zoom ? [minX, (minX + maxX) / 2, maxX] : [-3, -2, -1, 0, 1, 2, 3];
  const yTicks = zoom ? [minY, (minY + maxY) / 2, maxY] :
    Array.from({ length: (maxY - minY) / overview.stepY + 1 }, (_, i) => minY + i * overview.stepY);
  const sx = (x: number) => 40 + 330 * (x - minX) / (maxX - minX);
  const sy = (y: number) => 204 - 180 * (y - minY) / (maxY - minY);
  const line = (gradient: number) => `M40 ${sy(yP + gradient * (minX - a))} L370 ${sy(yP + gradient * (maxX - a))}`;
  function point(x: number, name: string, color: string) {
    const px = sx(x), py = sy(value(x));
    const labelX = name === "P" ? px - 9 : px + 9;
    return <g fill={color} data-plot-point={name}>
      <circle cx={px} cy={py} r="4" />
      <text x={labelX} y={py - 9} textAnchor={name === "P" ? "end" : "start"} fontSize="12">{name}</text>
    </g>;
  }
  return <svg viewBox="0 0 392 239" role="img" aria-label={h === 0 ? "Curve with tangent at P" :
    showTangent ? "Curve with the chord PQ and tangent at P" : "Curve and chord through points P and Q"}>
    <defs><clipPath id={clip}><rect x="40" y="24" width="330" height="180" /></clipPath></defs>
    <rect x="40" y="24" width="330" height="180" fill="none" stroke="currentColor" strokeOpacity=".2" />
    <text x={minX <= 0 && maxX >= 0 ? sx(0) : 40} y="17" textAnchor="middle" fontSize="13">y</text>
    <text x="377" y={minY <= 0 && maxY >= 0 ? sy(0) + 4 : 209} fontSize="13">x</text>
    {xTicks.map(x => <g key={x}>
      <path d={`M${sx(x)} 204v4`} stroke="currentColor" />
      <text x={sx(x)} y="223" textAnchor="middle" fontSize="11">{format(x)}</text>
    </g>)}
    {yTicks.map(y => <g key={y}>
      <path d={`M36 ${sy(y)}h4`} stroke="currentColor" />
      <text x="33" y={sy(y) + 4} textAnchor="end" fontSize="10">{Number(y.toPrecision(3))}</text>
    </g>)}
    <g clipPath={`url(#${clip})`}>
      <path data-plot-axis="x" d={`M40 ${sy(0)}H370`} fill="none" stroke="currentColor" strokeOpacity=".6" />
      <path data-plot-axis="y" d={`M${sx(0)} 24V204`} fill="none" stroke="currentColor" strokeOpacity=".6" />
      <polyline points={samples.map(({ x, y }) => `${sx(x).toFixed(2)},${sy(y).toFixed(2)}`).join(" ")}
        fill="none" stroke="var(--c-primary)" strokeWidth="2.4" />
      {h !== 0 && <path d={line(chord(value, a, h))} fill="none" stroke="var(--c-warning-text)" strokeWidth="2" />}
      {showTangent && <path d={line(slope(a))} fill="none" stroke="currentColor" strokeDasharray="5 4" strokeWidth="2" />}
      {normal && showTangent && <path data-normal="" d={slope(a)===0?"M"+sx(a)+" 24V204":line(-1/slope(a))}
        stroke="currentColor" strokeDasharray="1 4" strokeLinecap="round" strokeWidth="2.2" fill="none"/>}
      {point(a, "P", "var(--c-primary)")}
      {h !== 0 && point(a + h, "Q", "var(--c-warning-text)")}
    </g>
  </svg>;
}

export default function SecantTangentExplorer({normal=false}:{normal?:boolean}={}) {
  const id = useId();
  const [curve, setCurve] = useState<Curve>("quadratic");
  const [values, setValues] = useState(initial);
  const [revealed, setRevealed] = useState(false);
  const change = useCallback((key: string, value: string) => setValues(previous => ({ ...previous, [key]: value })), []);
  const a = values.contact.trim() ? Number(values.contact) : NaN;
  const h = Number(values.separation), zoom = values.view === "zoom";
  const valid = a >= -1.5 && a <= 1.5 && Number.isInteger(a * 4);
  const showTangent = revealed || h === 0;
  const { value, slope } = curves[curve];
  return <InteractiveExplorer model="secant-tangent" title="Secant and tangent explorer"
    introduction={<p>Bring Q closer to P from either side and compare the chord gradients.</p>}
    controls={<>
      <label htmlFor={id + "-curve"}>Curve</label>
      <Select id={id + "-curve"} value={curve} onChange={e => setCurve(e.target.value as Curve)}>
        {Object.entries(curves).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}
      </Select>
      <ExplorerRange id={id + "-contact"} parameter="contact" label="Contact x" min={-1.5} max={1.5}
        step={0.25} value={values.contact} onChange={change} />
      <label htmlFor={id + "-separation"}>Horizontal separation h</label>
      <Select id={id + "-separation"} value={values.separation} onChange={e => change("separation", e.target.value)}>
        {separations.map(value => <option key={value} value={value}>{value === 0 ? "Limit (h → 0)" : value}</option>)}
      </Select>
      <label htmlFor={id + "-view"}>Graph view</label>
      <Select id={id + "-view"} value={values.view} onChange={e => change("view", e.target.value)}>
        <option value="overview">Overview</option><option value="zoom">Zoom near P</option>
      </Select>
      {valid && h !== 0 && <Button type="button" variant="outline" onClick={() => setRevealed(!revealed)}>
        {revealed ? "Hide tangent" : "Reveal tangent"}
      </Button>}
    </>}
    onReset={() => { setCurve("quadratic"); setValues(initial); setRevealed(false); }}
    diagram={valid && <SecantPlot curve={curve} a={a} h={h} zoom={zoom} showTangent={showTangent} normal={normal} clip={id + "-plot"} />}
    results={valid ? <>
      <div className="math-content" dangerouslySetInnerHTML={{ __html: formulas[curve] }} />
      <div role="status">
        <p>Chord gradient: {h === 0 ? "Undefined at h = 0" : format(chord(value, a, h))}</p>
        <p>Tangent gradient: {showTangent ? format(slope(a)) : "Predict before revealing"}</p>
        {normal && showTangent && <p>Dotted normal · {slope(a)===0?"vertical line x = "+format(a):"gradient "+format(-1/slope(a))}</p>}
        {zoom && Math.abs(h) > zoomRadius && <p>Q is outside the zoomed view.</p>}
      </div>
      <table>
        <thead><tr><th scope="col">Separation h</th><th scope="col">Chord gradient</th></tr></thead>
        <tbody>{comparison.map(h => <tr key={h}><th scope="row">{h}</th><td>{format(chord(value, a, h))}</td></tr>)}</tbody>
      </table>
    </> : <p role="alert">Enter a contact x from −1.5 to 1.5 in steps of 0.25.</p>}
    prompt="Do the chord gradients approach the same value when Q approaches P from the left and from the right?"
  />;
}
