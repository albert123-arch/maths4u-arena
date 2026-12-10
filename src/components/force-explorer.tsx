"use client";

import { useId, useState } from "react";
import { Button, Select } from "./controls";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";
import {
  checkForceDiagram, components, driveAndCoast, forceDirections, forceScenarios, horizontalMotion,
  inclineForces, liftForces, resultantFromBearings, supportTensions, triangleForces, verticalMotion,
  type DiagramChoices, type ForceLab, type ForceName,
} from "@/lib/force-lab-model";

type Metric = [string, number | string, string?];
type Arrow = { label: string; magnitude: number; angle: number };
type Track = { duration: number; at: (time: number) => { position: number; velocity: number; acceleration: number } };
type LabResult = { metrics: Metric[]; arrows?: Arrow[]; slope?: number | null; note?: string;
  track?: Track; time?: number; showPosition?: boolean; eventTime?: number;
  axes?: [string, string]; triangle?: boolean };
type Control = readonly [key: string, label: string, min: number, max: number, step: number, initial: number];
type Lab = { title: string; controls: readonly Control[]; evaluate: (p: Record<string, number>) => LabResult };
const mass = ["mass", "Mass (kg)"] as const;
const phase = ["phase", "Fraction of motion", 0, 1, 0.01, 0.3] as const;
const format = (value: number) => Number(value.toPrecision(4)).toString();
const bearing = (value: number | null) => value === null ? "Undefined" : `${(Math.round(value * 10) % 3600 / 10).toFixed(1)}°`;
const arrow = (label: string, magnitude: number, angle: number): Arrow => ({ label, magnitude, angle });

