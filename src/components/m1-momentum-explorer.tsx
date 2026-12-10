"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { collisionSequence, compatibleImpact, directImpact, floorRebound, internalRelease, signedMomentum,
  type Body, type MomentumLab } from "@/lib/m1-momentum-model";
import { Button, Select } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";
import styles from "./m1-momentum-explorer.module.css";

type Parameter = [key: string, label: string, min: number, max: number, step: number, initial: number];
type Choice = [key: string, label: string, options: [value: string, label: string][]];
type Setup = { title: string; parameters: Parameter[]; choice?: Choice };
const m: Parameter = ["m", "Mass A (kg)", 1, 12, 1, 2];
const n: Parameter = ["n", "Mass B (kg)", 1, 12, 1, 4];
const u: Parameter = ["u", "Incoming velocity A (m/s)", -8, 14, .5, 6];
const w: Parameter = ["w", "Incoming velocity B (m/s)", -8, 14, .5, 0];
const two = [m, n, u, w];
const setup: Record<MomentumLab, Setup> = {
  signed: { title: "Signed momentum", parameters: two,
    choice: ["axis", "Positive direction", [["right", "Rightwards"], ["left", "Leftwards"]]] },
  rebound: { title: "Rebound from a fixed floor", parameters: [["m", "Mass (kg)", .1, 5, .1, 1],
    ["height", "Release height (m)", .5, 8, .5, 5], ["fraction", "Outgoing to incoming speed ratio", 0, 1, .05, .6]] },
  collision: { title: "Momentum and kinetic energy", parameters: [...two, ["gap", "Initial gap (m)", 1, 8, .5, 3],
    ["loss", "Fraction of maximum kinetic-energy loss", 0, 1, .05, .75], ["given", "Given outgoing velocity A (m/s)", -12, 12, .5, 1]],
  choice: ["mode", "Additional condition", [["loss", "Fraction of maximum kinetic-energy loss"], ["stick", "Coalescence"],
    ["given", "Given outgoing velocity A"]]] },
  coalesce: { title: "Coalescence and release", parameters: [...two, ["front", "Outgoing velocity of front cart (m/s)", -8, 16, .5, 8]],
    choice: ["mode", "Model", [["stick", "Coalescence"], ["release", "Release of internal energy"]]] },
  compatibility: { title: "Collision compatibility", parameters: [...two, ["a", "Proposed outgoing velocity A (m/s)", -12, 12, .5, 1],
    ["b", "Proposed outgoing velocity B (m/s)", -12, 12, .5, 2.5]] },
  sequence: { title: "Successive collisions", parameters: [...two, ["c", "Mass C (kg)", 1, 12, 1, 8],
    ["vc", "Incoming velocity C (m/s)", -4, 8, .5, 0], ["gap1", "Gap AB (m)", 1, 10, .5, 3],
    ["gap2", "Gap BC (m)", 1, 10, .5, 4], ["loss", "Fraction of maximum AB kinetic-energy loss", 0, 1, .05, .95]],
  choice: ["further", "Further contacts", [["stop", "Stop if outcome is unspecified"], ["stick", "Coalesce at remaining contacts"]]] },
};

const format = (value: number) => Math.abs(value) < 1e-9 ? "0" : Number(value.toPrecision(4)).toString();
function metrics(rows: [string, number, string][]) {
  return <dl>{rows.map(([name, value, unit]) => <div key={name}><dt>{name}</dt><dd>{format(value)} {unit}</dd></div>)}</dl>;
}

