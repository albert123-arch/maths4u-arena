"use client";

import { useId, useState } from "react";
import { displayAngle, radians, tangentPoles, trigArgumentSolutions, type TrigStudioMode } from "@/lib/addmaths-trigonometry-lab";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";
import { FunctionGraph } from "./function-explorer";
import { Select } from "./controls";

const interval: [number, number] = [0, 360];
const xTicks = [0, 90, 180, 270, 360];
const list = (roots: number[]) => roots.length ? roots.map(displayAngle).join(", ") + "°" : "No solutions";
const inRange = (value: string, min: number, max: number) => !!value.trim() && Number(value) >= min && Number(value) <= max;

function WaveWorkspace({ modulus }: { modulus: boolean }) {
  const id = useId();
  const defaults = { a: "3", b: "2", c: "1" };
  const [values, setValues] = useState(defaults), [fn, setFn] = useState<"sin" | "cos" | "tan">("sin");
  const change = (key: string, value: string) => setValues(previous => ({ ...previous, [key]: value }));
  const { a, b, c } = values;
  const amplitude = Number(a), frequency = Number(b), shift = Number(c);
  const valid = inRange(a, 1, 5) && inRange(b, .5, 4) && inRange(c, -3, 3);
  const formula = (x: number) => {
    const argument = radians(frequency * x);
    return fn === "tan" && Math.abs(Math.cos(argument)) < .18 ? NaN : amplitude * Math[fn](argument) + shift;
  };
  const poles = fn === "tan" ? tangentPoles(frequency, ...interval) : [];
  const period = (fn === "tan" ? 180 : 360) / frequency;
  const title = modulus ? "Reflect a wave without moving its poles" : "Transform a sine or cosine wave";
  return <InteractiveExplorer model={modulus ? "addmaths-modulus" : "addmaths-wave"} title={title}
    introduction={<p>{modulus ? "The dashed curve is the original. Predict which parts reflect in the horizontal axis." :
      "Predict how changing a, b or c affects y = a f(bx) + c, then compare it with the untransformed dashed curve."}</p>}
    controls={<>
      <label htmlFor={id + "-function"}>Function f</label>
      <Select id={id + "-function"} value={fn} onChange={event => setFn(event.target.value as typeof fn)}>
        <option value="sin">Sine</option><option value="cos">Cosine</option>{modulus && <option value="tan">Tangent</option>}
      </Select>
      <ExplorerRange id={id + "-a"} parameter="a" label="Vertical scale a" min={1} max={5} step={1} value={a} onChange={change} />
      <ExplorerRange id={id + "-b"} parameter="b" label="Argument multiplier b" min={.5} max={4} step={.5} value={b} onChange={change} />
      <ExplorerRange id={id + "-c"} parameter="c" label="Vertical shift c" min={-3} max={3} step={1} value={c} onChange={change} />
    </>}
    onReset={() => { setValues(defaults); setFn("sin"); }}
    diagram={valid && <FunctionGraph bounds={[0, 360, -8, 8]} curves={modulus ?
      [x => Math.abs(formula(x)), formula] : [formula, x => Math[fn](radians(x))]}
      verticals={poles} xTicks={xTicks} axes={["x°", "y"]} title={title + " graph"} />}
    results={<div role="status">{valid ? <>
      <p>Original period: {displayAngle(period)}°.</p>
      {modulus ? <>
        <p>Period after modulus: {displayAngle(shift === 0 && fn !== "tan" ? period / 2 : period)}°.</p>
        {fn === "tan" && <p>Pole positions on the graph: {poles.length ? list(poles) : "none"}.</p>}
      </> : <p>Amplitude {amplitude}, midline y = {shift}, and full range [{shift - amplitude}, {shift + amplitude}].</p>}
    </> : <p>Use the ranges shown by the controls.</p>}</div>}
    prompt={modulus ? "Does taking modulus always halve the period? Keep the same multiplier and compare shifts 0 and 1." :
      "What changes if the argument multiplier is 0.5? Does a vertical shift change either the amplitude or the period?"}
  />;
}