const labs: Record<Exclude<ForceLab, "fbd">, Lab> = {
  newton: {
    title: "Newton’s second law explorer",
    controls: [[...mass, 2, 50, 1, 10], ["drive", "Driving force (N)", 0, 100, 5, 60],
      ["resistance", "Resistance (N)", 0, 100, 5, 20], ["speed", "Initial speed (m/s)", 1, 20, 1, 5], phase],
    evaluate: ({ mass, drive, resistance, speed, phase }) => {
      const track = horizontalMotion(mass, drive, resistance, speed);
      return { track, time: phase * track.duration, eventTime: track.rest <= 8 ? track.rest : undefined,
        metrics: [["Signed resultant", drive - resistance, "N"]],
        note: track.rest <= 8 ? `The model ends at the first rest, after ${format(track.rest)} s.` : undefined };
    },
  },
  lift: {
    title: "Lift reaction explorer",
    controls: [[...mass, 10, 120, 5, 70], ["acceleration", "Signed lift acceleration (m/s²)", -14, 8, 1, 2]],
    evaluate: ({ mass, acceleration }) => {
      const result = liftForces(mass, acceleration);
      return { slope: result.contact ? 0 : null,
        arrows: [arrow("Weight", result.weight, 270), arrow("Reaction", result.reaction, 90)],
        metrics: [["Weight", result.weight, "N"], ["Reaction", result.reaction, "N"], ["Passenger acceleration", result.actual, "m/s²"]],
        note: !result.contact ? "Contact is lost. The passenger is in free fall." : result.reaction === 0 ? "Zero-reaction boundary." : undefined };
    },
  },
  resolve: {
    title: "Force resolution explorer",
    controls: [["force", "Force magnitude (N)", 0, 100, 1, 50], ["angle", "Force direction from east (°)", 0, 360, 1, 35],
      ["axis", "Positive p-axis from east (°)", 0, 360, 1, 0]],
    evaluate: ({ force, angle, axis }) => {
      const [p, q] = components(force, angle - axis);
      return { axes: ["p", "q"], arrows: [arrow("Force", force, angle - axis)], metrics: [["Component along p", p, "N"], ["Component along q", q, "N"]],
        note: "The diagram uses the rotated p and q directions as its horizontal and vertical axes." };
    },
  },
  incline: {
    title: "Smooth inclined plane explorer",
    controls: [[...mass, 2, 20, 1, 10], ["slope", "Slope inclination (°)", 0, 65, 1, 30],
      ["angle", "Pull angle above the plane (°)", 0, 75, 1, 15], ["force", "Pulling force (N)", 0, 220, 1, 50]],
    evaluate: ({ mass, slope, angle, force }) => {
      const result = inclineForces(mass, slope, angle, force);
      return { slope, arrows: [arrow("Weight", mass * 10, 270), arrow("Pull", force, slope + angle), arrow("Reaction", result.reaction, slope + 90)],
        metrics: [["Reaction", result.reaction, "N"], ["Uphill acceleration along the plane", result.acceleration ?? "Contact lost", result.contact ? "m/s²" : undefined],
          ["Acceleration away from plane", result.normalAcceleration, "m/s²"]],
        note: !result.contact ? "Contact is lost. The plane no longer constrains the motion." : undefined };
    },
  },
  strings: {
    title: "Two-string equilibrium explorer",
    controls: [["weight", "Weight (N)", 10, 150, 1, 56], ["drop", "Vertical drop (cm)", 2, 20, 1, 12],
      ["left", "Left horizontal run (cm)", 1, 20, 1, 5], ["right", "Right horizontal run (cm)", 1, 20, 1, 9],
      ["limit", "Tension limit (N)", 10, 200, 5, 80]],
    evaluate: ({ weight, drop, left, right, limit }) => {
      const result = supportTensions(weight, drop, left, right);
      const direction = (x: number) => Math.atan2(drop, x) * 180 / Math.PI;
      return { arrows: [arrow("Weight", weight, 270), arrow("Left tension", result.left, direction(-left)),
        arrow("Right tension", result.right, direction(right))], metrics: [["Left tension", result.left, "N"], ["Right tension", result.right, "N"]],
        note: Math.max(result.left, result.right) > limit ? "The tension limit is exceeded." : "Both tensions are within the limit." };
    },
  },
  compass: {
    title: "Resultant and compass explorer",
    controls: [["first", "First force (N)", 0, 100, 1, 40], ["b1", "First bearing (°)", 0, 359, 1, 30],
      ["second", "Second force (N)", 0, 100, 1, 30], ["b2", "Second bearing (°)", 0, 359, 1, 120],
      ["third", "Third force (N)", 0, 100, 1, 20], ["b3", "Third bearing (°)", 0, 359, 1, 270]],
    evaluate: ({ first, b1, second, b2, third, b3 }) => {
      const result = resultantFromBearings([[first, b1], [second, b2], [third, b3]]);
      return { axes: ["East", "North"], arrows: result.bearing === null ? [] : [arrow("Resultant", result.magnitude, 90 - result.bearing)],
        metrics: [["East component", result.east, "N"], ["North component", result.north, "N"],
          ["Magnitude", result.magnitude, "N"], ["Bearing", bearing(result.bearing)]],
        note: result.bearing === null ? "Zero resultant. There is no direction." : "The diagram shows the resultant vector." };
    },
  },
  equilibrium: {
    title: "Equilibrium challenge",
    controls: [["force", "Balancing force (N)", 0, 100, 0.1, 25], ["direction", "Balancing bearing (°)", 0, 359.9, 0.1, 225]],
    evaluate: ({ force, direction }) => {
      const result = resultantFromBearings([[40, 0], [30, 90], [force, direction]]);
      return { arrows: [arrow("North force", 40, 90), arrow("East force", 30, 0), arrow("Your force", force, 90 - direction)],
        metrics: [["Remaining east component", result.east, "N"], ["Remaining north component", result.north, "N"]],
        note: result.magnitude < 0.06 ? "The forces balance to the accuracy of the controls." : "Adjust the force to balance 40 N north and 30 N east." };
    },
  },
  drag: {
    title: "Vertical resistance explorer",
    controls: [[...mass, 1, 10, 1, 3], ["speed", "Launch speed (m/s)", 2, 25, 1, 12], ["height", "Launch height (m)", 0, 15, 1, 4],
      ["ratio", "Resistance ÷ weight", 0, 0.9, 0.05, 0.2], phase],
    evaluate: ({ mass, speed, height, ratio, phase }) => {
      const track = verticalMotion(speed, height, ratio);
      const time = phase * track.duration;
      const turning = Math.abs(time - track.turn) < 1e-9;
      return { track, time, showPosition: true, eventTime: track.turn,
        metrics: [["Weight", 10 * mass, "N"], ["Resistance", 10 * mass * ratio, "N"], ["Turnaround time", track.turn, "s"]],
        note: phase === 1 ? "Ground reached." : turning ? "Turning point. The resistance changes direction."
          : time < track.turn ? "Ascending. Resistance acts downwards." : "Descending. Resistance acts upwards." };
    },
  },
  stages: {
    title: "Drive and coast explorer",
    controls: [[...mass, 1, 20, 1, 5], ["resistance", "Resistance (N)", 1, 30, 1, 5],
      ["excess", "Drive above resistance (N)", 1, 80, 1, 20], ["switchTime", "Driving time (s)", 1, 6, 0.5, 3], phase],
    evaluate: ({ mass, resistance, excess, switchTime, phase }) => {
      const track = driveAndCoast(mass, excess, resistance, switchTime);
      const time = phase * track.duration;
      return { track, time, eventTime: switchTime, metrics: [["Switch-off speed", track.at(switchTime).velocity, "m/s"]],
        note: phase === 1 ? "The vehicle has reached rest." : time < switchTime ? "Driving." : "Coasting under resistance." };
    },
  },
  triangle: {
    title: "Force triangle explorer (optional)",
    controls: [["first", "First force (N)", 1, 70, 1, 30], ["second", "Second force (N)", 1, 70, 1, 40],
      ["angle", "Angle between forces (°)", 0, 180, 1, 90], ["third", "Proposed third force (N)", 1, 150, 1, 50]],
    evaluate: ({ first, second, angle, third }) => {
      const result = triangleForces(first, second, angle, third);
      const closureAngle = Math.atan2(-result.y, -first - result.x) * 180 / Math.PI;
      return { triangle: true, arrows: [arrow("First", first, 0), arrow("Second", second, angle), arrow("Equilibrant", result.required, closureAngle)],
        metrics: [["Magnitude needed to balance at this angle", result.required, "N"]],
        note: !result.possible ? "These three magnitudes admit no equilibrium arrangement."
          : Math.abs(result.required - third) < 0.05 ? "The proposed magnitude balances the forces at this angle."
            : "The proposed magnitude can balance the forces at a different angle." };
    },
  },
};

