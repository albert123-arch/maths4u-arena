"use client";

import { useState, type ReactNode } from "react";
import type { StudyCheck } from "@/lib/study-lesson-model";
import { Button, Select } from "./controls";
import styles from "./stage-seven-fractions.module.css";

type Figure = Extract<StudyCheck["workspace"], { kind: "fractions" }>["figure"];
type Row = { name: string; count: number; parts: number; groups?: number; partial?: boolean };

function Diagram({ label, height, children }: { label: string; height: number; children: ReactNode }) {
  return <svg className={styles.model} role="img" aria-label={label} viewBox={`0 0 320 ${height}`}>
    {children}
  </svg>;
}

// A full outline always represents one named unit, even when only part is shaded.
function Bars({ whole, rows }: { whole: string; rows: Row[] }) {
  const label = [whole, ...rows.map(r => r.name + ", " + r.count + " of " + r.parts + " parts shaded")].join(". ");
  return <Diagram label={label} height={31 + 64 * rows.length}>
    <text x="10" y="17" fontWeight="bold">{whole}</text>
    {rows.map(({ name, count, parts, groups, partial }, i) => {
      const step = 300 / parts;
      return <g key={i} transform={`translate(10 ${54 + 64 * i})`}>
        <text y="-10">{name}</text>
        <rect width={step * count} height="23" className={styles.fill} />
        <rect width="300" height="23" className={styles.edge} />
        {Array.from({ length: parts - 1 }, (_, n) =>
          <path key={n} d={`M${step * (n+1)} 0v23`} className={styles.edge} />)}
        {groups && Array.from({ length: Math.ceil(count / groups) }, (_, n) =>
          <rect key={n} x={step * n * groups + 1.5} y="-2" width={step * groups - 3} height="27"
            className={styles.group} strokeDasharray={partial && (n+1)*groups > count ? "4 3" : undefined} />)}
      </g>;
    })}
  </Diagram>;
}

function ArrayModel({ cols, rows, used, marked, title }: {
  cols: number; rows: number; used: number; marked: number; title: string;
}) {
  const h = rows > 5 ? 156 : 78;
  const w = 300/cols, dy = h/rows;
  return <Diagram label={title + ". " + used + " of " + cols + " columns shaded." +
    (marked ? " Dots in the first " + marked + " of " + rows + " rows of the shaded part." : "")} height={h+36}>
    <text x="10" y="18" fontWeight="bold">{title}</text>
    <g transform="translate(10 28)">
      <rect width={used*w} height={h} className={styles.fill} />
      {Array.from({length:cols*rows}, (_, n) => {
        const x = n % cols, y = Math.floor(n/cols);
        return <g key={n}>
          <rect x={x*w} y={y*dy} width={w} height={dy} className={styles.edge} />
          {x < used && y < marked && <circle cx={(x+.5)*w} cy={(y+.5)*dy} r={Math.min(w,dy)*.28} />}
        </g>;
      })}
    </g>
  </Diagram>;
}

function Distribution({ factor, a, b, reveal }: { factor: number; a: string; b: string; reveal: boolean }) {
  return <Diagram height={102} label={`${factor} equal groups. Each group contains ${a} and ${b}.` +
    (reveal ? " Both parts repeat in every group." : "")}>
    <text x="10" y="18" fontWeight="bold">Each column is one group</text>
    {[a,b].map((term, row) => <g key={term} transform={`translate(10 ${28 + row*36})`}>
      <text y="21">{term}</text>
      {Array.from({ length: factor }, (_, n) =>
        <rect key={n} x={54+n*246/factor} width={246/factor-2} height="28"
          className={reveal ? styles.filledCell : styles.edge} />)}
      {reveal && <path d="M56 14H297" className={styles.group} />}
    </g>)}
  </Diagram>;
}

