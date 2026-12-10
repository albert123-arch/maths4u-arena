"use client";

import { useCallback, useId, useMemo, useState } from "react";
import katex from "katex";
import { Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

type Wave = "sin" | "cos";
type Unit = "rad" | "deg";
const initial = { rotation: "60" };
const radians = (degrees: number) => degrees * Math.PI / 180;
const waveX = (angle: number, min: number, max: number) => 24 + 312 * (angle - min) / (max - min);
const waveY = (value: number) => 236 - 43 * value;
const sine = ["0", "\\frac{\\sqrt6-\\sqrt2}{4}", "\\frac12", "\\frac{\\sqrt2}{2}",
  "\\frac{\\sqrt3}{2}", "\\frac{\\sqrt6+\\sqrt2}{4}", "1"];
const tangent = ["0", "2-\\sqrt3", "\\frac{\\sqrt3}{3}", "1", "\\sqrt3", "2+\\sqrt3"];
const signed = (magnitude: string, negative: boolean) => negative && magnitude !== "0" ? "-" + magnitude : magnitude;

function angleTex(degrees: number, unit: Unit) {
  if (unit === "deg") return degrees + "^{\\circ}";
  if (degrees === 0) return "0";
  const denominator = [1, 2, 3, 4, 6, 12].find(d => (degrees * d) % 180 === 0)!;
  const n = Math.abs(degrees * denominator / 180);
  const top = (n === 1 ? "" : n) + "\\pi";
  return (degrees < 0 ? "-" : "") + (denominator === 1 ? top : `\\frac{${top}}{${denominator}}`);
}

function exactRatios(degrees: number) {
  const direction = ((degrees % 360) + 360) % 360;
  const fromAxis = direction % 180;
  const reference = Math.min(fromAxis, 180 - fromAxis);
  const sineNegative = direction > 180, cosineNegative = direction > 90 && direction < 270;
  return {
    sine: signed(sine[reference / 15], sineNegative),
    cosine: signed(sine[(90 - reference) / 15], cosineNegative),
    tangent: reference === 90 ? "\\text{undefined}" : signed(tangent[reference / 15], sineNegative !== cosineNegative),
    quadrant: direction % 90 === 0 ? "On an axis" : "Quadrant " + ["I", "II", "III", "IV"][Math.floor(direction / 90)],
  };
}

function CircleAndWave({ degrees, wave, unit }: { degrees: number; wave: Wave; unit: Unit }) {
  const min = Math.min(0, Math.floor(degrees / 360) * 360);
  const max = Math.max(360, Math.ceil(degrees / 360) * 360);
  const scaleX = (angle: number) => waveX(angle, min, max);
  const curve = useMemo(() => Array.from({ length: 181 }, (_, i) => {
    const x = min + i * (max - min) / 180;
    return [waveX(x, min, max), waveY(Math[wave](radians(x)))].map(n => n.toFixed(2)).join(",");
  }).join(" "), [min, max, wave]);
  const theta = radians(degrees), px = 180 + 70 * Math.cos(theta), py = 88 - 70 * Math.sin(theta);
  const ticks = [...new Set([min, 0, max])];
  const tick = (value: number) => unit === "deg" ? `${value}°` :
    value === 0 ? "0" : `${value < 0 ? "−" : ""}${Math.abs(value / 180)}π`;
  return <svg viewBox="0 0 360 302" role="img" aria-label={`Unit circle and ${wave === "sin" ? "sine" : "cosine"} wave with the current rotation marked`}>
    <circle cx="180" cy="88" r="70" fill="none" stroke="currentColor" strokeOpacity=".45" />
    <path d="M98 88H262 M180 8V168 M24 236H338" stroke="currentColor" strokeOpacity=".6" />
    <path d={`M180 88 H${px} V${py}`} fill="none" stroke="currentColor" strokeDasharray="3 3" />
    <path d={wave === "cos" ? `M180 88 H${px}` : `M${px} 88 V${py}`}
      stroke="var(--c-primary)" strokeWidth="3.5" />
    <line x1="180" y1="88" x2={px} y2={py} stroke="currentColor" strokeWidth="1.5" />
    <circle cx={px} cy={py} r="4.4" fill="var(--c-primary)" />
    <text x={px + (px < 180 ? -12 : 7)} y={py > 96 ? py + 13 : py - 5} fontSize="13">P</text>
    <text x="268" y="92" fontSize="12">x</text>
    <text x="188" y="13" fontSize="12">y</text>
    <text x="168" y="102" fontSize="12">O</text>
    <polyline points={curve} fill="none" stroke="var(--c-primary)" strokeWidth="2.5" />
    <line x1={scaleX(degrees)} x2={scaleX(degrees)} y1="236" y2={waveY(Math[wave](theta))}
      stroke="currentColor" strokeDasharray="3 3" />
    <circle cx={scaleX(degrees)} cy={waveY(Math[wave](theta))} r="4.4" fill="var(--c-primary)" />
    <text x="9" y="196" fontSize="12">1</text>
    <text x="4" y="283" fontSize="12">−1</text>
    {ticks.map((value, index) => <text key={value} x={scaleX(value)} y="296" fontSize="12"
      textAnchor={index === 0 ? "start" : value === max ? "end" : "middle"}>{tick(value)}</text>)}
  </svg>;
}

export default function UnitCircleExplorer() {
  const id = useId();
  const [values, setValues] = useState(initial);
  const [wave, setWave] = useState<Wave>("sin");
  const [unit, setUnit] = useState<Unit>("rad");
  const change = useCallback((key: string, value: string) => setValues(previous => ({ ...previous, [key]: value })), []);
  const degrees = values.rotation.trim() ? Number(values.rotation) : NaN;
  const valid = degrees >= -720 && degrees <= 720 && degrees % 15 === 0;
  const ratios = valid ? exactRatios(degrees) : undefined;
  const formula = ratios ? katex.renderToString(
    `\\begin{gathered}\\theta=${angleTex(degrees, unit)}\\\\
    P=(\\cos\\theta,\\sin\\theta)=\\left(${ratios.cosine},${ratios.sine}\\right)\\\\
    \\tan\\theta=${ratios.tangent}\\end{gathered}`, { displayMode: true },
  ) : "";

  return <InteractiveExplorer model="unit-circle" title="Unit circle and wave explorer"
    introduction={<p>Rotate the point and follow its signed projection onto the sine or cosine wave.</p>}
    controls={<>
      <ExplorerRange id={id + "-rotation"} parameter="rotation" label="Rotation (degrees)" min={-720} max={720}
        step={15} value={values.rotation} onChange={change} />
      <label htmlFor={id + "-wave"}>Projection</label>
      <Select id={id + "-wave"} value={wave} onChange={e => setWave(e.target.value as Wave)}>
        <option value="sin">Vertical — sine</option><option value="cos">Horizontal — cosine</option>
      </Select>
      <label htmlFor={id + "-unit"}>Angle display</label>
      <Select id={id + "-unit"} value={unit} onChange={e => setUnit(e.target.value as Unit)}>
        <option value="rad">Radians</option><option value="deg">Degrees</option>
      </Select>
    </>}
    onReset={() => { setValues(initial); setWave("sin"); setUnit("rad"); }}
    diagram={valid && <CircleAndWave degrees={degrees} wave={wave} unit={unit} />}
    results={ratios ? <div role="status">
      <p>{ratios.quadrant}</p>
      <div className="math-content" dangerouslySetInnerHTML={{ __html: formula }} />
    </div> : <p role="alert">Enter a rotation from −720° to 720° in steps of 15°.</p>}
    prompt="If the rotation increases by one full turn, what happens to the point and to its position on the wave?"
  />;
}