function IntervalWorkspace({ quadratic }: { quadratic: boolean }) {
  const id = useId(), initial = quadratic ? { left: ".5", right: "1.5" } : { left: "-2", right: ".5" };
  const [values, setValues] = useState(initial), [upperClosed, setUpperClosed] = useState(false);
  const { left, right } = values;
  const change = (key: string, value: string) => setValues(previous => ({ ...previous, [key]: value }));
  const first = Number(left), second = Number(right);
  const valid = (quadratic ? inRange(left, -2, 2) : inRange(left, -3, 3) && first !== 0) && inRange(right, quadratic ? -2 : -1.5, quadratic ? 2 : 1.5);
  const includes: [boolean, boolean] = [true, upperClosed];
  const rootSet = !valid ? [] : quadratic
    ? [...new Set([...trigArgumentSolutions("cos", first, interval, 1, 0, includes),
      ...trigArgumentSolutions("cos", second, interval, 1, 0, includes)])].sort((a, b) => a - b)
    : trigArgumentSolutions("sin", second, interval, first, 30, includes);
  const fn = quadratic ? (x: number) => (Math.cos(radians(x)) - first) * (Math.cos(radians(x)) - second) :
    (x: number) => Math.sin(radians(first * x + 30));
  const level = quadratic ? 0 : second;
  const title = quadratic ? "Keep the valid factors in a trigonometric quadratic" : "Enumerate every root in a transformed interval";
  const validCosineValues = [...new Set([first, second].filter(k => Math.abs(k) <= 1))].sort((a, b) => a - b);
  const angleEnd = first * 360 + 30;
  const transformed = first < 0 ? `${upperClosed ? "[" : "("}${angleEnd}°, 30°]` : `[30°, ${angleEnd}°${upperClosed ? "]" : ")"}`;
  return <InteractiveExplorer model={quadratic ? "addmaths-trig-quadratic" : "addmaths-trig-interval"} title={title}
    introduction={<p>{quadratic ? "Choose a and b in (cos x − a)(cos x − b) = 0. Predict which factor values can give angles." :
      "Use u = bx + 30° and solve sin u = k. Predict what a negative b does to the order and inclusion of the transformed bounds."}</p>}
    controls={<>
      <ExplorerRange id={id + "-first"} parameter="left" label={quadratic ? "First cosine target a" : "Argument multiplier b"}
        min={quadratic ? -2 : -3} max={quadratic ? 2 : 3} step={.5} value={left} onChange={change} />
      <ExplorerRange id={id + "-second"} parameter="right" label={quadratic ? "Second cosine target b" : "Level k"}
        min={quadratic ? -2 : -1.5} max={quadratic ? 2 : 1.5} step={.25} value={right} onChange={change} />
      <label><input type="checkbox" checked={upperClosed} onChange={event => setUpperClosed(event.target.checked)} /> Include the upper endpoint at 360°</label>
    </>}
    onReset={() => { setValues(initial); setUpperClosed(false); }}
    diagram={valid && <FunctionGraph bounds={[0, 360, quadratic ? -9 : -2, quadratic ? 9 : 2]}
      curves={[fn, () => level]} markers={rootSet.map(x => [x, level])} xTicks={xTicks} axes={["x°", "y"]} title={title + " graph"} />}
    results={<div role="status">{valid ? <>
      <p>{quadratic ? `Admissible cosine values: ${validCosineValues.join(", ") || "none"}.` : `Transformed interval for u: ${transformed}.`}</p>
      <p>{rootSet.length} distinct {rootSet.length === 1 ? "solution" : "solutions"}. {list(rootSet)}.</p>
    </> : <p>{quadratic ? "Enter both cosine targets between −2 and 2." : "Use a nonzero multiplier and a level in the stated range."}</p>}</div>}
    prompt={quadratic ? "What happens when both factors give the same cosine value? What changes if you select the upper endpoint?" :
      "Try k outside the sine range, then try a level that touches a peak. How do the root counts differ?"}
  />;
}

export default function AddmathsTrigonometryLab({ mode }: { mode: TrigStudioMode }) {
  return mode === "wave" || mode === "modulus" ? <WaveWorkspace modulus={mode === "modulus"} /> :
    <IntervalWorkspace quadratic={mode === "quadratic"} />;
}
