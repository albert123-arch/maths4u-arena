"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { derivative, factoredVelocity, motionNear, motionRoots, nonPolynomialMotion, pairedMotion,
  piecewiseMotion, polynomialMotion, primitive, trajectory, type GeneralMotionLab } from "@/lib/general-motion-model";
import { Button, Input, Select } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

type Track = ReturnType<typeof trajectory>;
type Parameter = [key: string, label: string, min: number, max: number, step: number, initial: number];
type Event = { time: number; label: string };
type Graph = "position" | "velocity" | "acceleration" | "gap" | "force";
type Setup = { title: string; parameters: Parameter[]; select?: [string, string, string][] };
const roots: Parameter[] = [["first", "First root (s)", 1, 2, .5, 1], ["second", "Second root (s)", 3, 5, .5, 4]];
const scale: Parameter = ["scale", "Velocity scale", 1, 5, 1, 1];
const origin: Parameter = ["origin", "Initial position (m)", -8, 8, 1, 2];
const velocity: Parameter = ["velocity", "Initial velocity (m/s)", -8, 8, 1, 3];
const limits: Parameter[] = [["lower", "Lower limit (s)", 0, 3, .25, 0], ["upper", "Upper limit (s)", 3, 6, .25, 6]];
const setup: Record<GeneralMotionLab, Setup> = {
  linked: { title: "Linked motion graphs", parameters: [scale, ...roots, origin],
    select: [["family", "Velocity family", "quadratic:Two simple roots|radical:Square root|reciprocal:Negative power"]] },
  "initial-conditions": { title: "Initial conditions", parameters: [["slope", "Acceleration slope (m/s³)", -4, 4, 1, 2],
    ["initial", "Initial acceleration (m/s²)", -8, 8, 1, -4], velocity, origin] },
  reversal: { title: "Rest and reversal", parameters: [...roots, scale],
    select: [["multiplicity", "First root multiplicity", "double:Double|simple:Simple"]] },
  "signed-area": { title: "Signed area and distance", parameters: [...roots, scale, ...limits] },
  maximum: { title: "Maximum velocity and speed", parameters: [["quadratic", "Quadratic coefficient", -3, 3, 1, 1],
    ["vertex", "Vertex time (s)", 1, 5, .5, 3], ["value", "Vertex velocity (m/s)", -12, 12, 1, -10],
    ["lower", "Left endpoint (s)", 0, 2, .5, 1], ["upper", "Right endpoint (s)", 4, 8, .5, 7]] },
  piecewise: { title: "Piecewise motion", parameters: [["scale", "Quadratic scale", 1, 4, 1, 3],
    ["hold", "Constant-velocity phase (s)", 1, 4, 1, 2], ["duration", "Final phase (s)", 1, 5, 1, 3],
    ["final", "Final velocity (m/s)", -10, 10, 1, -3]],
    select: [["join", "Second join", "continuous:Continuous velocity|impact:Instantaneous impact"]] },
  "event-finder": { title: "Event finder", parameters: [...roots, origin],
    select: [["event", "Find event", "return:Return to the initial point|rest:Instantaneous rest|origin:Pass through O|accel:Zero acceleration|reverse:Reversal"]] },
  "two-particle": { title: "Two-particle motion", parameters: [["curvature", "Gap curvature", .5, 3, .5, 1],
    ["vertex", "Gap vertex time (s)", 1, 5, .5, 3], ["gap", "Gap at vertex (m)", -8, 8, 1, 2]] },
  "variable-force": { title: "Variable resultant force", parameters: [["mass", "Mass (kg)", 1, 12, 1, 4],
    ["slope", "Force slope (N/s)", -10, 10, 1, 4], ["initial", "Initial force (N)", -20, 20, 1, -8], velocity, origin] },
};

type Model = { track: Track; equation: string; events: Event[]; graph: Graph; extra?: (t: number) => number;
  range?: [number, number]; pair?: ReturnType<typeof pairedMotion>; force?: (t: number) => number;
  continuity?: number; details?: string };
const format = (v: number) => Math.abs(v) < 1e-10 ? "0" : Number(v.toPrecision(4)).toString();
const timed = (times: number[], label: string) => times.map(time => ({ time, label }));
const positionGraphs = { position: "Position (m)", velocity: "Velocity (m/s)", acceleration: "Acceleration (m/s²)",
  gap: "Signed gap (m)", force: "Resultant force (N)" } satisfies Record<Graph, string>;

