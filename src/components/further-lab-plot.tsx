"use client";

import { useId } from "react";
import type { LabPlot } from "@/lib/further-lab-model";
import { DiagramZoom } from "./diagram-zoom";

const colours = ["var(--c-focus, #007b80)", "var(--c-link, #784b9d)", "currentColor"];
const indices = [0,1,2,3,4];

export function displayLabValue(value: string | number) {
  return typeof value === "string" ? value : Math.abs(value) < 1e-12 ? "0" : String(Number(value.toPrecision(5)));
}

export function FurtherLabPlot({ plot }: { plot: LabPlot }) {
  const id = useId();
  const points = [...plot.traces.flatMap(trace => trace.points), ...(plot.points ?? []).map(point => point.at)];
  let minX = Math.min(-1,...points.map(p=>p[0])), maxX = Math.max(1,...points.map(p=>p[0]));
  let minY = Math.min(-1,...points.map(p=>p[1])), maxY = Math.max(1,...points.map(p=>p[1]));
  if (plot.equalAxes) {
    const unit = Math.max((maxX-minX)/306,(maxY-minY)/190);
    const centreX = (minX+maxX)/2, centreY = (minY+maxY)/2;
    minX = centreX-153*unit;
    maxX = centreX+153*unit;
    minY = centreY-95*unit;
    maxY = centreY+95*unit;
  }
  const x = (value: number) => 54 + 306*(value-minX)/(maxX-minX);
  const y = (value: number) => 220 - 190*(value-minY)/(maxY-minY);
  return <DiagramZoom><svg viewBox="0 0 385 249" width="385" height="249" role="img" aria-labelledby={id+"-title"}>
    <title id={id+"-title"}>{plot.label}</title>
    {indices.map(i=>{
      const xx = minX+i*(maxX-minX)/4, yy = minY+i*(maxY-minY)/4;
      return <g key={i} fill="currentColor" fontSize="10">
        <path d={"M"+x(xx)+",30 V220 M54,"+y(yy)+" H360"} fill="none" stroke="currentColor" opacity=".18" />
        <text x={x(xx)} y="239" textAnchor="middle">{displayLabValue(xx)}</text>
        <text x="49" y={y(yy)+3} textAnchor="end">{displayLabValue(yy)}</text>
      </g>;
    })}
    <path d={"M54,"+y(0)+" H360 M"+x(0)+",30 V220"} fill="none" stroke="currentColor" opacity=".6" />
    {plot.traces.map((trace,i)=>{
      const coords=trace.points.map(p=>x(p[0])+","+y(p[1])).join(" ");
      const colour=colours[i%colours.length];
      return trace.closed ? <polygon key={i} points={coords} stroke={colour} fill={colour} fillOpacity=".12" strokeWidth="2"
        strokeDasharray={trace.dashed ? "5 4" : undefined} /> : <polyline key={i} points={coords} fill="none" stroke={colour}
        strokeWidth={trace.dashed ? 1.4 : 2.2} strokeDasharray={trace.dashed ? "5 4" : undefined} />;
    })}
    {plot.points?.map(({at,label,open},i)=><g key={i}>
      <circle cx={x(at[0])} cy={y(at[1])} r="4" fill={open ? "var(--c-bg, Canvas)" : "currentColor"} stroke="currentColor" />
      {label && <text x={x(at[0])-7} y={y(at[1])-8} textAnchor="end" fontSize="11" fill="currentColor">{label}</text>}
    </g>)}
  </svg></DiagramZoom>;
}