function MotionSketch({ rows }: { rows: { label: string; bodies: Body[] }[] }) {
  const marker = useId();
  const values = rows.flatMap(row => row.bodies.map(body => body.x));
  const speeds = rows.flatMap(row => row.bodies.map(body => Math.abs(body.velocity)));
  const min = Math.min(0, ...values), max = Math.max(1, ...values);
  const speed = Math.max(1, ...speeds);
  return <DiagramZoom><svg viewBox={`0 0 376 ${rows.length * 93}`} role="img" aria-label="Particle positions and signed velocities">
    <defs><marker id={marker} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0 0L6 3L0 6Z" fill="currentColor" /></marker></defs>
    {rows.map(({ label, bodies }, i) => {
      const y = 60 + i * 93;
      return <g key={label} fill="currentColor" fontSize="12">
        <text x="12" y={y - 42}>{label}</text><line x1="15" y1={y} x2="361" y2={y} stroke="currentColor" opacity=".35" />
        {bodies.map((b, index) => {
          const x = 66 + (b.x - min) / (max - min) * 245;
          const arrow = 42 * b.velocity / speed;
          // At contact the positions coincide. Stagger labels vertically to keep identities legible.
          const contact = bodies.some(other => other !== b && Math.abs(other.x - b.x) < 1e-8);
          const center = contact ? y + (index % 2 ? 11 : -11) : y;
          return <g key={b.id}>
            <circle cx={x} cy={center} r="10" fill="var(--c-primary)" />
            <text x={x} y={center + 4} textAnchor="middle" fill="var(--c-on-primary, white)">{b.id}</text>
            {Math.abs(arrow) > 1e-7 && <path d={`M${x} ${center - 15}h${arrow}`} stroke="currentColor" markerEnd={`url(#${marker})`} />}
          </g>;
        })}
      </g>;
    })}
  </svg></DiagramZoom>;
}

function Timeline({ end, events, children }: { end: number; events: { time: number; label: string }[]; children: (time: number) => ReactNode }) {
  const id = useId();
  const [time, setTime] = useState(0), [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing || time >= end) return;
    const timer = window.setTimeout(() => setTime(value => Math.min(end, value + end / 100)), 40);
    return () => window.clearTimeout(timer);
  }, [playing, time, end]);
  function seek(target: number) { setPlaying(false); setTime(target); }
  return <>
    <label htmlFor={id}>Time (s)</label>{" "}
    <input id={id} type="range" min={0} max={end} step="any" value={time} aria-valuetext={format(time) + " seconds"}
      onChange={event => seek(Number(event.target.value))} />
    <p className={styles.timelineActions}><Button type="button" onClick={() => { if (time >= end) setTime(0); setPlaying(true); }}>Play</Button>{" "}
      <Button type="button" onClick={() => setPlaying(false)}>Pause</Button>{" "}
      <Button type="button" onClick={() => seek(Math.min(end, time + end / 50))}>Step forward</Button>{" "}
      {events.map(({ time, label }, index) => <Button key={index} type="button" variant="outline" onClick={() => seek(time)}>
        {label} · {format(time)} s
      </Button>)}</p>
    {children(time)}
  </>;
}

const pair = (m: number, n: number, a: number, b: number): Body[] => [
  { id: "A", mass: m, velocity: a, x: 0 }, { id: "B", mass: n, velocity: b, x: 1 },
];

function SequenceGraph({ sequence, time }: { sequence: ReturnType<typeof collisionSequence>; time: number }) {
  const samples = sequence.segments.flatMap(({ start, end, bodies }) => bodies.flatMap(body =>
    [body.x, body.x + body.velocity * (end - start)]));
  const min = Math.min(0, ...samples), max = Math.max(1, ...samples);
  const x = (t: number) => 44 + 303 * t / sequence.end;
  const y = (p: number) => 167 - 124 * (p - min) / (max - min);
  return <DiagramZoom><svg viewBox="0 0 376 207" role="img" aria-label="Particle position against time">
    <path d="M44 35V168H348" fill="none" stroke="currentColor" strokeOpacity=".55" />
    <g fill="currentColor" fontSize="12"><text x="44" y="23">Position (m)</text>
      <text x="348" y="189" textAnchor="end">{format(sequence.end)} s</text><text x="44" y="189">0</text>
      <text x="40" y={y(0) + 4} textAnchor="end">0</text></g>
    {sequence.frames.slice(1).map((frame, i) => <path key={i} d={`M${x(frame.time)} 35V168`}
      stroke="currentColor" strokeOpacity=".35" strokeDasharray="3 4" />)}
    {sequence.segments.flatMap((phase, i) => phase.bodies.map(body => <line key={i + body.id}
      x1={x(phase.start)} y1={y(body.x)} x2={x(phase.end)} y2={y(body.x + body.velocity * (phase.end - phase.start))}
      stroke={body.id.includes("A") ? "var(--c-primary)" : "currentColor"} strokeWidth="2.5"
      strokeDasharray={body.id === "C" ? "2 3" : body.id.startsWith("B") ? "6 3" : undefined}/>))}
    <path d={`M${x(time)} 35V168`} stroke="currentColor" strokeOpacity=".7" />
    {sequence.at(time).map(body => <circle key={body.id} cx={x(time)} cy={y(body.x)} fill="currentColor" r="3" />)}
  </svg></DiagramZoom>;
}