function build(lab: GeneralMotionLab, p: Record<string, number>, options: Record<string, string>): Model {
  const factored = (double = false) => `${p.scale ?? 1}(t − ${p.first})${double ? "²" : ""}(t − ${p.second})`;
  if (lab === "piecewise") {
    const { motion, constant } = piecewiseMotion(p.scale, p.hold, p.duration, p.final, options.join === "impact");
    return { track: motion, equation: `v₁(t) = ${p.scale}(t − 1)(t − 3); v₂(t) = k; final phase is linear.`,
      events: motion.joins.map((join, i) => ({ time: join.time, label: `Join ${i + 1}` })),
      graph: "velocity", continuity: constant };
  }
  if (lab === "two-particle") {
    const pair = pairedMotion(p.curvature, p.vertex, p.gap);
    return { track: pair.a, pair, extra: pair.signed, graph: "position",
      equation: `sA(t) = 3t + 0.15t³; sB(t) − sA(t) = ${p.curvature}(t − ${p.vertex})² + (${p.gap})`,
      events: [...timed(pair.meetings, "Meeting"), ...timed([pair.closest], "Closest approach")] };
  }
  if (lab === "maximum") {
    const track = trajectory([polynomialMotion(
      [p.quadratic * p.vertex ** 2 + p.value, -2 * p.quadratic * p.vertex, p.quadratic], p.lower, p.upper)]);
    return { track, equation: `v(t) = ${p.quadratic}(t − ${p.vertex})² + (${p.value})`, graph: "velocity",
      events: [...timed([track.max.time], "Maximum velocity"), ...timed([track.speed.time], "Maximum speed")],
      details: `Candidate times: ${track.candidates.map(item => format(item.time)).join(", ")} s.
        Maximum velocity: ${format(track.max.velocity)} m/s. Maximum speed: ${format(Math.abs(track.speed.velocity))} m/s.` };
  }
  if (lab === "initial-conditions" || lab === "variable-force") {
    const mass = p.mass ?? 1, force = (t: number) => p.slope * t + p.initial;
    const track = trajectory([polynomialMotion(primitive([p.initial / mass, p.slope / mass], p.velocity), 0, 6)], p.origin);
    return { track, equation: p.mass ? `F(t) = ${p.slope}t + (${p.initial}) N; a(t) = F(t)/${mass}`
      : `a(t) = ${p.slope}t + (${p.initial}); v(0) = ${p.velocity}; s(0) = ${p.origin}`,
    ...(p.mass && { force }), graph: p.mass ? "force" : "acceleration", events: timed(track.rest, "Rest") };
  }
  if (lab === "linked" && options.family !== "quadratic") {
    const radical = options.family === "radical", a = p.scale * (radical ? 2 : 9), b = radical ? p.second : p.first;
    const track = trajectory([nonPolynomialMotion(radical ? "radical" : "reciprocal", a, b, radical ? 9 : 6)], p.origin);
    return { track, equation: `v(t) = ${radical ? a + "√(t + 1)" : a + "/(t + 1)²"} − ${b}; s(0) = ${p.origin}`,
      graph: "velocity", events: timed(track.rest, "Rest") };
  }
  const double = options.multiplicity === "double";
  const coefficients = factoredVelocity(p.scale ?? 1, p.first, p.second, double);
  const track = trajectory([polynomialMotion(coefficients, 0, 6)], p.origin ?? 0);
  const equation = `v(t) = ${factored(double)}; s(0) = ${p.origin ?? 0}`;
  if (lab === "event-finder") {
    const conditions: Record<string, number[]> = { return: motionRoots(primitive(coefficients), 0, 6).filter(t => t > 0),
      origin: motionRoots(primitive(coefficients, p.origin), 0, 6), accel: motionRoots(derivative(coefficients), 0, 6),
      rest: track.rest, reverse: track.reversals };
    const events = timed(conditions[options.event], "Event");
    return { track, equation, graph: "position", events, details: events.length ? undefined : "No event within this interval." };
  }
  return { track, equation, graph: "velocity",
    events: timed(track.rest, "Rest").map(event => track.reversals.some(t => motionNear(t, event.time))
      ? { ...event, label: "Rest and reversal" } : event), ...(lab === "signed-area" && { range: [p.lower, p.upper] }) };
}

