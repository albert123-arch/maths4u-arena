"use client";

import { useId, useState } from "react";
import { cumulativePoints, graphValuesMatch, groupedReadings, histogramHeights, leafRow, readGraphValues,
  validGraphLabel, type RepresentationLab } from "@/lib/s1-representation-model";
import { Button, Input } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import { InteractiveExplorer } from "./interactive-explorer";

const stemExercises = {
  stem: {
    title: "Build split stems",
    context: "Use the readings 2.1, 2.3, 2.3, 2.8, 3.0 and 3.6. Enter the leaves in order, keeping any repeats. Key: 2 | 1 represents 2.1.",
    labels: ["Stem 2, leaves 0 to 4", "Stem 2, leaves 5 to 9", "Stem 3, leaves 0 to 4", "Stem 3, leaves 5 to 9"],
    expected: ["133", "8", "0", "6"],
    retry: "Check each half-stem and keep repeated leaves.",
  },
  comparison: {
    title: "Build back-to-back stems",
    context: "Group A has 21, 24, 26, 31 and 36. Group B has 20, 27, 28, 32 and 39. For each row enter the leaves in the order they appear on the page. Key: 2 | 1 represents 21.",
    labels: ["Group A, stem 2", "Group B, stem 2", "Group A, stem 3", "Group B, stem 3"],
    expected: ["641", "078", "61", "29"],
    retry: "On the left, the smallest leaf sits next to the stem. On the right, leaves increase from the stem towards the outside.",
  },
};

const graphExercises = {
  histogram: {
    title: "Build a histogram",
    context: "The class frequencies are 8 for 0–4 min, 30 for 4–10 min and 24 for 10–20 min. Enter the heights and label both axes.",
    labels: ["Height for 0 to 4", "Height for 4 to 10", "Height for 10 to 20"], expected: histogramHeights,
    yLabels: ["Frequency density"], retry: "For each bar, divide frequency by class width.",
  },
  cumulative: {
    title: "Build a cumulative frequency polygon",
    context: "The class frequencies are 8 for 0–4 min, 30 for 4–10 min and 24 for 10–20 min. Enter the cumulative count at each boundary and label both axes.",
    labels: groupedReadings.edges.map(edge => "Count at " + edge), expected: cumulativePoints,
    yLabels: ["Cumulative frequency", "Cumulative count"], retry: "Start at zero and add the next class frequency at each upper boundary.",
  },
  box: {
    title: "Build a box plot",
    context: "The times in minutes are 2, 3, 4, 6, 8, 9, 10, 14 and 16. Exclude the median from both halves when finding quartiles. Enter the five positions and label the horizontal axis.",
    labels: ["Minimum", "Lower quartile", "Median", "Upper quartile", "Maximum"], expected: [2, 3.5, 8, 12, 16],
    yLabels: [], retry: "Find the median of each half after excluding the overall median. The whiskers reach the minimum and maximum.",
  },
};

type Graph = keyof typeof graphExercises;