function ForceArrows({ arrows, slope, axes, triangle }: { arrows: Arrow[]; slope?: number | null;
  axes?: [string, string]; triangle?: boolean }) {
  const origin = [180, 113];
  const diagramId = useId();
  const longest = Math.max(...arrows.map(item => item.magnitude), 1);
  const plotted = arrows.filter(item => item.magnitude > 1e-9);
  const [sx, sy] = components(157, slope ?? 0);
  return <svg viewBox="0 0 360 234" role="img" aria-label={triangle ? "Head-to-tail force triangle" : "Force directions"}>
    <defs><marker id={diagramId} markerHeight="6" markerWidth="6" refX="5" refY="3" orient="auto">
      <path d="M0 0 L6 3 L0 6 Z" fill="currentColor" />
    </marker></defs>
    {axes && <g fill="currentColor" fontSize="12">
      <path d="M35 113H325 M180 26V202" stroke="currentColor" opacity=".35" />
      <text x="322" y="106" textAnchor="end">{axes[0]}</text><text x="187" y="29">{axes[1]}</text>
    </g>}
    {typeof slope === "number" && <line x1={origin[0] - sx} y1={origin[1] + sy} x2={origin[0] + sx}
      y2={origin[1] - sy} stroke="currentColor" strokeOpacity=".45" />}
    {plotted.map(({ label, magnitude, angle }, index) => {
      const parallel = plotted.slice(0, index).filter(item => item.angle === angle).length;
      const [dx, dy] = components(triangle ? 100 * magnitude / longest : Math.max(18, Math.max(42, 77 * magnitude / longest) - 14 * parallel), angle);
      const [x0, y0] = triangle ? plotted.slice(0, index).reduce(([x, y], previous) => {
        const [px, py] = components(100 * previous.magnitude / longest, previous.angle);
        return [x + px, y - py];
      }, [110, 182]) : origin;
      const x = x0 + dx, y = y0 - dy;
      const align = Math.abs(dx) < 5 ? parallel ? "end" : "start" : dx < 0 ? "end" : "start";
      return <g key={label}>
        <line x1={x0} y1={y0} x2={x} y2={y} markerEnd={`url(#${diagramId})`} stroke="currentColor" strokeWidth="2" />
        <text x={triangle ? (x + x0) / 2 + 8 : x + (align === "end" ? -7 : 7)}
          y={triangle ? (y + y0) / 2 - 7 : y + (Math.abs(dy) < 5 ? -9 : 0)}
          textAnchor={triangle ? "middle" : align} fontSize="12" fill="currentColor">{label}</text>
      </g>;
    })}
    {!triangle && <circle cx={origin[0]} cy={origin[1]} r="4" fill="currentColor" />}
  </svg>;
}

