"use client";

import { useId } from "react";
import type { GraphPoint, practicalGraphsModel } from "@/lib/igcse-practical-graphs-model";

type PlotModel = Pick<ReturnType<typeof practicalGraphsModel>, "xLabel" | "yLabel" | "maxX" | "maxY" | "series" | "points" | "area" | "guide"> & {
  xTicks?: number[];
  yTicks?: number[];
};

const defaultTicks = (max: number) => [0, 1, 2, 3, 4, 5].map(i => max * i / 5);

export default function PracticalGraphsPlot({model}:{model:PlotModel}) {
  const clip=useId();
  const X=(x:number)=>54+x/model.maxX*290;
  const Y=(y:number)=>188-y/model.maxY*166;
  const coordinates=(points:GraphPoint[])=>points.map(([x,y])=>`${X(x)},${Y(y)}`).join(" ");
  return <svg viewBox="0 0 366 233" role="img" aria-label={`${model.yLabel} versus ${model.xLabel}`} style={{width:"100%",maxWidth:"35rem"}}>
    <defs><clipPath id={clip}><rect x="54" y="22" width="290" height="166" /></clipPath></defs>
    {(model.xTicks ?? defaultTicks(model.maxX)).map(x=><g key={x} fill="currentColor" fontSize="11">
      <path d={`M${X(x)} 22V188`} stroke="currentColor" opacity=".2" />
      <text x={X(x)} y="204" textAnchor="middle">{Number(x.toFixed(1))}</text>
    </g>)}
    {(model.yTicks ?? defaultTicks(model.maxY)).map(y=><g key={y} fill="currentColor" fontSize="11">
      <path d={`M54 ${Y(y)}H344`} stroke="currentColor" opacity=".2" />
      <text x="48" y={Y(y)+4} textAnchor="end">{Number(y.toFixed(1))}</text>
    </g>)}
    <path d="M54 22V188H344" fill="none" stroke="currentColor" />
    <text x="199" y="225" textAnchor="middle" fill="currentColor" fontSize="13">{model.xLabel}</text>
    <text transform="translate(14 105) rotate(-90)" textAnchor="middle" fill="currentColor" fontSize="13">{model.yLabel}</text>
    <g clipPath={`url(#${clip})`}>
      {model.area&&<polygon points={coordinates(model.area)} fill="#4a97bc" opacity=".35" data-practical-area />}
      {model.series.map((series,i)=><polyline key={i} points={coordinates(series)} fill="none" stroke={["#2b779d","#b06b24","#358364"][i]}
        strokeWidth="2.8" strokeDasharray={[undefined,"7 4","2 3"][i]} data-practical-series={i} />)}
      {model.guide&&<polyline points={coordinates(model.guide)} fill="none" stroke="#b06b24" strokeWidth="2" strokeDasharray="4 3" data-practical-guide />}
      {model.points?.map(([x,y])=><circle key={x} cx={X(x)} cy={Y(y)} r="4" fill="#b06b24" data-practical-point />)}
    </g>
  </svg>;
}
