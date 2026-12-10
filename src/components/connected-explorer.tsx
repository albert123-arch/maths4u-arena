"use client";

import { useId, useState } from "react";
import { Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";
import { ForceArrows, type Arrow } from "./mechanics-lab-diagrams";
import { MotionControls, type PhaseTrack } from "./mechanics-motion-controls";
import { atwood, constraintChange, liftLoads, lowerPulley, movablePulley, particleAt, tableAndHanger,
  threeBodies, tow, train, twoFaces, type ConnectedLab, type ConstraintEvent } from "@/lib/connected-lab-model";

type Metric = readonly [label: string, value: string | number, unit?: string];
type Control = readonly [key: string, label: string, min: number, max: number, step: number, initial: number];
type Kind = "train" | "hanging" | "table" | "faces" | "lower" | "lift" | "movable" | "three";
type LabOptions = { title: string; controls: readonly Control[]; choices?: readonly (readonly [value: string, label: string])[]; selector?: string };
type Report = { metrics: Metric[]; sketch?: Kind; masses?: number[]; arrows?: Arrow[]; note?: string;
  track?: PhaseTrack; other?: PhaseTrack; event?: number };
type Parameters = Record<string, number>;

const aMass = ["a", "Mass A (kg)", 1, 40, 1, 8] as const;
const bMass = ["b", "Mass B (kg)", 1, 40, 1, 5] as const;
const slope = ["slope", "Slope angle (°)", 0, 70, 1, 0] as const;
const mu = ["mu", "Coefficient of friction", 0, 2, 0.05, 0.2] as const;
const drive = ["drive", "Signed drive or braking force (N)", -100, 300, 5, 60] as const;
const resistanceA = ["rA", "Resistance on A (N)", 0, 90, 1, 8] as const;
const resistanceB = ["rB", "Resistance on B (N)", 0, 90, 1, 3] as const;
const towing = [aMass, bMass, drive, resistanceA, resistanceB, slope] as const;

const labs: Record<ConnectedLab, LabOptions> = {
  "system-boundary": { title: "System boundary explorer", controls: towing, selector: "System under study",
    choices: [["whole", "Both bodies"], ["a", "Particle A"], ["b", "Particle B"]] },
  "car-trailer": { title: "Car and trailer explorer", controls: towing, selector: "Connector",
    choices: [["rod", "Rigid tow-bar"], ["rope", "Light rope"]] },
  "train-couplings": { title: "Train coupling explorer", controls: [...towing,
    ["c", "Mass C (kg)", 1, 40, 1, 4], ["rC", "Resistance on C (N)", 0, 90, 1, 2]], selector: "Coupling under study",
    choices: [["ab", "Between A and B"], ["bc", "Between B and C"]] },
  atwood: { title: "Two hanging particles explorer", controls: [aMass, bMass, ["runway", "Distance to the nearest boundary (m)", 1, 10, 1, 3]] },
  "inclined-pulley": { title: "Fixed pulley explorer", controls: [aMass, bMass, mu, slope,
    ["velocity", "Initial signed path velocity (m/s)", -8, 8, 0.5, 0]], selector: "Pulley arrangement",
    choices: [["one", "Plane and hanger"], ["faces", "Two inclined faces"], ["lower", "Pulley at the foot of the slope"]] },
  "three-particles": { title: "Three particles and two strings explorer", controls: [aMass, bMass,
    ["c", "Mass C (kg)", 1, 40, 1, 6], mu], selector: "Arrangement",
    choices: [["table", "Central block on a table"], ["hanging", "Three hanging particles"]] },
  "constraint-changes": { title: "Changing constraints explorer", controls: [aMass, ["b", "Mass B (kg)", 1, 40, 1, 9], mu,
    ["fall", "Initial height of B (m)", 0.5, 8, 0.5, 2], ["runway", "Distance of A from the pulley (m)", 0.5, 15, 0.5, 7]],
    selector: "First planned event", choices: [["floor", "B reaches the floor"], ["cut", "String is cut"], ["surface", "Surface friction changes"]] },
  "lift-loads": { title: "Lift and stacked loads explorer", controls: [["car", "Lift mass (kg)", 50, 500, 10, 100],
    ["a", "Lower load mass (kg)", 1, 100, 1, 30], ["b", "Upper load mass (kg)", 1, 100, 1, 20],
    ["force", "Cable tension (N)", 0, 7000, 10, 1800], ["limit", "Cable load limit (N)", 100, 7000, 10, 4000]] },
  "movable-pulley": { title: "Movable pulley explorer (optional)", controls: [aMass, bMass] },
};

const format = (value: number) => Number(value.toPrecision(4)).toString();
const signed = (label: string, value: number): Arrow => ({ label, magnitude: Math.abs(value), angle: value < 0 ? 180 : 0 });
const acceleration = (value: number | null): Metric => ["Signed path acceleration", value ?? "Taut constraint lost", value === null ? undefined : "m/s²"];
const forceType = (force: number) => force > 0 ? "Tension" : force < 0 ? "Thrust" : "Zero connector force";

function motion(accelerationA: number, accelerationB: number, clearance: number) {
  const largest = Math.max(Math.abs(accelerationA), Math.abs(accelerationB));
  const duration = largest ? Math.sqrt(2 * clearance / largest) : 3;
  const track = (value: number): PhaseTrack => ({ duration, at: time => ({ ...particleAt(0, 0, value, time),
    phase: largest && time >= duration ? "Travel boundary" : largest ? "Taut motion" : "Equilibrium" }) });
  return { track: track(accelerationA), other: track(accelerationB) };
}

function controlsFor(lab: ConnectedLab, mode: string): readonly Control[] {
  const common = labs[lab].controls;
  const secondFriction = ["mu2", "Second coefficient of friction", 0, 2, 0.05, 0.3] as const;
  if (lab === "inclined-pulley" && mode !== "one") return [aMass, bMass, slope, mu, secondFriction,
    mode === "faces" ? ["otherSlope", "Second slope angle (°)", 0, 70, 1, 35] : ["pull", "Pull away from the pulley (N)", 0, 300, 5, 95]];
  if (lab === "constraint-changes") return [...common, mode === "floor" ? slope : mode === "cut"
    ? ["cut", "Cut time (s)", 0.1, 4, 0.1, 0.6] : secondFriction];
  if (lab === "three-particles" && mode === "hanging") return common.filter(item => item[0] !== "mu");
  return common;
}

function report(lab: ConnectedLab, mode: string, p: Parameters): Report {
  const { a, b, c } = p;
  const masses = [a, b];
  switch (lab) {
    case "system-boundary":
    case "car-trailer": {
      const result = tow(a, b, p.drive, p.rA, p.rB, p.slope, mode === "rope");
      const strength = forceType(result.connector);
      const metrics: Metric[] = [acceleration(result.acceleration), ["Connector state", result.acceleration === null ? "Slack" : strength],
        ["Connector force magnitude", Math.abs(result.connector), "N"]];
      if (result.acceleration === null) metrics.push(["Acceleration of A", result.frontAcceleration, "m/s²"], ["Acceleration of B", result.rearAcceleration, "m/s²"]);
      if (lab === "system-boundary") {
        const arrows = mode === "a" ? [signed("External on A", result.front), signed("B on A", -result.connector)]
          : mode === "b" ? [signed("External on B", result.rear), signed("A on B", result.connector)]
            : [signed("External on A", result.front), signed("External on B", result.rear)];
        return { metrics, arrows, note: mode === "whole" ? "The connector forces cancel within the two-body system. Arrows show signed components along the road."
          : "The connector force crosses this system boundary. Select the other body to compare the third-law partner." };
      }
      return { metrics, sketch: "train", masses, note: "The resistance acts against the assumed forward motion. A rope goes slack when the trial force would require thrust." };
    }
    case "train-couplings": {
      const result = train([a, b, c], [p.rA, p.rB, p.rC], p.drive, p.slope);
      const selected = result.couplings[mode === "ab" ? 0 : 1];
      return { metrics: [acceleration(result.acceleration), ["Selected coupling", forceType(selected)],
        ["Signed force at selected coupling", selected, "N"], ["A–B coupling", result.couplings[0], "N"], ["B–C coupling", result.couplings[1], "N"]],
        sketch: "train", masses: [a, b, c], note: mode === "ab" ? "The trailing subsystem comprises B and C." : "The trailing subsystem comprises C." };
    }
    case "atwood": {
      const result = atwood(a, b);
      return { metrics: [acceleration(result.acceleration), ["Tension", result.tension, "N"]],
        ...motion(result.acceleration, result.acceleration, p.runway), sketch: "hanging", masses,
        note: "Positive is upwards for A and downwards for B. Their displacements along those paths are equal." };
    }
    case "inclined-pulley": {
      if (mode === "one") {
        const result = tableAndHanger(a, b, p.mu, p.slope, p.velocity);
        return { metrics: [["State", result.status], acceleration(result.acceleration), ["Tension", result.tension, "N"],
          ["Friction on A", result.friction, "N"], ["Hanging mass range for equilibrium", `${format(result.lowerMass)}–${format(result.upperMass)}`, "kg"]],
          sketch: "table", masses, note: "A positive velocity means that A moves towards the upper pulley and B moves downwards." };
      }
      const result = mode === "faces" ? twoFaces(a, b, p.slope, p.otherSlope, p.mu, p.mu2) : lowerPulley(a, b, p.slope, p.mu, p.mu2, p.pull);
      const metrics: Metric[] = [["State", result.status], acceleration(result.acceleration)];
      if (result.interval) metrics.push(["Admissible tension", `[${result.interval.map(format).join(", ")}]`, "N"]);
      else metrics.push(["Tension", result.tension, "N"]);
      return { metrics, masses, sketch: mode === "faces" ? "faces" : "lower",
        note: mode === "faces" ? "Positive is uphill for A and downhill for B." : "Positive is downslope for A and away from the pulley for B." };
    }
    case "three-particles": {
      const hanging = mode === "hanging";
      const result = threeBodies(a, b, c, p.mu, hanging);
      return { metrics: [acceleration(result.acceleration), ["Tension in the first string", result.first, "N"], ["Tension in the second string", result.second, "N"],
        ...(!hanging ? [["Signed friction on the table block", result.friction, "N"] as const] : [])], sketch: "three", masses: [a, b, c],
        note: hanging ? "A hangs on one side. B and C hang vertically on the other, joined by a second string."
          : "A and C hang on either side of B. Positive motion is up for A and down for C." };
    }
    case "constraint-changes": {
      const result = constraintChange(a, b, p.mu, p.fall, p.runway, mode as ConstraintEvent, p.cut ?? 0.6, p.mu2 ?? 0, p.slope ?? 0);
      const track = (body: "a" | "b"): PhaseTrack => ({ duration: result.duration, at(time) {
        const snapshot = result.at(time);
        return { ...snapshot[body], phase: snapshot.phase };
      } });
      const boundary = result.eventTime === undefined ? [] : [["Tension immediately at the event", result.at(result.eventTime).tension, "N"] as const];
      return { metrics: [["First event", result.phaseEvent], ...boundary], sketch: "table", masses,
        ...(result.eventTime !== undefined && { track: track("a"), other: track("b"), event: result.eventTime }),
        note: "A is positive towards the pulley and B is positive downwards. At a cut the velocities transfer into independent motion. At floor impact B stops." };
    }
    case "lift-loads": {
      const result = liftLoads(p.car, a, b, p.force);
      return { metrics: [["Upward acceleration", result.acceleration, "m/s²"], ["Floor reaction on stack", result.floor, "N"],
        ["Reaction on upper load", result.interLoad, "N"], ["Cable loading", p.force > p.limit ? "Limit exceeded" : "Within limit"]],
        sketch: "lift", masses, note: "The floor supports both loads. The contact between the loads supports the upper load." };
    }
    case "movable-pulley": {
      const result = movablePulley(a, b);
      return { metrics: [["Downward acceleration of A", result.supportedAcceleration, "m/s²"], ["Downward acceleration of B", result.freeAcceleration, "m/s²"],
        ["Tension per supporting segment", result.tension, "N"]], sketch: "movable", masses,
        ...motion(result.supportedAcceleration, result.freeAcceleration, 3), note: "Two string segments support A. Taking both coordinates downwards, B has twice A’s acceleration in the opposite direction." };
    }
  }
}

function Setup({ kind, masses, mode, slope = 0 }: { kind: Kind; masses: number[]; mode: string; slope?: number }) {
  const pulley = (x: number, y: number, radius = 12) => <circle cx={x} cy={y} r={radius} fill="var(--c-surface)" stroke="currentColor" />;
  const block = (index: number, x: number, y: number) => <g key={index}>
    <rect x={x - 31} y={y - 13} width="62" height="26" rx="4" fill="var(--c-surface)" stroke="currentColor" />
    <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fill="currentColor">{String.fromCharCode(65 + index)} · {masses[index]} kg</text>
  </g>;
  const rise = Math.min(62, 65 * Math.tan(slope * Math.PI / 180));
  const configurations: Record<Kind, { cord: string; support?: string; points: [number, number][]; wheels?: [number, number, number?][] }> = {
    train: { cord: "M55 113H300", support: "M19 127H340", points: [[58, 113], [171, 113], [284, 113]].slice(0, masses.length) as [number, number][] },
    hanging: { cord: "M126 118V67A48 48 0 0 1 222 67V118", points: [[126, 122], [222, 122]], wheels: [[174, 67, 48]] },
    table: { cord: `M105 ${121 - rise / 3}L260 ${121 - rise}Q273 ${121 - rise} 273 ${134 - rise}V140`,
      support: `M25 134L261 ${134 - rise}V153H25`, points: [[105, 121 - rise / 3], [273, 145]], wheels: [[261, 133 - rise]] },
    faces: { cord: "M97 98L172 44Q181 34 193 44L266 98", support: "M20 152L181 47L340 152", points: [[97, 100], [266, 100]], wheels: [[181, 44]] },
    lower: { cord: "M104 59L171 119Q182 130 197 130H270", support: "M24 22L181 145H336", points: [[104, 59], [270, 130]], wheels: [[183, 127]] },
    lift: { cord: "M177 21V52", support: "M115 52H239V154H115Z", points: [[177, 139], [177, 113]] },
    movable: { cord: "M107 27V91Q107 117 133 117Q159 117 159 91V49Q159 28 183 28Q207 28 207 49V133M133 117V142", points: [[133, 143], [207, 138]], wheels: [[133, 92], [183, 45]] },
    three: mode === "hanging" ? { cord: "M106 109V41A65 30 0 0 1 236 41V152", points: [[106, 112], [236, 99], [236, 144]], wheels: [[171, 40]] }
      : { cord: "M55 132V65H299V133", support: "M64 90H291V157H64Z", points: [[55, 136], [177, 70], [299, 136]], wheels: [[66, 71], [290, 71]] },
  };
  const { cord, support, wheels, points } = configurations[kind];
  return <svg viewBox="0 0 360 175" role="img" aria-label={kind + " system schematic"}>
    {support && <path d={support} stroke="currentColor" strokeOpacity=".45" fill="none" />}
    <path d={cord} stroke="currentColor" strokeWidth="2" fill="none" />
    {wheels?.map(([x, y, radius]) => <g key={x}>{pulley(x, y, radius)}</g>)}
    {points.map(([x, y], index) => block(index, x, y))}
  </svg>;
}

export default function ConnectedExplorer({ lab }: { lab: ConnectedLab }) {
  const id = useId();
  const setup = labs[lab];
  const initialMode = setup.choices?.[0][0] ?? "";
  const [mode, setMode] = useState(initialMode);
  const [values, setValues] = useState<Record<string, string>>({});
  const [reset, setReset] = useState(0);
  const controls = controlsFor(lab, mode);
  const value = (key: string, initial: number) => values[key] ?? String(initial);
  const valid = controls.every(([key, , min, max, step, initial]) => {
    const number = Number(value(key, initial)), index = (number - min) / step;
    return value(key, initial) !== "" && number >= min && number <= max && Math.abs(index - Math.round(index)) < 1e-7;
  });
  const p = Object.fromEntries(controls.map(([key, , , , , initial]) => [key, Number(value(key, initial))]));
  const result = valid ? report(lab, mode, p) : undefined;
  return <InteractiveExplorer model={"connected-" + lab} title={setup.title}
    onReset={() => { setMode(initialMode); setValues({}); setReset(value => value + 1); }} controls={<>
      {setup.choices && <p><label htmlFor={id + "mode"}>{setup.selector}</label>{" "}
        <Select id={id + "mode"} value={mode} onChange={event => { setMode(event.target.value); setValues({}); }}>
          {setup.choices.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select></p>}
      {controls.map(([key, label, min, max, step, initial]) => <ExplorerRange key={key} id={id + key} parameter={key}
        label={label} value={value(key, initial)} min={min} max={max} step={step}
        onChange={(parameter, text) => setValues(previous => ({ ...previous, [parameter]: text }))} />)}
    </>} diagram={result?.sketch ? <Setup kind={result.sketch} masses={result.masses!} mode={mode} slope={p.slope} />
      : result?.arrows && <ForceArrows arrows={result.arrows} />}
    results={result ? <>
      <div role="status">{result.metrics.map(([label, value, unit]) => <p key={label}>{label} <strong>
        {typeof value === "number" ? format(value) : value}{unit && ` ${unit}`}</strong></p>)}
      {result.note && <p>{result.note}</p>}</div>
      {result.track && <MotionControls key={JSON.stringify([reset, p, mode])} result={{ ...result, track: result.track }} />}
    </> : <p role="alert">Enter values within the marked ranges and steps.</p>} />;
}