function MotionTrack({ track, time, showPosition, eventTime }: { track: Track; time: number; showPosition?: boolean; eventTime?: number }) {
  const value = (t: number) => track.at(t)[showPosition ? "position" : "velocity"];
  const samples = Array.from({ length: 41 }, (_, i) => i / 40 * track.duration);
  if (eventTime !== undefined) samples.push(eventTime);
  samples.sort((a, b) => a - b);
  const values = samples.map(value);
  const min = Math.min(0, ...values), max = Math.max(1, ...values);
  const x = (t: number) => 45 + 282 * t / track.duration;
  const y = (v: number) => 163 - 127 * (v - min) / (max - min);
  const label = showPosition ? "Height (m)" : "Velocity (m/s)";
  return <svg viewBox="0 0 360 206" role="img" aria-label={label + " against time"}>
    <path d={`M45 26V164H332`} fill="none" stroke="currentColor" strokeOpacity=".55" />
    {eventTime !== undefined && <path d={`M${x(eventTime)} 31V164`} stroke="currentColor" strokeDasharray="4 4" />}
    <polyline points={samples.map(t => `${x(t)},${y(value(t))}`).join(" ")} stroke="var(--c-primary)" strokeWidth="2.5" fill="none" />
    <circle cx={x(time)} cy={y(value(time))} r="4" fill="currentColor" />
    <g fontSize="12" fill="currentColor"><text x="45" y="20">{label}</text>
      <text x="45" y="183">0</text><text x="332" y="183" textAnchor="end">{format(track.duration)} s</text></g>
  </svg>;
}

const directions = { 0: "Right", 30: "Up the 30° slope", 90: "Vertically up", 120: "Normal to the 30° slope",
  180: "Left", 210: "Down the 30° slope", 270: "Vertically down" };

function DiagramBuilder() {
  const id = useId();
  const [scenario, setScenario] = useState("cart");
  const [chosen, setChosen] = useState<DiagramChoices>({});
  const [checked, setChecked] = useState(false);
  const reset = () => { setChosen({}); setChecked(false); };
  const results = Object.entries(checkForceDiagram(forceScenarios[scenario].forces, chosen))
    .filter(([, names]) => names.length > 0);
  const labels = { missing: "Missing", wrong: "Check the direction of", extra: "Remove" };
  return <InteractiveExplorer model="force-fbd" title="Free-body diagram builder" controls={<>
    <label htmlFor={id}>Scenario</label>
    <Select id={id} value={scenario} onChange={event => { setScenario(event.target.value); reset(); }}>
      {Object.entries(forceScenarios).map(([key, { title }]) => <option key={key} value={key}>{title}</option>)}
    </Select>
    {(Object.keys(forceDirections) as ForceName[]).map(name => <div key={name}>
      <label htmlFor={id + name}>{forceDirections[name]}</label>
      <Select id={id + name} value={chosen[name] ?? ""} onChange={event => {
        const value = event.target.value;
        setChosen(previous => ({ ...previous, [name]: value === "" ? undefined : Number(value) }));
        setChecked(false);
      }}>
        <option value="">Omit</option>
        {Object.entries(directions).map(([angle, label]) => <option key={angle} value={angle}>{label}</option>)}
      </Select>
    </div>)}
    <Button type="button" onClick={() => setChecked(true)}>Check diagram</Button>
  </>} onReset={reset} diagram={<ForceArrows slope={forceScenarios[scenario].slope} arrows={
    (Object.keys(chosen) as ForceName[]).flatMap(name => chosen[name] === undefined ? [] : [arrow(forceDirections[name], 1, chosen[name]!)])
  } />} results={<div role="status">{checked && (results.length ? results.map(([key, names]) =>
      <p key={key}>{labels[key as keyof typeof labels]} {names.map(name => forceDirections[name].toLowerCase()).join(", ")}.</p>)
    : <p>All forces and directions are correct.</p>)}</div>} />;
}

