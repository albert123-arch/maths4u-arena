"use client";

import { useId, useState } from "react";
import { compareEnergyPaths, energyOnTrack, smoothDescent, workProjection, type WorkEnergyLab } from "@/lib/m1-work-energy-model";
import { DiagramZoom } from "./diagram-zoom";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";
import { EventTimeline } from "./mechanics-motion-controls";

type Parameter = [key: string, label: string, min: number, max: number, step: number, initial: number];
const mass: Parameter = ["mass", "Mass (kg)", 1, 15, 1, 5];
const incoming: Parameter = ["speed", "Initial speed (m/s)", 0, 12, .5, 5];
const resistance: Parameter = ["resistance", "Resistance (N)", 0, 80, 5, 10];
const setup: Record<WorkEnergyLab, { title: string; parameters: Parameter[] }> = {
  projection: { title: "Projection and signed work", parameters: [["force", "Force magnitude (N)", 0, 150, 5, 50],
    ["distance", "Displacement magnitude (m)", 0, 10, .5, 4], ["direction", "Force direction (degrees)", 0, 360, 5, 30],
    ["travel", "Displacement direction (degrees)", 0, 360, 5, 0]] },
  energy: { title: "Energy on a smooth slope", parameters: [mass, ["height", "Starting height (m)", 1, 8, .5, 5], incoming,
    ["datum", "Datum height above the base (m)", -2, 8, .5, 0]] },
  height: { title: "Compare equal height drops", parameters: [mass, ["height", "Vertical drop (m)", 1, 4, .5, 3], incoming,
    ["first", "Path A length (m)", 4, 15, .5, 5], ["second", "Path B length (m)", 4, 18, .5, 9], resistance] },
  balance: { title: "Work and energy balance", parameters: [mass, incoming, ["length", "Requested distance (m)", 4, 16, .5, 10],
    ["rise", "Signed height change (m)", -4, 4, .5, 2], ["drive", "Driving force (N)", 0, 100, 5, 25], resistance] },
};

const format = (value: number) => Math.abs(value) < 1e-9 ? "0" : Number(value.toPrecision(4)).toString();
const degrees = Math.PI / 180;
type Reading = [name: string, value: number, unit: string];

function Readings({ rows }: { rows: Reading[] }) {
  return <dl>{rows.map(([name, value, unit]) => <div key={name}><dt>{name}</dt><dd>{format(value)}{unit && " " + unit}</dd></div>)}</dl>;
}

function ProjectionSketch({ p, component }: { p: Record<string, number>; component: number }) {
  const id = useId();
  const [x, y] = [184, 113];
  const end = (length: number, angle: number) => [x + length * Math.cos(angle * degrees), y - length * Math.sin(angle * degrees)];
  const [fx, fy] = end(p.force * .58, p.direction);
  const [dx, dy] = end(p.distance * 8.5, p.travel);
  const [px, py] = end(component * .58, p.travel);
  return <DiagramZoom><svg viewBox="0 0 368 228" role="img" aria-label="Force, displacement and projected force component">
    <defs><marker id={id} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0 0L7 3.5L0 7Z" fill="context-stroke" /></marker></defs>
    <path d={`M42 ${y}H326 M${x} 21V205`} fill="none" stroke="currentColor" opacity=".3" />
    <circle cx={x} cy={y} r="3" fill="currentColor" />
    {p.force > 0 && <line x1={x} y1={y} x2={fx} y2={fy} stroke="var(--c-primary)" strokeWidth="3" markerEnd={`url(#${id})`} />}
    {p.distance > 0 && <line x1={x} y1={y} x2={dx} y2={dy} stroke="currentColor" strokeWidth="2" markerEnd={`url(#${id})`} />}
    <path d={`M${fx} ${fy}L${px} ${py}L${x} ${y}`} fill="none" stroke="var(--c-primary)" strokeDasharray="4 4" strokeOpacity=".85" />
    <g fill="currentColor" fontSize="11"><text x="12" y="16">Force (blue)</text><text x="119" y="16">Displacement (solid)</text>
      <text x="252" y="16">Projection (dashed)</text></g>
  </svg></DiagramZoom>;
}

// The markers are on the actual simulated fractions of the path. The two
// panels share a scale so equal vertical drops can be compared visually.
function TrackSketch({ paths }: { paths: { label: string; length: number; rise: number; distance: number }[] }) {
  const panel = paths.length === 1 ? 368 : 184;
  const scale = Math.min((panel - 34) / Math.max(...paths.map(p => p.length)), 66 / Math.max(1, ...paths.map(p => Math.abs(p.rise))));
  return <DiagramZoom><svg viewBox="0 0 368 178" role="img" aria-label={paths.length === 1 ? "Particle on the track" : "Two tracks with the same vertical drop"}>
    {paths.map(({ label, length, rise, distance }, i) => {
      const horizontal = Math.sqrt(Math.max(0, length ** 2 - rise ** 2));
      const x = panel * i + 17, y = 94 + rise * scale / 2;
      const endX = x + horizontal * scale, endY = y - rise * scale;
      const progress = distance / length;
      return <g key={label}>
        <text x={x} y="20" fill="currentColor" fontSize="12">{label}</text>
        <path d={`M${x} ${y}H${endX}V${endY}`} fill="none" stroke="currentColor" opacity=".4" strokeDasharray="4 4" />
        <line x1={x} y1={y} x2={endX} y2={endY} stroke="currentColor" strokeWidth="2.5" />
        <circle cx={x + (endX - x) * progress} cy={y + (endY - y) * progress} r="6" fill="var(--c-primary)" />
        <text x={x} y="154" fill="currentColor" fontSize="12">{format(distance)} of {format(length)} m</text>
      </g>;
    })}
  </svg></DiagramZoom>;
}