function GraphPreview({ lab, values, xLabel, yLabel }: { lab: Graph; values: number[]; xLabel: string; yLabel: string }) {
  const { edges } = groupedReadings;
  const number = (n: number) => Number.isFinite(n) && n >= 0 ? n : 0;
  const points = values.map(number);
  const xMax = lab === "box" ? Math.max(20, ...points) : 20;
  const yMax = Math.max(lab === "histogram" ? 5 : 65, ...points);
  const x = (n: number) => 50 + 320 * (n / xMax);
  const y = (n: number) => 150 - 123 * (n / yMax);
  const ticks = lab === "box" ? [0, xMax / 4, xMax / 2, xMax * .75, xMax] : edges;
  const [minimum, lo, median, hi, maximum] = points;
  const showBox = lab === "box" && values.every((value, i) => Number.isFinite(value) && value >= (values[i - 1] ?? 0));
  return <DiagramZoom><svg viewBox="0 0 400 193" role="img" aria-label={graphExercises[lab].title + " preview"}>
    <path d={lab === "box" ? "M50 150H370" : "M50 26V150H370"} fill="none" stroke="currentColor" />
    {ticks.map(tick => <g key={tick} transform={`translate(${x(tick)} 150)`}>
      <path d="M0 0v5" stroke="currentColor" /><text y="19" textAnchor="middle" fill="currentColor" fontSize="12">{Number(tick.toPrecision(4))}</text>
    </g>)}
    {lab !== "box" && [0, yMax / 2, yMax].map(tick => <g key={tick} transform={`translate(50 ${y(tick)})`}>
      <path d="M0 0h-5" stroke="currentColor" /><text x="-8" y="4" textAnchor="end" fill="currentColor" fontSize="11">{Number(tick.toPrecision(3))}</text>
    </g>)}
    <text x="210" y="189" textAnchor="middle" fill="currentColor" fontSize="12">{xLabel}</text>
    {lab !== "box" && <text x="52" y="17" fill="currentColor" fontSize="12">{yLabel}</text>}
    {lab === "histogram" && points.map((height, i) => <rect key={edges[i]} x={x(edges[i])} y={y(height)}
      width={x(edges[i + 1]) - x(edges[i])} height={y(0) - y(height)} fill="var(--c-primary)" fillOpacity=".35" stroke="currentColor" />)}
    {lab === "cumulative" && points.map((value, i) => Number.isFinite(values[i]) && <g key={edges[i]}>
      {i > 0 && Number.isFinite(values[i - 1]) && <line x1={x(edges[i - 1])} y1={y(points[i - 1])} x2={x(edges[i])} y2={y(value)} stroke="currentColor" />}
      <circle cx={x(edges[i])} cy={y(value)} r="4" fill="currentColor" />
    </g>)}
    {showBox && <g stroke="currentColor" strokeWidth="2">
      <path d={`M${x(minimum)} 78H${x(lo)} M${x(hi)} 78H${x(maximum)} M${x(minimum)} 67v22 M${x(maximum)} 67v22`} />
      <rect x={x(lo)} y="57" width={x(hi) - x(lo)} height="42" fill="var(--c-primary)" fillOpacity=".22" />
      <path d={`M${x(median)} 57v42`} />
    </g>}
  </svg></DiagramZoom>;
}

export default function RepresentationExplorer({ lab }: { lab: RepresentationLab }) {
  const id = useId();
  const stem = lab === "stem" || lab === "comparison";
  const spec = stem ? stemExercises[lab] : graphExercises[lab];
  const blank = () => spec.labels.map(() => "");
  const [entries, setEntries] = useState(blank);
  const [xLabel, setX] = useState("");
  const [yLabel, setY] = useState("");
  const [feedback, setFeedback] = useState("");
  const values = readGraphValues(entries);
  const yRequired = !stem && graphExercises[lab].yLabels.length > 0;
  function check() {
    const right = stem ? entries.every((value, i) => leafRow(value) === stemExercises[lab].expected[i])
      : graphValuesMatch(values, graphExercises[lab].expected);
    if (!right) return setFeedback(spec.retry);
    const xValid = validGraphLabel(xLabel, ["Time (min)", "Time (minutes)", "Time in minutes", "Time in min", "t (min)", "t (minutes)"]);
    if (!stem && (!xValid || yRequired && !validGraphLabel(yLabel, graphExercises[lab].yLabels))) {
      return setFeedback("The plotted values are correct. Check the axis labels and give the unit for time.");
    }
    setFeedback("Correct. Your construction matches the data.");
  }
  return <InteractiveExplorer model={"s1rd-" + lab} title={spec.title} introduction={<p>{spec.context}</p>}
    onReset={() => { setEntries(blank()); setX(""); setY(""); setFeedback(""); }}
    diagram={!stem && <GraphPreview lab={lab} values={values} xLabel={xLabel} yLabel={yLabel} />}
    controls={<>
      {spec.labels.map((label, i) => <label key={label} htmlFor={id + i}>{label}
        <Input id={id + i} value={entries[i]} maxLength={24} inputMode={stem ? "numeric" : "decimal"}
          onChange={event => {
            setEntries(entries.map((value, index) => index === i ? event.target.value : value));
            setFeedback("");
          }} />
      </label>)}
      {!stem && <label htmlFor={id + "x"}>Horizontal axis, with units
        <Input id={id + "x"} value={xLabel} maxLength={30} onChange={event => { setX(event.target.value); setFeedback(""); }} />
      </label>}
      {yRequired && <label htmlFor={id + "y"}>Vertical axis
        <Input id={id + "y"} value={yLabel} maxLength={30} onChange={event => { setY(event.target.value); setFeedback(""); }} />
      </label>}
      <Button type="button" onClick={check}>Check construction</Button>
    </>}
    results={<div role="status">{lab==="histogram" && values.every(v=>Number.isFinite(v)&&v>=0) &&
      <p>Area of each bar, from left to right · {values.map((v,i)=>Number((v*[4,6,10][i]).toPrecision(5))).join(", ")}. Total frequency · {Number((4*values[0]+6*values[1]+10*values[2]).toPrecision(5))}.</p>}
      <p>{feedback}</p></div>} />;
}