function MotionPlot({ model, graph, time }: { model: Model; graph: Graph; time: number }) {
  const { track, pair, range, events } = model;
  const special = graph === "gap" ? model.extra : graph === "force" ? model.force : undefined;
  const traces = [track, ...(pair && graph === "position" ? [pair.b] : [])].flatMap((body, index) =>
    body.segments.map((segment, phase) => {
      const value = special ?? (graph === "velocity" ? segment.velocity : graph === "acceleration" ? segment.acceleration
        : (t: number) => body.state(t).position);
      const sample = (a: number, b: number) => Array.from({ length: 41 }, (_, i) => {
        const t = a + (b - a) * i / 40;
        return [t, value(t)] as const;
      });
      return { index, phase, value, sample, points: sample(segment.start, segment.end) };
    }));
  const values = traces.flatMap(trace => trace.points.map(([, y]) => y));
  const min = Math.min(0, ...values), max = Math.max(1, ...values);
  const x = (t: number) => 50 + (t - track.start) / (track.end - track.start) * 320;
  const y = (v: number) => 164 - (v - min) / (max - min) * 123;
  const points = (items: readonly (readonly [number, number])[]) => items.map(([time, value]) => `${x(time)},${y(value)}`).join(" ");
  const state = track.state(time), atJoin = track.joins.find(join => motionNear(join.time, time));
  const current = special?.(time) ?? (graph === "acceleration" ? state.acceleration : graph === "position" ? state.position : state.velocity);
  const areaCuts = range && graph === "velocity" ? [range[0], ...track.rest.filter(t => t > range[0] && t < range[1]), range[1]] : [];
  return <svg viewBox="0 0 392 201" role="img" aria-label={positionGraphs[graph] + " against time"}>
    <text x="50" y="21" fill="currentColor" fontSize="13">{positionGraphs[graph]}</text>
    <path d={`M50 34V165 M50 ${y(0)}H370`} fill="none" stroke="currentColor" strokeOpacity=".55" />
    {[...new Set(events.map(item => item.time))].map(t => <path key={t} d={`M${x(t)} 34V165`}
      stroke="currentColor" strokeOpacity=".5" strokeDasharray="3 4" />)}
    {areaCuts.slice(1).map((upper, i) => {
      const lower = areaCuts[i], trace = traces[0], sign = trace.value((lower + upper) / 2);
      return <polygon key={upper} points={points([[lower, 0], ...trace.sample(lower, upper), [upper, 0]])}
        fill={sign < 0 ? "currentColor" : "var(--c-primary)"} fillOpacity=".23" />;
    })}
    {traces.map(trace => <polyline key={`${trace.index}-${trace.phase}`} data-motion-phase={trace.phase}
      points={points(trace.points)} stroke={trace.index ? "currentColor" : "var(--c-primary)"} strokeWidth="2.5"
      strokeDasharray={trace.index ? "6 3" : undefined} fill="none" />)}
    {graph !== "position" && track.joins.filter(join => graph === "velocity" ? join.jump : graph === "acceleration" && join.undefinedAcceleration)
      .flatMap(join => (["left", "right"] as const).map(side => {
        const state = track.state(join.time, side);
        return <circle key={join.time + side} cx={x(join.time)} cy={y(graph === "velocity" ? state.velocity : state.oneSidedAcceleration)}
          r="4" fill="var(--c-surface, white)" stroke="currentColor" />;
      }))}
    <path d={`M${x(time)} 32V165`} stroke="currentColor" strokeOpacity=".75" />
    {current !== null && !(graph === "velocity" && atJoin?.jump) && <circle cx={x(time)} cy={y(current)} r="4" fill="currentColor" />}
    {pair && graph === "position" && <circle cx={x(time)} cy={y(pair.b.state(time).position)} r="4" fill="currentColor" />}
    <g fill="currentColor" fontSize="12"><text x="46" y={y(0) + 4} textAnchor="end">0</text>
      <text x="50" y="187">{track.start} s</text><text x="370" y="187" textAnchor="end">{track.end} s</text></g>
  </svg>;
}