function ForceLabControls({ lab }: { lab: Exclude<ForceLab, "fbd"> }) {
  const id = useId();
  const { title, controls, evaluate } = labs[lab];
  const initial = () => Object.fromEntries(controls.map(([key, , , , , value]) => [key, String(value)]));
  const [values, setValues] = useState(initial);
  const [showEvent, setShowEvent] = useState(false);
  const [liftVelocity, setLiftVelocity] = useState("upwards");
  const change = (parameter: string, value: string) => {
    setShowEvent(false);
    setValues(previous => ({ ...previous, [parameter]: value }));
  };
  const valid = controls.every(([key, , min, max, step]) => {
    const value = Number(values[key]), steps = (value - min) / step;
    return values[key] !== "" && value >= min && value <= max && Math.abs(steps - Math.round(steps)) < 1e-8;
  });
  const parameters = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, Number(value)]));
  const preview = valid ? evaluate(parameters) : undefined;
  const eventPhase = preview?.track && preview.eventTime !== undefined ? preview.eventTime / preview.track.duration : undefined;
  const result = showEvent && eventPhase !== undefined ? evaluate({ ...parameters, phase: eventPhase }) : preview;
  const { track, time, eventTime, showPosition } = result ?? {};
  const current = track && time !== undefined ? track.at(time) : undefined;
  return <InteractiveExplorer model={"force-" + lab} title={title} controls={<>
    {controls.map(([key, label, min, max, step]) => <ExplorerRange key={key} id={id + key} parameter={key}
      label={label} value={key === "phase" && showEvent && eventPhase !== undefined ? format(eventPhase) : values[key]}
      min={min} max={max} step={step} onChange={change} />)}
    {lab === "lift" && <div>
      <label htmlFor={id + "velocity"}>Direction of lift velocity</label>
      <Select id={id + "velocity"} value={liftVelocity} onChange={event => setLiftVelocity(event.target.value)}>
        <option value="upwards">Upwards</option><option value="downwards">Downwards</option><option value="at rest">At rest</option>
      </Select>
    </div>}
    {eventPhase !== undefined && <Button type="button" onClick={() => setShowEvent(true)}>
      {lab === "drag" ? "Show turnaround" : lab === "stages" ? "Show switch-off" : "Show first rest"}
    </Button>}
  </>} onReset={() => { setShowEvent(false); setValues(initial()); setLiftVelocity("upwards"); }} diagram={track && time !== undefined ? <MotionTrack track={track} time={time}
    eventTime={eventTime} showPosition={showPosition} /> : result?.arrows && <ForceArrows arrows={result.arrows} slope={result.slope}
      axes={result.axes} triangle={result.triangle} />}
  results={result ? <div role="status">
    {result.metrics.map(([label, value, unit]) => <p key={label}>{label} <strong>{typeof value === "number" ? format(value) : value}{unit && ` ${unit}`}</strong></p>)}
    {current && <>
      <p>Time <strong>{format(time!)} s</strong></p>
      <p>{showPosition ? "Height" : "Displacement"} <strong>{format(Math.max(0, current.position))} m</strong></p>
      <p>Velocity <strong>{format(current.velocity)} m/s</strong></p>
      <p>Acceleration <strong>{format(current.acceleration)} m/s²</strong></p>
    </>}
    {result.note && <p>{result.note}</p>}
    {lab === "lift" && <p>The lift is {liftVelocity === "at rest" ? "instantaneously at rest" : `moving ${liftVelocity}`}. Its acceleration determines the reaction whenever contact is maintained.</p>}
  </div> : <p role="alert">Enter values within the marked ranges and steps.</p>} />;
}

export default function ForceExplorer({ lab }: { lab: ForceLab }) {
  return lab === "fbd" ? <DiagramBuilder /> : <ForceLabControls key={lab} lab={lab} />;
}
