"use client";

import { useId, useState } from "react";
import { centreLabs, statisticReadings, type CentreLab, type StatisticLab } from "@/lib/s1-centre-model";
import { variationLabs, type VariationLab } from "@/lib/s1-variation-model";
import { probabilityLabs, type ProbabilityLab } from "@/lib/s1-probability-model";
import { countingLabs, type CountingLab } from "@/lib/s1-counting-model";
import { distributionLabs, type DistributionLab } from "@/lib/s1-discrete-model";
import { binomialGeometricLabs, type BinomialGeometricLab } from "@/lib/s1-binomial-geometric-model";
import { dataView } from "./s1-data-view";
import { DiagramZoom } from "./diagram-zoom";
import { ExplorerRange, InteractiveExplorer } from "./interactive-explorer";

const format = (n: number) => Number.isSafeInteger(n) ? String(n) : Number(n.toPrecision(4)).toString();

type StatisticsMode = { chapter: "centre"; lab: CentreLab } | { chapter: "variation"; lab: VariationLab } |
  { chapter: "probability"; lab: ProbabilityLab } | { chapter: "counting"; lab: CountingLab } |
  { chapter: "distributions"; lab: DistributionLab } | { chapter: "binomialGeometric"; lab: BinomialGeometricLab };

export default function CentreExplorer(props: StatisticsMode) {
  const lab = props.chapter === "centre" ? centreLabs[props.lab] : props.chapter === "variation"
    ? variationLabs[props.lab] : props.chapter === "probability" ? probabilityLabs[props.lab]
      : props.chapter === "counting" ? countingLabs[props.lab] : props.chapter === "distributions"
        ? distributionLabs[props.lab] : binomialGeometricLabs[props.lab];
  const prefixes = { centre: "s1ct", variation: "s1var", probability: "s1prob", counting: "s1count", distributions: "s1dist",
    binomialGeometric: "s1bg" };
  const model = `${prefixes[props.chapter]}-${props.lab}`;
  return <StatisticsExplorer key={model} lab={lab} model={model} />;
}

function StatisticsExplorer({ lab, model }: { lab: StatisticLab; model: string }) {
  const { title, context, parameter, prompt } = lab;
  const [entry, setEntry] = useState(String(parameter.initial));
  const id = useId();
  const [reset,setReset]=useState(0);
  const readings = statisticReadings(lab, entry);
  const distribution = lab.display === "distribution";
  const low = Math.min(0, ...readings.map(([, value]) => value));
  const high = Math.max(1, ...readings.map(([, value]) => value));
  const x = (value: number) => 174 + 128 * (value - low) / (high - low);
  const height = 30 + readings.length * 33;
  return <InteractiveExplorer model={model} title={title} introduction={<p>{context}</p>} prompt={prompt}
    onReset={() => {setEntry(String(parameter.initial));setReset(n=>n+1);}}
    controls={<ExplorerRange id={id} parameter="input" label={parameter.label} value={entry} min={parameter.min}
      max={parameter.max} step={1} onChange={(_, value) => setEntry(value)} />}
    diagram={readings.length > 0 && <div key={reset} data-statistics-view={model}>{dataView(model, Number(entry), readings.map(r=>r[1])) ?? <DiagramZoom><svg viewBox={`0 0 360 ${height}`} role="img" aria-label={title + " chart"}>
      <line x1={x(0)} x2={x(0)} y1="9" y2={height - 15} stroke="currentColor" />
      {readings.map(([label, value], i) => <g key={label} transform={`translate(0 ${12 + 33 * i})`}>
        <text x="5" y="15" fontSize="12" fill="currentColor">{label}</text>
        <rect x={Math.min(x(0), x(value))} width={Math.abs(x(value) - x(0))} y="2" height="18"
          fill={i === 0 ? "currentColor" : "var(--c-primary)"} opacity={i === 0 ? ".55" : ".8"} />
        <text x="352" y="15" textAnchor="end" fontSize="12" fill="currentColor">{format(value)}</text>
      </g>)}
    </svg></DiagramZoom>}</div>}
    results={<div role="status">{readings.length === 0 ? <p>Enter a whole number from {parameter.min} to {parameter.max}.</p>
      : distribution ? <table aria-label="Probability distribution"><thead><tr><th scope="col">Value</th><th scope="col">Probability</th></tr></thead>
        <tbody>{readings.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{format(value)}</td></tr>)}</tbody>
      </table> : <dl>{readings.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{format(value)}</dd></div>)}</dl>}
    </div>} />;
}