export function FractionExample({ index, step }: { index: number; step: number }) {
  if (index < 2) {
    const walk = index === 1;
    const rows: Row[] = [
      { name: walk ? "Morning · extra quarter" : "Shelf A · extra three quarters", count: walk ? 1 : 3, parts: 4 },
      { name: walk ? "Afternoon · extra sixth" : "Shelf B · extra two thirds", count: walk ? 1 : 2, parts: walk ? 6 : 3 },
    ];
    if (step) for (const row of rows) { row.count *= 12/row.parts; row.parts = 12; }
    if (step >= 2) rows.push({ name: walk ? "Both parts together" : "One extra metre", count: walk ? 5 : 12, parts: 12 });
    if (step >= 2 && !walk) rows.push({ name: "Still left", count: 5, parts: 12 });
    return <Bars whole={walk ? "One bar is 1 km · extra parts only" : "One bar is 1 m · extra parts only"} rows={rows} />;
  }
  if (index === 2) return <ArrayModel cols={4} rows={step ? 3 : 1} used={1} marked={step >= 2 ? 2 : 0} title="Whole grid · one strip" />;
  if (index === 3) return <Bars whole="One bar is 1 kg" rows={[
    { name: "Oats for one batch", count: 3, parts: 8 },
    ...(step ? [{ name: "Oats for the smaller batch", count: 2, parts: 8 }] : []),
  ]} />;
  if (index === 4 || index === 5) {
    const seeds = index === 4;
    return <Bars whole={seeds ? "One bar is 1 kg" : "One bar is 1 m"} rows={[
      { name: seeds ? "Seeds in the bag" : "Board length", count: seeds ? (step ? 4 : 2) : 3,
        parts: seeds ? (step ? 6 : 3) : 4, groups: step ? (seeds ? 1 : 2) : undefined, partial: true },
      { name: seeds ? "One packet" : "One half-metre length", count: seeds ? 1 : (step ? 2 : 1), parts: seeds ? 6 : (step ? 4 : 2) },
    ]} />;
  }
  if (index === 6) return <Distribution factor={12} a="⅜" b="⅙" reveal={step > 0} />;
  return <Bars whole="One bar is one whole" rows={step
    ? [{ name: "Both parts in each of seven groups", count: 9, parts: 9 }]
    : [{ name: "First part of each group", count: 5, parts: 9 }, { name: "Second part of each group", count: 4, parts: 9 }]} />;
}

function Juice({ size, reveal }: { size: number; reveal: boolean }) {
  return <Bars whole="One bar is 1 litre" rows={[
    { name: "Juice in the jug", count: reveal ? 3*size : 3, parts: reveal ? 4*size : 4,
      groups: reveal ? 4 : undefined, partial: true },
    { name: "One cup", count: reveal ? 4 : 1, parts: reveal ? 4*size : size },
  ]} />;
}

export function FractionChallenge({ figure, reveal }: { figure: Figure; reveal: boolean }) {
  switch (figure) {
    case "rope": return <Bars whole="One bar is 1 m" rows={[
      { name: "Extra piece on the first rope", count: 6, parts: 7 },
      { name: "Extra piece on the second rope", count: 2, parts: 3 },
      ...(reveal ? [{ name: "Half a metre for comparison", count: 1, parts: 2 }] : []),
    ]} />;
    case "part": return <ArrayModel cols={11} rows={reveal ? 13 : 1} used={8} marked={reveal ? 6 : 0} title="Whole plot · planted part shaded" />;
    case "measure": return <Bars whole="One bar is 1 litre" rows={[
      { name: "Paint available", count: reveal ? 13 : 1, parts: reveal ? 26 : 2, groups: reveal ? 14 : undefined, partial: true },
      { name: "One measure", count: reveal ? 14 : 7, parts: reveal ? 26 : 13 },
    ]} />;
    case "jug": return <Juice size={5} reveal={reveal} />;
    case "cancel": return reveal && <Distribution factor={6} a="⅙" b="¼" reveal />;
    case "story": return reveal && <Bars whole="One bar is 1 kg" rows={[
      { name: "Clay split into model portions", count: 10, parts: 12, groups: 3, partial: true },
    ]} />;
    case "reverse": return <Bars whole="One bar is the whole banner" rows={[
      { name: "Shaded length · 0.9 m", count: 3, parts: 5 },
      ...(reveal ? [{ name: "One section · 0.3 m", count: 1, parts: 5 }] : []),
    ]} />;
    case "length": return null;
  }
}

function fraction(n: number, d: number) {
  if (!n) return "0";
  let a = n, b = d;
  while (b) [a,b] = [b,a%b];
  return (n/a) + "/" + (d/a);
}

export function CupExplorer() {
  const [size,setSize] = useState(4);
  const [show,setShow] = useState(false);
  const full = Math.floor(3*size/4), spare = (3*size)%4;
  return <details className={styles.explore}>
    <summary>Try another cup size</summary>
    <p>Keep the same jug. Predict the number of full cups and the juice left over before you pour.</p>
    <label>Cup capacity
      <Select value={size} onChange={e => { setSize(Number(e.target.value)); setShow(false); }}>
        {[3,4,5,6,8].map(n => <option key={n} value={n}>1/{n} litre</option>)}
      </Select>
    </label>
    <Juice size={size} reveal={show} />
    <Button type="button" onClick={() => setShow(!show)}>{show ? "Empty cups" : "Pour juice"}</Button>
    <p role="status">{show && `Full cups: ${full} · Litres left: ${fraction(spare,4*size)} · Share of next cup: ${fraction(spare,4)}`}</p>
  </details>;
}