function MomentumOutput({ lab, p, mode }: { lab: MomentumLab; p: Record<string, number>; mode: string }) {
  const { m, n, u, w } = p;
  const [shown, setShown] = useState(false);
  if (lab === "signed") {
    const axis = mode === "left" ? -1 : 1;
    const z = signedMomentum(m, n, axis * u, axis * w);
    return <><MotionSketch rows={[{ label: "Physical directions", bodies: pair(m, n, u, w) }]} />
      <p>Positive direction: {axis === 1 ? "rightwards" : "leftwards"}.</p>
      {metrics([["Momentum A", z.first, "N s"], ["Momentum B", z.second, "N s"],
        ["Total signed momentum", z.total, "N s"], ["Total kinetic energy", z.energy, "J"]])}</>;
  }
  if (lab === "rebound") {
    const z = floorRebound(m, p.height, p.fraction);
    return <><p>Take upwards as positive. The floor acts externally on the ball.</p>
      <Timeline end={z.end} events={[{ time: z.contact, label: "Floor contact" }, { time: z.end, label: "Highest point after contact" }]}>
        {time => {
          const state = z.at(time), y = 132 - 106 * state.height / p.height;
          return <><DiagramZoom><svg viewBox="0 0 376 160" role="img" aria-label="Height of the rebounding ball">
            <path d="M188 18V133 M104 133H272" stroke="currentColor" opacity=".55" />
            <circle cx="188" cy={y - 9} r="9" fill="var(--c-primary)" />
          </svg></DiagramZoom>
          <p data-momentum-readout>{format(time)} s · height {format(state.height)} m · velocity {format(state.velocity)} m/s</p></>;
        }}
      </Timeline>
      {metrics([["Incoming velocity", -z.incidentSpeed, "m/s"], ["Outgoing velocity", z.outgoing, "m/s"],
        ["Change in momentum", z.change, "N s"], ["Kinetic-energy loss", z.loss, "J"], ["Maximum rebound height", z.rise, "m"]])}</>;
  }
  if (lab === "sequence") {
    const z = collisionSequence([m, n, p.c], [u, w, p.vc], [p.gap1, p.gap2], p.loss, mode === "stick");
    return <><p>A–B has a specified kinetic-energy loss. B–C coalesce.</p><p role="status">{z.status}</p>
      <Timeline end={z.end} events={z.frames.map(({ time, label }) => ({ time, label }))}>
        {time => {
          const bodies = z.at(time);
          return <><MotionSketch rows={[{ label: `At ${format(time)} s`, bodies }]} />
            <SequenceGraph sequence={z} time={time} />
            <div className={styles.stateTable}><table><caption>Particle states at {format(time)} s</caption><thead><tr><th scope="col">Body</th><th scope="col">Mass (kg)</th>
              <th scope="col">Position (m)</th><th scope="col">Velocity (m/s)</th></tr></thead><tbody>
              {bodies.map(b => <tr key={b.id}><th scope="row">{b.id}</th><td>{format(b.mass)}</td>
                <td>{format(b.x)}</td><td>{format(b.velocity)}</td></tr>)}
            </tbody></table></div></>;
        }}
      </Timeline></>;
  }
  if (lab === "coalesce" && mode === "release") {
    const z = internalRelease(m, n, u, p.front);
    return <><p>Both carts initially move together at A’s initial velocity. An internal mechanism releases stored energy.</p>
      <p role="status">{z.valid ? "The carts separate." : "The chosen velocities do not describe separation."}</p>
      {z.valid && <>{metrics([["Front cart velocity", z.front, "m/s"], ["Rear cart velocity", z.rear, "m/s"],
        ["Kinetic-energy gain", z.energyGain, "J"]])}</>}</>;
  }
  if (lab === "compatibility") {
    const z = compatibleImpact(m, n, u, w, p.a, p.b);
    return <><MotionSketch rows={[{ label: "Before", bodies: pair(m, n, u, w) },
      { label: "Proposed after", bodies: pair(m, n, p.a, p.b) }]} />
      <p role="status">{z.reason || "The data are physically compatible with a passive impact."}</p>
      {metrics([["Incoming approach speed", z.approach, "m/s"], ["Outgoing separation speed", z.separation, "m/s"],
        ["Final minus initial momentum", z.residual, "N s"], ["Kinetic-energy loss", z.loss, "J"]])}</>;
  }
  const condition = lab === "coalesce" || mode === "stick" ? "stick" : mode === "given" ? "given" : "loss";
  const z = directImpact(m, n, u, w, condition, condition === "given" ? p.given : p.loss);
  const rows = [{ label: "Before", bodies: pair(m, n, u, w) }];
  if (shown && z.valid) rows.push({ label: "After", bodies: condition === "stick"
    ? [{ id: "AB", mass: m + n, velocity: z.first, x: .5 }] : pair(m, n, z.first, z.second) });
  return <><MotionSketch rows={rows} />
    <p>{condition === "stick" ? "Predict the common velocity of the joined particles." : "Predict the directions of motion after contact."}</p>
    <Button type="button" variant="outline" aria-expanded={shown} onClick={() => setShown(value => !value)}>
      {shown ? "Hide outcome" : "Reveal outcome"}
    </Button>
    {shown && <><p role="status">{z.reason}</p>{z.valid && metrics([
      ...(lab === "collision" ? [["Time to contact", p.gap / (u - w), "s"] as [string, number, string]] : []),
      ...(condition === "stick" ? [["Common velocity", z.first, "m/s"] as [string, number, string]]
        : [["Outgoing velocity A", z.first, "m/s"], ["Outgoing velocity B", z.second, "m/s"]] as [string, number, string][]),
      ["Kinetic-energy loss", z.loss, "J"], ["Maximum possible kinetic-energy loss", z.maxLoss, "J"]])}
      {z.valid && lab === "collision" && <Timeline end={p.gap / (u - w) + 2} events={[{ time: p.gap / (u - w), label: "Contact" }]}>
        {time => {
          const contact = p.gap / (u - w), position = u * contact;
          const bodies = time < contact ? pair(m, n, u, w).map((body, i) => ({ ...body, x: (i ? p.gap : 0) + body.velocity * time }))
            : (condition === "stick" ? [{ id: "AB", mass: m + n, velocity: z.first, x: position }] : pair(m, n, z.first, z.second))
              .map(body => ({ ...body, x: position + body.velocity * (time - contact) }));
          return <MotionSketch rows={[{ label: `At ${format(time)} s`, bodies }]} />;
        }}
      </Timeline>}</>}
  </>;
}

