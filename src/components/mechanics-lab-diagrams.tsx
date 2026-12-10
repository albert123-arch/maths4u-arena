"use client";

import { useId } from "react";
import { components } from "@/lib/force-lab-model";

export type Arrow = { label: string; magnitude: number; angle: number };
export type Track = { duration: number; at: (time: number) => { position: number; velocity: number; acceleration: number } };
const format = (value: number) => Number(value.toPrecision(4)).toString();

export function ForceArrows({ arrows, slope, axes, triangle }: { arrows: Arrow[]; slope?: number | null;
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

export function MotionTrack({ track, time, showPosition, eventTime, stopTime, graph = showPosition ? "position" : "velocity" }: {
  track: Track; time: number; showPosition?: boolean; eventTime?: number; stopTime?: number;
  graph?: "position" | "velocity" | "acceleration";
}) {
  const value = (t: number) => track.at(t)[graph];
  const samples = Array.from({ length: 41 }, (_, i) => i / 40 * track.duration);
  const events = [...new Set([eventTime, stopTime].filter((t): t is number => t !== undefined && t >= 0 && t <= track.duration))];
  for (const event of events) samples.push(Math.max(0, event - 1e-7), event);
  samples.sort((a, b) => a - b);
  const values = samples.map(value);
  const min = Math.min(0, ...values), max = Math.max(1, ...values);
  const x = (t: number) => 45 + 282 * t / track.duration;
  const y = (v: number) => 163 - 127 * (v - min) / (max - min);
  const label = { position: showPosition ? "Height (m)" : "Displacement (m)", velocity: "Velocity (m/s)", acceleration: "Acceleration (m/s²)" }[graph];
  return <svg viewBox="0 0 360 206" role="img" aria-label={label + " against time"}>
    <path d={`M45 26V164 M45 ${y(0)}H332`} fill="none" stroke="currentColor" strokeOpacity=".55" />
    {events.map(event => <path key={event} d={`M${x(event)} 31V164`} stroke="currentColor" strokeDasharray="4 4" />)}
    <polyline points={samples.map(t => `${x(t)},${y(value(t))}`).join(" ")} stroke="var(--c-primary)" strokeWidth="2.5" fill="none" />
    <circle cx={x(time)} cy={y(value(time))} r="4" fill="currentColor" />
    <g fontSize="12" fill="currentColor"><text x="45" y="20">{label}</text>
      <text x="45" y="183">0</text><text x="332" y="183" textAnchor="end">{format(track.duration)} s</text></g>
  </svg>;
}
