"use client";

import { useEffect, useId, useState } from "react";
import { Button, Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";
import { ForceArrows, MotionTrack, type Arrow, type Track } from "./mechanics-lab-diagrams";
import { checkForceDiagram, forceDirections, type DiagramChoices, type ForceName } from "@/lib/force-lab-model";
import { changeSurface, contactResultant, equilibriumRange, frictionDriveCoast, frictionIncline,
  roughWire, uphillAndReturn, wireRanges, type ForceRange, type FrictionLab } from "@/lib/friction-lab-model";

type Control = readonly [key: string, label: string, min: number, max: number, step: number, initial: number];
type Metric = [label: string, value: string | number, unit?: string];
type FrictionTrack = Omit<Track, "at"> & { at(time: number): ReturnType<Track["at"]> & { phase: string } };
type Report = { metrics: Metric[]; arrows?: Arrow[]; slope?: number; ranges?: ForceRange[];
  track?: FrictionTrack; event?: number; stop?: number; note?: string };
type Settings = Record<string, number>;

const mass = ["mass", "Mass (kg)", 2, 30, 1, 10] as const;
const coefficient = ["coefficient", "Coefficient of friction", 0, 3, 0.01, 0.4] as const;
const slope = ["slope", "Slope angle (°)", 0, 75, 1, 30] as const;
const pull = ["force", "Applied force (N)", 0, 300, 1, 20] as const;
const angle = ["angle", "Angle to the surface (°)", -80, 80, 1, 30] as const;
const velocity = ["velocity", "Signed velocity (m/s)", -10, 10, 0.5, 0] as const;

const options: Record<FrictionLab, { title: string; controls: readonly Control[] }> = {
  static: { title: "Static and sliding friction explorer", controls: [mass, coefficient, pull, velocity] },
  ramp: { title: "Ramp threshold explorer", controls: [mass, coefficient, slope] },
  contact: { title: "Contact force explorer", controls: [mass, coefficient, pull, angle] },
  pushpull: { title: "Push and pull explorer", controls: [mass, coefficient, slope, pull, angle, velocity] },
  range: { title: "Equilibrium range explorer", controls: [mass, coefficient, slope, pull, angle] },
  wire: { title: "Rough wire explorer", controls: [mass, ["coefficient", "Coefficient of friction", 0, 3, 0.01, 2],
    ["force", "Tension (N)", 0, 300, 1, 30], ["angle", "Tension angle (°)", 0, 90, 1, 37]] },
  return: { title: "Uphill motion and return explorer", controls: [coefficient,
    ["slope", "Slope angle (°)", 1, 75, 1, 30], ["speed", "Launch speed (m/s)", 1, 20, 1, 8]] },
  multi: { title: "Multi-stage friction explorer", controls: [mass, coefficient,
    ["force", "Driving force (N)", 0, 300, 1, 90], ["switchTime", "Time when the drive is removed (s)", 1, 8, 0.5, 3]] },
};
const surfaces = [coefficient, ["nextCoefficient", "Second coefficient of friction", 0, 3, 0.01, 0.25],
  ["speed", "Initial speed (m/s)", 1, 20, 1, 10], ["boundary", "Distance to second surface (m)", 1, 30, 1, 6]] as const;
const format = (value: number) => Number(value.toPrecision(4)).toString();
const rangeText = (range: ForceRange) => `[${format(range.lower)}, ${Number.isFinite(range.upper) ? format(range.upper) + "]" : "∞)"}`;

function evaluate(lab: FrictionLab, p: Settings, twoSurfaces: boolean): Report {
  if (lab === "return") {
    const track = uphillAndReturn(p.coefficient, p.slope, p.speed);
    return { track, event: track.turn, metrics: [["Distance uphill", track.top, "m"]],
      note: track.returns ? "The particle returns once gravity exceeds the static friction limit." : "Static friction holds the particle at rest after the climb." };
  }
  if (lab === "multi") {
    const track = twoSurfaces ? changeSurface(p.coefficient, p.nextCoefficient, p.speed, p.boundary)
      : frictionDriveCoast(p.mass, p.coefficient, p.force, p.switchTime);
    return { track, event: track.switchTime, stop: track.stop,
      metrics: [["Time to rest", Number.isFinite(track.stop) ? format(track.stop) + " s" : "No finite stop"]],
      note: "stopsBefore" in track && track.stopsBefore ? "The particle stops on the first surface." : undefined };
  }

  const incline = p.slope ?? 0, force = p.force ?? 0, direction = p.angle ?? 0;
  const normal = frictionIncline(p.mass, p.coefficient, incline, force, direction, p.velocity ?? 0);
  const wire = lab === "wire" ? roughWire(p.mass, p.coefficient, force, direction) : undefined;
  const model = wire ?? normal;
  const reaction = wire?.signedReaction ?? normal.reaction;
  const pullAngle = incline + direction;
  const frictionAngle = model.friction >= 0 ? incline : incline + 180;
  const arrows = [{ label: "Weight", magnitude: model.weight, angle: 270 },
    { label: "Applied force", magnitude: force, angle: pullAngle },
    { label: "Reaction", magnitude: Math.abs(reaction), angle: reaction >= 0 ? incline + 90 : 270 },
    { label: "Friction", magnitude: Math.abs(model.friction), angle: frictionAngle }];
  const metrics: Metric[] = [["State", model.status], ["Normal reaction", reaction, "N"],
    ["Signed friction", model.friction, "N"], ["Friction limit", model.limit, "N"],
    ["Along-surface acceleration", model.acceleration ?? "Surface constraint lost", model.contact ? "m/s²" : undefined]];
  if (wire) metrics.push(["Wire reaction direction", reaction > 0 ? "Upwards" : reaction < 0 ? "Downwards" : "Zero"]);
  if (lab === "contact" && model.contact) {
    const contact = contactResultant(model.reaction, model.friction);
    metrics.push(["Contact resultant", contact.magnitude, "N"], ["Angle from the normal", contact.angle === null ? "Undefined" : format(contact.angle) + "°"]);
  }
  const range = lab === "range" ? equilibriumRange(p.mass, p.coefficient, incline, direction) : undefined;
  const ranges = wire ? wireRanges(p.mass, p.coefficient, direction) : lab === "range" ? range ? [range] : [] : undefined;
  if (ranges) metrics.push(["Equilibrium set", ranges.length ? ranges.map(rangeText).join(" ∪ ") + " N" : "Empty set"]);
  return { arrows, slope: incline, metrics, ranges, note: !model.contact ? "A negative required reaction means the particle separates from the plane." : undefined };
}

function RangeDiagram({ ranges }: { ranges: ForceRange[] }) {
  const id = useId();
  const endpoint = Math.max(10, ...ranges.map(({ lower, upper }) => Number.isFinite(upper) ? upper : lower));
  const x = (value: number) => 32 + 252 * value / endpoint;
  return <svg viewBox="0 0 360 116" role="img" aria-label="Equilibrium range on a number line">
    <defs><marker id={id} viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
      <path fill="currentColor" d="M0 0L6 3L0 6Z" />
    </marker></defs>
    <line x1="32" y1="46" x2="325" y2="46" stroke="currentColor" opacity=".55" />
    <text x="325" y="79" textAnchor="end" fontSize="12" fill="currentColor">Force (N)</text>
    {ranges.map(({ lower, upper }) => {
      const finite = Number.isFinite(upper);
      const end = finite ? x(upper) : 325;
      return <g key={lower}>
        <line x1={x(lower)} y1="46" x2={end} y2="46" stroke="var(--c-primary)" strokeWidth="3"
          markerEnd={finite ? undefined : `url(#${id})`} />
        <circle cx={x(lower)} cy="46" r="4" fill="var(--c-primary)" />
        {finite && <circle cx={end} cy="46" r="4" fill="var(--c-primary)" />}
        <text x={x(lower)} y="32" textAnchor="middle" fontSize="12" fill="currentColor">{format(lower)}</text>
        {finite && upper !== lower && <text x={end} y="67" textAnchor="middle" fontSize="12" fill="currentColor">{format(upper)}</text>}
      </g>;
    })}
    {!ranges.length && <text x="32" y="31" fontSize="13" fill="currentColor">No force satisfies the constraints</text>}
  </svg>;
}

const challengeForces = ["weight", "reaction", "friction", "drive", "resultant"] as const;
const directions = [[270, "Downwards"], [90, "Upwards"], [180, "Leftwards"], [0, "Rightwards"], [30, "Up and right at 30°"]] as const;
const expected: DiagramChoices = { weight: 270, reaction: 90, friction: 180, drive: 30 };

function FrictionDiagramCheck() {
  const id = useId();
  const [chosen, setChosen] = useState<DiagramChoices>({});
  const [checked, setChecked] = useState(false);
  const review = checkForceDiagram(expected, chosen);
  const names = (forces: ForceName[]) => forces.map(force => forceDirections[force].toLowerCase()).join(", ");
  return <details>
    <summary>Build a free-body diagram</summary>
    <p>A block is at rest on a rough horizontal surface. A force pulls up and right at 30° while contact is maintained. Choose the forces and their directions.</p>
    {challengeForces.map(force => <div key={force}>
      <label htmlFor={id + force}>{force === "drive" ? "Applied pull" : forceDirections[force]}</label>
      <Select id={id + force} value={chosen[force] ?? ""} onChange={event => {
        setChecked(false);
        const value = event.target.value;
        setChosen(previous => ({ ...previous, [force]: value ? Number(value) : undefined }));
      }}>
        <option value="">Omit</option>
        {directions.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
      </Select>
    </div>)}
    <ForceArrows slope={0} arrows={challengeForces.flatMap(force => chosen[force] === undefined ? [] :
      [{ label: forceDirections[force], angle: chosen[force]!, magnitude: 1 }])} />
    <Button type="button" onClick={() => setChecked(true)}>Check diagram</Button>
    <div role="status">{checked && (review.missing.length || review.wrong.length || review.extra.length ? <>
      {!!review.missing.length && <p>Include {names(review.missing)}.</p>}
      {!!review.wrong.length && <p>Check the direction of {names(review.wrong)}.</p>}
      {!!review.extra.length && <p>Remove {names(review.extra)}.</p>}
    </> : <p>All forces and directions are correct.</p>)}</div>
  </details>;
}

function MotionControls({ result }: { result: Report & { track: NonNullable<Report["track"]> } }) {
  const id = useId();
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [graph, setGraph] = useState<"position" | "velocity" | "acceleration">("velocity");
  const { duration } = result.track;
  useEffect(() => {
    if (!playing || time >= duration) return;
    const timer = window.setTimeout(() => setTime(value => Math.min(value + duration / 100, duration)), 45);
    return () => window.clearTimeout(timer);
  }, [playing, time, duration]);
  const sample = result.track.at(time);
  const jump = (time: number) => { setPlaying(false); setTime(time); };
  return <>
    <label htmlFor={id + "time"}>Fraction of motion</label>
    <input id={id + "time"} type="range" min="0" max="1" step="0.01" value={time / duration}
      onChange={event => jump(Number(event.target.value) * duration)} />
    <p><Button type="button" onClick={() => { if (time >= duration) setTime(0); setPlaying(true); }}>Play</Button>{" "}
      <Button type="button" onClick={() => setPlaying(false)}>Pause</Button>{" "}
      {result.event !== undefined && <Button type="button" onClick={() => jump(result.event!)}>Show phase boundary</Button>}{" "}
      {result.stop !== undefined && Number.isFinite(result.stop) && <Button type="button" onClick={() => jump(result.stop!)}>Show first rest</Button>}</p>
    <label htmlFor={id + "graph"}>Graph</label>
    <Select id={id + "graph"} value={graph} onChange={event => setGraph(event.target.value as typeof graph)}>
      <option value="position">Displacement</option><option value="velocity">Velocity</option><option value="acceleration">Acceleration</option>
    </Select>
    <MotionTrack track={result.track} time={time} graph={graph} eventTime={result.event} stopTime={result.stop} />
    <p role="status">{sample.phase} · {format(time)} s · {format(sample.position)} m · {format(sample.velocity)} m/s · {format(sample.acceleration)} m/s²</p>
  </>;
}

export default function FrictionExplorer({ lab }: { lab: FrictionLab }) {
  const id = useId();
  const [mode, setMode] = useState("drive");
  const [values, setValues] = useState<Record<string, string>>({});
  const [reset, setReset] = useState(0);
  const [revealed, setRevealed] = useState(true);
  const settings = options[lab];
  const controls = lab === "multi" && mode === "surface" ? surfaces : settings.controls;
  const input = (key: string, initial: number) => values[key] ?? String(initial);
  const valid = controls.every(([key, , min, max, step, initial]) => {
    const value = Number(input(key, initial));
    const count = (value - min) / step;
    return input(key, initial) !== "" && value >= min && value <= max && Math.abs(count - Math.round(count)) < 1e-7;
  });
  const params = Object.fromEntries(controls.map(([key, , , , , initial]) => [key, Number(input(key, initial))]));
  const result = valid ? evaluate(lab, params, mode === "surface") : undefined;
  return <InteractiveExplorer model={"friction-" + lab} title={settings.title} onReset={() => {
    setValues({}); setMode("drive"); setReset(value => value + 1); setRevealed(true);
  }} controls={<>
    {lab === "multi" && <div><label htmlFor={id + "mode"}>Scenario</label>
      <Select id={id + "mode"} value={mode} onChange={event => { setMode(event.target.value); setValues({}); }}>
        <option value="drive">Drive then coast</option><option value="surface">Two surfaces</option>
      </Select></div>}
    {controls.map(([key, label, min, max, step, initial]) => <ExplorerRange key={key} id={id + key} parameter={key}
      label={label} value={input(key, initial)} min={min} max={max} step={step}
      onChange={(parameter, value) => setValues(previous => ({ ...previous, [parameter]: value }))} />)}
    <Button type="button" onClick={() => setRevealed(value => !value)}>{revealed ? "Hide results" : "Reveal results"}</Button>
  </>} diagram={revealed && result?.arrows && <ForceArrows arrows={result.arrows} slope={result.slope} />}
  results={!valid ? <p role="alert">Enter values within the marked ranges and steps.</p> : !revealed ? <p>Predict what happens, then reveal the results.</p> : result && <>
    <div role="status">{result.metrics.map(([label, value, unit]) => <p key={label}>{label} <strong>{typeof value === "number" ? format(value) : value}{unit && ` ${unit}`}</strong></p>)}
      {result.note && <p>{result.note}</p>}</div>
    {result.ranges && <RangeDiagram ranges={result.ranges} />}
    {result.track && <MotionControls key={JSON.stringify([reset, mode, params])} result={{ ...result, track: result.track }} />}
    {lab === "contact" && <FrictionDiagramCheck />}
  </>} />;
}