function Simulation({ model }: { model: Model }) {
  const id = useId(), { track, events, range, pair } = model;
  const [time, setTime] = useState(track.start);
  const [playing, setPlaying] = useState(false);
  const [graph, setGraph] = useState<Graph>(model.graph);
  const [prediction, setPrediction] = useState("");
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    if (!playing || time >= track.end) return;
    const timer = window.setTimeout(() => setTime(t => Math.min(t + (track.end - track.start) / 100, track.end)), 45);
    return () => window.clearTimeout(timer);
  }, [playing, time, track]);
  function seek(t: number) { setTime(t); setPlaying(false); }
  const state = track.state(time), join = track.joins.find(join => motionNear(join.time, time));
  const areas = range && track.areas(...range);
  const graphs: Graph[] = pair ? ["position", "gap"] : ["position", "velocity", "acceleration", ...(model.force ? ["force" as const] : [])];
  return <>
    <p>{model.equation}</p>
    <label htmlFor={id + "clock"}>Time (s)</label>{" "}
    <input id={id + "clock"} type="range" min={track.start} max={track.end} step=".01" value={time}
      aria-valuetext={format(time) + " seconds"} onChange={event => seek(Number(event.target.value))} />
    <p><Button type="button" onClick={() => { if (time >= track.end) setTime(track.start); setPlaying(true); }}>Play</Button>{" "}
      <Button type="button" onClick={() => setPlaying(false)}>Pause</Button></p>
    <p><label htmlFor={id + "graph"}>Graph</label>{" "}
      <Select id={id + "graph"} value={graph} onChange={event => setGraph(event.target.value as Graph)}>
        {graphs.map(value => <option value={value} key={value}>{positionGraphs[value]}</option>)}
      </Select></p>
    <DiagramZoom><MotionPlot model={model} graph={graph} time={time} /></DiagramZoom>
    {pair && <p>Solid line: particle A. Dashed line: particle B. The particles follow independent paths.</p>}
    <p aria-live={playing && time < track.end ? "off" : "polite"} data-motion-readout>
      {format(time)} s · Position {format(state.position)} m · Velocity {join?.jump
        ? `${format(track.state(time, "left").velocity)} m/s before, ${format(state.velocity)} m/s after` : `${format(state.velocity)} m/s`}
      {" · Acceleration "}{state.acceleration === null ? "undefined at the join" : `${format(state.acceleration)} m/s²`}
      {" · Distance from start "}{format(state.distance)} m{pair && ` · Particle B ${format(pair.b.state(time).position)} m`}.
    </p>
    {track.restIntervals.map(([start, end]) => <p key={start}>At rest from {format(start)} to {format(end)} s.</p>)}
    {areas && <p>Positive area {format(areas.positive)} m · Negative area −{format(areas.negative)} m ·
      Displacement {format(areas.signed)} m · Distance {format(areas.distance)} m.</p>}
    {pair && <p>Closest approach: {format(pair.distance)} m at {format(pair.closest)} s.</p>}
    {model.details && <p>{model.details}</p>}
    {events.length > 0 && <p>{events.map(({ label, time }, index) => <Button type="button" variant="outline"
      key={label + index} onClick={() => seek(time)}>{label} · {format(time)} s</Button>)}</p>}
    {model.continuity !== undefined && <p><label htmlFor={id + "join"}>Predict k for a continuous first join (m/s)</label>{" "}
      <Input id={id + "join"} type="number" value={prediction} onChange={event => setPrediction(event.target.value)} />{" "}
      <Button type="button" onClick={() => setFeedback(prediction.trim() && Number(prediction) === model.continuity
        ? "Correct. Both phases have this velocity at the first join." : "Evaluate the first velocity formula at t = 4.")}>Check join</Button>{" "}
      <span role="status">{feedback}</span></p>}
  </>;
}

export default function GeneralMotionExplorer({ lab }: { lab: GeneralMotionLab }) {
  const id = useId();
  const config = setup[lab];
  const [values, setValues] = useState<Record<string, string>>({});
  const [reset, setReset] = useState(0);
  const controls = config.parameters.filter(([key]) => !(lab === "linked" &&
    (values.family === "radical" && key === "first" || values.family === "reciprocal" && key === "second")));
  const model = useMemo(() => {
    const options = Object.fromEntries((config.select ?? []).map(([key, , list]) => [key, values[key] ?? list.split(":")[0]]));
    const parameters: Record<string, number> = {};
    for (const [key, , min, max, step, initial] of config.parameters) {
      const value = values[key] ?? String(initial), n = Number(value);
      if (!value || n < min || n > max || Math.abs((n - min) / step - Math.round((n - min) / step)) > 1e-7) return undefined;
      parameters[key] = n;
    }
    return build(lab, parameters, options);
  }, [config, lab, values]);
  const change = (key: string, value: string) => setValues(previous => ({ ...previous, [key]: value }));
  return <InteractiveExplorer model={"general-motion-" + lab} title={config.title}
    onReset={() => { setValues({}); setReset(n => n + 1); }} controls={<>
      {config.select?.map(([key, label, list]) => {
        const options = list.split("|").map(entry => entry.split(":"));
        return <p key={key}><label htmlFor={id + key}>{label}</label>{" "}
          <Select id={id + key} value={values[key] ?? options[0][0]} onChange={event => change(key, event.target.value)}>
            {options.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
          </Select></p>;
      })}
      {controls.map(([key, label, min, max, step, initial]) => <ExplorerRange key={key} id={id + key} parameter={key}
        label={label} value={values[key] ?? String(initial)} min={min} max={max} step={step} onChange={change} />)}
    </>} results={model ? <Simulation key={JSON.stringify([lab, reset, values])} model={model} />
      : <p role="alert">Enter values within the marked ranges and steps.</p>} />;
}
