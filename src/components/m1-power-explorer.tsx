"use client";

import { useId, useState } from "react";
import { averagePower, vehiclePower, type PowerLab } from "@/lib/m1-power-model";
import { DiagramZoom } from "./diagram-zoom";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

type Parameter = [key: string, label: string, min: number, max: number, step: number, initial: number];
const phases: Parameter[] = [["first", "First power (kW)", 0, 30, 1, 18], ["firstTime", "First duration (s)", 5, 60, 5, 20],
  ["second", "Second power (kW)", 0, 30, 1, 6], ["secondTime", "Second duration (s)", 5, 60, 5, 40]];
const road: Parameter[] = [["mass", "Mass (kg)", 200, 2000, 50, 800], ["power", "Engine power (kW)", 0, 60, .5, 12],
  ["speed", "Instantaneous speed (m/s)", 0, 45, .5, 20], ["resistance", "Resistance (N)", 0, 1800, 25, 400],
  ["angle", "Signed slope angle (°)", -20, 20, .5, 0]];
const titles = { average: "Compare phases of work", vehicle: "Driving force and steady speed", balance: "Where the power goes" };
const format = (n: number) => Math.abs(n) < 1e-10 ? "0" : Number(n.toPrecision(4)).toString();
type Reading = [label: string, value: number, unit: string];

function Readings({ rows }: { rows: Reading[] }) {
  return <dl>{rows.map(([name, value, unit]) => <div key={name}><dt>{name}</dt><dd>{format(value)} {unit}</dd></div>)}</dl>;
}

function PowerPhases({ p, average, time }: { p: Record<string, number>; average: number; time: number }) {
  const width = (t: number) => t / time * 283;
  const height = (value: number) => value / Math.max(p.first, p.second, 1) * 88;
  const x = 48, base = 123, boundary = x + width(p.firstTime);
  return <DiagramZoom><svg viewBox="0 0 368 183" role="img" aria-label="Engine power against time with two phases and an average line">
    <rect x={x} y={base - height(p.first)} width={width(p.firstTime)} height={height(p.first)} fill="var(--c-primary)" fillOpacity=".34" />
    <rect x={boundary} y={base - height(p.second)} width={width(p.secondTime)} height={height(p.second)} fill="var(--c-primary)" fillOpacity=".66" />
    <path d={`M${x} 29V${base}H331 M${x} ${base - height(p.first)}H${boundary}V${base - height(p.second)}H331`} fill="none" stroke="currentColor" />
    <line x1={x} x2="331" y1={base - height(average)} y2={base - height(average)} stroke="currentColor" strokeDasharray="5 4" />
    <g fill="currentColor" fontSize="12">
      <text x={x} y="17">Power (kW)</text><text x="331" y="17" textAnchor="end">Average (dashed)</text>
      <text x={x} y="145" textAnchor="middle">0</text><text x={boundary} y="145" textAnchor="middle">{p.firstTime}</text>
      <text x="331" y="145" textAnchor="middle">{time}</text><text x="331" y="169" textAnchor="end">Time (s)</text>
    </g>
  </svg></DiagramZoom>;
}

function SignedBars({ label, rows }: { label: string; rows: [string, number][] }) {
  const limit = Math.max(1, ...rows.map(([, n]) => Math.abs(n)));
  const origin = 238;
  return <DiagramZoom><svg viewBox="0 0 368 158" role="img" aria-label={label}>
    <path d={`M${origin} 14V123`} stroke="currentColor" strokeOpacity=".6" />
    {rows.map(([text, n], i) => {
      const y = 17 + 36 * i, width = n / limit * 100;
      return <g key={text}><text x="8" y={y + 14} fill="currentColor" fontSize="12">{text}</text>
        <rect x={Math.min(origin, origin + width)} y={y} width={Math.abs(width)} height="19"
          fill={n < 0 ? "currentColor" : "var(--c-primary)"} opacity={n < 0 ? .64 : .9} /></g>;
    })}
    <text x={origin} y="143" fill="currentColor" fontSize="12" textAnchor="middle">0</text>
  </svg></DiagramZoom>;
}

function PowerOutput({ lab, p }: { lab: PowerLab; p: Record<string, number> }) {
  if (lab === "average") {
    // kW multiplied by seconds gives kJ.
    const z = averagePower(p.first, p.firstTime, p.second, p.secondTime);
    return <><PowerPhases p={p} average={z.average} time={z.time} />
      <Readings rows={[["First phase work", z.firstWork, "kJ"], ["Second phase work", z.secondWork, "kJ"],
        ["Total work", z.work, "kJ"], ["Average power", z.average, "kW"]]} /></>;
  }
  const z = vehiclePower(p.mass, p.power * 1000, p.speed, p.resistance, p.angle), instant = z.instant;
  return <>
    {lab === "vehicle" && <>
      <p>Forward along the road is positive. A positive slope angle means uphill.</p>
      {instant && <SignedBars label="Signed forces along the road"
        rows={[["Driving force", instant.driving], ["Resistance", -p.resistance], ["Weight along road", p.resistance - z.requiredForce]]} />}
      <Readings rows={[["Force needed at steady speed", z.requiredForce, "N"], ...(instant ? [
        ["Driving force", instant.driving, "N"], ["Signed resultant", instant.resultant, "N"],
        ["Signed acceleration", instant.acceleration, "m/s²"],
      ] satisfies Reading[] : [])]} />
      <p role="status">{z.steadySpeed !== null ? `Steady speed: ${format(z.steadySpeed)} m/s.`
        : z.everyPositiveSpeed ? "With zero engine power and balanced forces, any positive speed stays constant in this model."
          : "The selected constant engine power cannot sustain a positive steady speed on this road."}</p>
    </>}
    {!instant && <p>At zero speed, the model cannot infer driving force from engine power.</p>}
    {lab === "balance" && instant && <>
      <SignedBars label="Signed rates of change of mechanical energy"
        rows={[["Gain of GPE", instant.potentialPower], ["Dissipation", instant.dissipatedPower], ["Gain of KE", instant.kineticPower]]} />
      <Readings rows={[["Engine power", p.power, "kW"], ["Rate of gain of GPE", instant.potentialPower / 1000, "kW"],
        ["Rate of dissipation", instant.dissipatedPower / 1000, "kW"], ["Rate of gain of KE", instant.kineticPower / 1000, "kW"]]} />
    </>}
  </>;
}

export default function PowerExplorer({ lab }: { lab: PowerLab }) {
  const id = useId();
  const [values, setValues] = useState<Record<string, string>>({});
  const params = lab === "average" ? phases : road;
  const input = (key: string, initial: number) => values[key] ?? String(initial);
  const p = Object.fromEntries(params.map(([key, , , , , initial]) => [key, Number(input(key, initial))]));
  const valid = params.every(([key, , min, max, step, initial]) => {
    const index = (p[key] - min) / step;
    return input(key, initial).trim() !== "" && p[key] >= min && p[key] <= max && Math.abs(index - Math.round(index)) < 1e-7;
  });
  return <InteractiveExplorer model={"m1-power-" + lab} title={titles[lab]} onReset={() => setValues({})}
    controls={params.map(([key, label, min, max, step, initial]) => <ExplorerRange key={key} id={id + key}
      parameter={key} label={label} min={min} max={max} step={step} value={input(key, initial)}
      onChange={(key, value) => setValues(previous => ({ ...previous, [key]: value }))} />)}
    results={valid ? <PowerOutput lab={lab} p={p} /> : <p role="alert">Enter values within the indicated ranges and steps.</p>} />;
}