export default function MomentumExplorer({ lab }: { lab: MomentumLab }) {
  const id = useId(), config = setup[lab];
  const [values, setValues] = useState<Record<string, string>>({}), [reset, setReset] = useState(0);
  const choice = config.choice, mode = choice ? values[choice[0]] ?? choice[2][0][0] : "";
  const parameters = config.parameters.filter(([key]) => {
    if (lab === "collision" && (key === "loss" || key === "given")) return key === mode;
    if (lab === "coalesce" && key === "front") return mode === "release";
    if (lab === "coalesce" && key === "w" && mode === "release") return false;
    return true;
  });
  const display = (key: string, initial: number) => values[key] ?? String(initial);
  const p = Object.fromEntries(config.parameters.map(([key, , , , , initial]) => [key, Number(display(key, initial))]));
  const valid = parameters.every(([key, , min, max, step, initial]) => {
    const i = (p[key] - min) / step;
    return display(key, initial).trim() !== "" && p[key] >= min && p[key] <= max && Math.abs(i - Math.round(i)) < 1e-7;
  });
  const change = (key: string, text: string) => setValues(values => ({ ...values, [key]: text }));
  return <InteractiveExplorer model={"m1-momentum-" + lab} title={config.title}
    onReset={() => { setValues({}); setReset(value => value + 1); }} controls={<>
      {choice && <p><label htmlFor={id + "mode"}>{choice[1]}</label>{" "}
        <Select id={id + "mode"} value={mode} onChange={event => change(choice[0], event.target.value)}>
          {choice[2].map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select></p>}
      {parameters.map(([key, label, min, max, step, initial]) => <ExplorerRange key={key} id={id + key} parameter={key}
        label={label} value={display(key, initial)} min={min} max={max} step={step} onChange={change} />)}
    </>} results={valid ? <MomentumOutput key={JSON.stringify([lab, reset, values])} lab={lab} mode={mode} p={p} />
      : <p role="alert">Enter values within the indicated ranges and steps.</p>} />;
}
