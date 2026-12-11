"use client";

import { matrixCells } from "@/lib/matrix-answer";
import type { LabPoint } from "@/lib/further-lab-model";
import { FurtherLabPlot } from "./further-lab-plot";

function readCoordinate(raw: string) {
  const match = raw.trim().replaceAll("−", "-").match(/^(-?(?:\d+(?:\.\d*)?|\.\d+))(?:\s*\/\s*(\d+))?$/);
  if (!match) return NaN;
  return Number(match[1]) / (match[2] === undefined ? 1 : Number(match[2]));
}

export default function FurtherLabAnswerPlot({ text, columns, original, close }: {
  text: string; columns: number; original?: LabPoint[]; close?: true;
}) {
  let cells: string[][] = [];
  try { cells = matrixCells(text,2,columns,true); } catch { /* The first entry may be blank. */ }
  const points = Array.from({length:columns}, (_, index) => {
    const x = readCoordinate(cells[0]?.[index] ?? ""), y = readCoordinate(cells[1]?.[index] ?? "");
    return Number.isFinite(x) && Number.isFinite(y) && Math.abs(x)<=100 && Math.abs(y)<=100 ? { at:[x,y] as LabPoint, label:"P"+(index+1) } : undefined;
  }).filter(point=>point!==undefined);
  return <div aria-label="Your construction" data-further-construction>
    <FurtherLabPlot plot={{label:"Coordinates entered in your answer",equalAxes:true,points,
      traces:[...(original?.length ? [{points:original,closed:true as const,dashed:true as const}] : []),
        ...(close && points.length===columns ? [{points:points.map(point=>point.at),closed:true as const}] : [])]}} />
  </div>;
}