function EnergyBars({ kinetic, potential, total }: { kinetic: number; potential: number; total: number }) {
  const bars: [string, number][] = [["Kinetic", kinetic], ["Potential", potential], ["Total", total]];
  const low = Math.min(0, potential, total), high = Math.max(1, kinetic, potential, total);
  const x = (energy: number) => 88 + 240 * (energy - low) / (high - low);
  const zero = x(0);
  return <svg viewBox="0 0 368 145" role="img" aria-label="Kinetic, potential and total energy bars">
    {bars.map(([label, value], i) => <g key={label} fill="currentColor" fontSize="12">
      <text x="8" y={27 + 36 * i}>{label}</text>
      <rect x={Math.min(zero, x(value))} y={12 + 36 * i} width={Math.abs(x(value) - zero)} height="20" fill="var(--c-primary)" opacity={i === 2 ? 1 : .65} />
    </g>)}
    <path d={`M${zero} 7V117`} stroke="currentColor" />
    <text x={zero} y="134" textAnchor="middle" fill="currentColor" fontSize="12">0 J</text>
  </svg>;
}

function WorkEnergyOutput({ lab, p }: { lab: WorkEnergyLab; p: Record<string, number> }) {
  if (lab === "projection") {
    const z = workProjection(p.force, p.distance, p.direction, p.travel);
    return <><ProjectionSketch p={p} component={z.component} />
      <Readings rows={[["Included angle", z.angle, "°"], ["Parallel force component", z.component, "N"], ["Signed work", z.work, "J"]]} /></>;
  }
  if (lab === "energy") {
    const descent = smoothDescent(p.mass, p.height, p.speed, p.datum);
    return <><p>The slope is smooth and fixed. Changing the datum shifts GPE by a constant.</p>
      <EventTimeline end={descent.end} events={[{ time: descent.end, label: "Bottom of slope" }]}>
        {time => {
          const z = descent.at(time);
          return <><TrackSketch paths={[{ label: "Smooth 30° slope", length: 2 * p.height, rise: -p.height, distance: 2 * p.height * z.progress }]} />
            <EnergyBars kinetic={z.kinetic} potential={z.potential} total={descent.total} />
            <Readings rows={[["Height above base", z.height, "m"], ["Speed", z.speed, "m/s"], ["Kinetic energy", z.kinetic, "J"],
              ["Potential energy", z.potential, "J"], ["Total mechanical energy", descent.total, "J"]]} /></>;
        }}
      </EventTimeline></>;
  }
  if (lab === "height") {
    const paths = compareEnergyPaths(p.mass, p.height, p.speed, p.first, p.second, p.resistance);
    const lengths = [p.first, p.second], labels = ["Path A", "Path B"];
    return <><p>Both tracks have a vertical drop of {format(p.height)} m.</p>
      <TrackSketch paths={paths.map((z, i) => ({ label: labels[i], length: lengths[i], distance: z.distance, rise: -p.height }))} />
      {paths.map((z, i) => <div key={labels[i]}><h4>{labels[i]}</h4>
        <p>{z.reached ? "The endpoint is reached." : "The particle stops before the endpoint."}</p>
        <Readings rows={[["Speed at actual endpoint", z.speed, "m/s"], ["Work against resistance", z.resistanceLoss, "J"]]} />
      </div>)}</>;
  }
  const z = energyOnTrack(p.mass, p.speed, p.length, p.rise, p.drive, p.resistance);
  return <><TrackSketch paths={[{ label: "Requested track", length: p.length, rise: p.rise, distance: z.distance }]} />
    <p role="status">{z.reached ? "The endpoint is reached." : !z.canStart ? "The particle cannot start in the assumed direction."
      : "The particle stops before the endpoint."}</p>
    <Readings rows={[["Actual distance", z.distance, "m"], ["Speed at actual endpoint", z.speed, "m/s"],
      ["Initial kinetic energy", z.initial, "J"], ["Work by driving force", z.driveWork, "J"],
      ["Work against resistance", z.resistanceLoss, "J"], ["Change in GPE", z.potentialChange, "J"], ["Final kinetic energy", z.final, "J"]]} />
    <p>Initial kinetic energy plus driving work equals final kinetic energy plus the change in GPE and the work against resistance.</p></>;
}

export default function WorkEnergyExplorer({ lab }: { lab: WorkEnergyLab }) {
  const id = useId(), config = setup[lab];
  const [values, setValues] = useState<Record<string, string>>({}), [reset, setReset] = useState(0);
  const value = (key: string, initial: number) => values[key] ?? String(initial);
  const p = Object.fromEntries(config.parameters.map(([key, , , , , initial]) => [key, Number(value(key, initial))]));
  const valid = config.parameters.every(([key, , min, max, step, initial]) => {
    const index = (p[key] - min) / step;
    return value(key, initial).trim() !== "" && p[key] >= min && p[key] <= max && Math.abs(index - Math.round(index)) < 1e-7;
  });
  return <InteractiveExplorer model={"m1-work-energy-" + lab} title={config.title}
    onReset={() => { setValues({}); setReset(value => value + 1); }}
    controls={config.parameters.map(([key, label, min, max, step, initial]) => <ExplorerRange key={key}
      id={id + key} parameter={key} label={label} min={min} max={max} step={step} value={value(key, initial)}
      onChange={(parameter, text) => setValues(previous => ({ ...previous, [parameter]: text }))} />)}
    results={valid ? <WorkEnergyOutput key={JSON.stringify([lab, reset, values])} lab={lab} p={p} />
      : <p role="alert">Enter values within the indicated ranges and steps.</p>} />;
}
