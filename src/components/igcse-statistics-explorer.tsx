"use client";

import { useState } from "react";
import { emptyStatisticsDraft, type ChartPoint, type StatisticsChart, type StatisticsDraft } from "@/lib/igcse-statistics-chart";
import { StatisticsPreview } from "./statistics-chart-input";
import { Select } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import styles from "./statistics-chart.module.css";

export type StatisticsModel="data-and-tables"|"averages-and-range"|"frequency-tables"|"bar-charts-and-pictograms"|"pie-charts"|"stem-and-leaf"
  |"scatter-diagrams"|"quartiles-and-spread"|"grouped-data"|"cumulative-frequency"|"percentiles-from-graphs"|"histograms"|"venn-overlap"|"compare-spread";
const categories=["Art","Music","Sport","Drama"];
const coordinateScale={xMax:20,yMax:20,xLabel:"Time (minutes)",stepX:1,stepY:1};

function chartModel(model:StatisticsModel,n:number):{chart:StatisticsChart;draft:StatisticsDraft;status:string}|undefined {
  const values=(data:number[])=>({...emptyStatisticsDraft,values:data.map(String)});
  if(model==="bar-charts-and-pictograms") return {chart:{kind:"stack",categories,series:["Morning","Afternoon"],yMax:20,step:1},
    draft:values([3,5,4,6,n,2,4,1]),status:`The Art bar has total height ${3+n}. Its afternoon segment represents ${n}.`};
  if(model==="pie-charts") return {chart:{kind:"pie",categories},draft:values([10*n,120,120,120-10*n]),
    status:`The Art sector is ${10*n}°. All four sectors total 360°.`};
  if(model==="stem-and-leaf") return {chart:{kind:"stem",stems:[2,3,4]},draft:{...emptyStatisticsDraft,values:["0 3 6",[1,1,n].sort((a,b)=>a-b).join(" "),"2 8"],key:"2 | 3 = 23"},
    status:`Move the last observation in the 30s to ${30+n}. The row keeps both repeated observations.`};
  if(model==="histograms") return {chart:{kind:"hist",bounds:[0,2,7,10,17],yMax:6,step:.2,xLabel:"Length (cm)"},draft:values([.5,n/5,1,3]),
    status:`The second class is 5 cm wide. Its frequency is ${n} at density ${n/5}.`};
  if(model==="scatter-diagrams"){
    const points:ChartPoint[]=[[2,4],[4,3],[6,8],[8,9],[10,10],[12,14],[14,11],[16,n+8]];
    return {chart:{kind:"scatter",...coordinateScale,xLabel:"Practice sessions",yLabel:"Score",fit:true},
      draft:{...emptyStatisticsDraft,points,line:[[2,4],[16,13]]},status:`The last observation is (${16}, ${n+8}). Check how the change affects the balance around the line.`};
  }
  if(model==="cumulative-frequency"||model==="percentiles-from-graphs") {
    const medianTime=4+n;
    return {chart:{kind:"cf",...coordinateScale,yLabel:"Cumulative frequency"},
      draft:{...emptyStatisticsDraft,points:[[0,0],[4,4],[medianTime,10],[15,16],[20,20]],joined:true},
      status:model==="cumulative-frequency" ? `The total rises from 4 to 10 between 4 and ${medianTime} minutes. There are 6 observations in that class.`
        : `Half of 20 gives a cumulative frequency of 10. Follow across to the curve and read the median of about ${medianTime} minutes.`};
  }
}

function ReadingDots({ values }: { values: number[] }) {
  const x = (value: number) => 26 + 17 * value;
  return <div style={{ maxWidth: 420 }}><DiagramZoom>
    <svg viewBox="0 0 420 108" width="420" height="108" role="img"
      aria-label={`One dot per reading. The adjustable last reading is ${values.at(-1)}.`}
      style={{ width: "100%", height: "auto", display: "block" }}>
      <rect width="420" height="108" fill="#f8fbfe"/>
      <g stroke="#225778">
        <line x1="26" y1="60" x2="400" y2="60" strokeWidth="2"/>
        {[0, 5, 10, 15, 20].map(tick => <g key={tick}>
          <line x1={x(tick)} y1="60" x2={x(tick)} y2="68"/>
          <text x={x(tick)} y="88" textAnchor="middle" fill="#173650" stroke="none" fontSize="17">{tick}</text>
        </g>)}
        {values.slice(0, -1).map((value, index) => <circle key={index} cx={x(value)} cy="51" r="6" fill="#89c5e9" />)}
        <rect x={x(values.at(-1)!) - 6} y="45" width="12" height="12" fill="#f6d487" />
      </g>
    </svg>
  </DiagramZoom></div>;
}

function VennModel({ overlap }: { overlap: number }) {
  const total = 24, drawing = 13, music = 10;
  const neither = total - (drawing + music - overlap);
  return <>
    <p>In a group of 24 pupils, 13 chose Drawing and 10 chose Music. Some chose both. Predict what happens to the number who chose neither when more pupils choose both.</p>
    <div style={{ maxWidth: 420 }}><DiagramZoom>
      <svg viewBox="0 0 420 192" width="420" height="192" role="img"
        aria-label={`Drawing group: ${drawing} pupils. Music group: ${music} pupils. ${overlap} chose both.`}
        style={{ width: "100%", height: "auto", display: "block" }}>
        <rect x="8" y="8" width="404" height="176" rx="6" fill="#f8fbfe" stroke="#496278" strokeWidth="2"/>
        <circle cx="159" cy="99" r="64" fill="#93cbf1" fillOpacity=".43" stroke="#225778" strokeWidth="3"/>
        <circle cx="261" cy="99" r="64" fill="#f9d891" fillOpacity=".43" stroke="#895e11" strokeWidth="3" strokeDasharray="7 4"/>
        <g fill="#173650" textAnchor="middle" fontSize="18">
          <text x="112" y="30">Drawing</text>
          <text x="308" y="30">Music</text>
          <text x="210" y="106" fontWeight="600">{overlap}</text>
        </g>
      </svg>
    </DiagramZoom></div>
    <details key={overlap}>
      <summary>Check the four counts</summary>
      <table className={styles.table}>
        <thead><tr><th scope="col">Group</th><th scope="col">Pupils</th></tr></thead>
        <tbody>
          <tr><th scope="row">Drawing only</th><td>{drawing - overlap}</td></tr>
          <tr><th scope="row">Music only</th><td>{music - overlap}</td></tr>
          <tr><th scope="row">Both</th><td>{overlap}</td></tr>
          <tr><th scope="row">Neither</th><td>{neither}</td></tr>
        </tbody>
      </table>
      <p>Adding the two group totals counts each pupil in the overlap twice. Subtract the overlap once before finding how many chose neither.</p>
    </details>
  </>;
}

function CompareSpread({ distance }: { distance: number }) {
  const groups = [
    { name: "Group A", values: [6, 8, 8, 8, 10], color: "#9ecdec" },
    { name: "Group B", values: [8 - distance, 8, 8, 8, 8 + distance], color: "#f6d487" },
  ];
  const x = (value: number) => 87 + value * 19;
  const alt = groups.map(({ name, values }) => name + ": " + values.join(", ")).join(". ");
  return <>
    <p>Change how far the two outside readings in Group B are from 8. Predict what happens to its median and range.</p>
    <div style={{ maxWidth: 420 }}><DiagramZoom>
      <svg viewBox="0 0 420 213" width="420" height="213" role="img" aria-label={alt}
        style={{ width: "100%", height: "auto", display: "block" }}>
        <rect width="420" height="213" rx="5" fill="#f8fbfe" />
        <g fontSize="15" fontFamily="system-ui, sans-serif" fill="#173650">
          {groups.map(({ name, values, color }, index) => {
            const axis = 81 + 84 * index, seen = new Map<number, number>();
            return <g key={name}>
              <text x="13" y={axis - 18}>{name}</text>
              <line x1={x(0)} y1={axis} x2={x(16)} y2={axis} stroke="#225778" strokeWidth="2" />
              {[0, 4, 8, 12, 16].map(value => (
                <g key={value} textAnchor="middle">
                  <line x1={x(value)} y1={axis} x2={x(value)} y2={axis + 7} stroke="#225778" />
                  <text x={x(value)} y={axis + 25}>{value}</text>
                </g>
              ))}
              {values.map((value, i) => {
                const repeats = seen.get(value) ?? 0;
                seen.set(value, repeats + 1);
                return <circle key={i} cx={x(value)} cy={axis - 11 - repeats * 15}
                  r="6" fill={color} stroke="#225778" strokeWidth="1.5" />;
              })}
            </g>;
          })}
          <text x="235" y="205" textAnchor="middle">Reading</text>
        </g>
      </svg>
    </DiagramZoom></div>
    <details key={distance}>
      <summary>Check the medians and ranges</summary>
      <table className={styles.table}>
        <thead><tr><th scope="col">Group</th><th scope="col">Median</th><th scope="col">Range</th></tr></thead>
        <tbody>{groups.map(({ name, values }) => (
          <tr key={name}><th scope="row">{name}</th><td>{values[2]}</td><td>{values[4] - values[0]}</td></tr>
        ))}</tbody>
      </table>
      <p>The middle reading stays at 8. The range depends on the distance between the two outside readings.</p>
    </details>
  </>;
}

function TableModel({model,n}:{model:StatisticsModel;n:number}) {
  const [grouping,setGrouping]=useState("exact");
  if(model==="grouped-data"){
    const names=grouping==="exact"?["2","6","10"]:grouping==="discrete"?["1–4","5–8","9–12"]:["0 to below 4","4 to below 8","8 to below 12"];
    const reps=grouping==="discrete"?[2.5,6.5,10.5]:[2,6,10];
    const counts=[n,3,4];
    return <><label>Data representation <Select value={grouping} onChange={e=>setGrouping(e.target.value)}>
        <option value="exact">Ungrouped values</option><option value="discrete">Grouped integer counts</option><option value="continuous">Continuous measurements</option></Select></label>
      <table className={styles.table}><thead><tr><th scope="col">Value or class</th><th scope="col">Frequency</th><th scope="col">Representative value</th></tr></thead>
        <tbody>{names.map((label,i)=><tr key={label}><th scope="row">{label}</th><td>{counts[i]}</td><td>{reps[i]}</td></tr>)}</tbody></table>
      <p role="status">{grouping==="exact"?"Exact mean":"Estimated mean"} {((n*reps[0]+3*reps[1]+4*reps[2])/(n+7)).toFixed(2)} to two decimal places.</p></>;
  }
  if(model==="averages-and-range"||model==="quartiles-and-spread"){
    const values=[2,3,5,6,8,9,13,13+n];
    return <>{model === "averages-and-range" && <ReadingDots values={values}/>}<p>Ordered values: {values.join(", ")}</p><p role="status">{model==="averages-and-range" ? `Mean ${(59+n)/8} · Median 7 · Range ${11+n}`
      : "Lower quartile 4 · Median 7 · Upper quartile 11 · Interquartile range 7"}</p></>;
  }
  const weights=[n,3,4],rows=model==="frequency-tables"?[1,2,3]:["Art","Music","Sport"];
  return <><table className={styles.table}><thead><tr><th scope="col">{model==="frequency-tables"?"Value":"Club"}</th><th scope="col">Frequency</th></tr></thead>
    <tbody>{rows.map((name,i)=><tr key={name}><th scope="row">{name}</th><td>{weights[i]}</td></tr>)}</tbody>
    <tfoot><tr><th scope="row">Total</th><td>{n+7}</td></tr></tfoot></table>
  <p role="status">{model==="frequency-tables" ? `Weighted total ${n+18}. Divide by ${n+7} to find the mean.` : `There are ${n+7} observations. Each value contributes to exactly one category.`}</p></>;
}

export default function IgcseStatisticsExplorer({model,title}:{model:StatisticsModel;title:string}){
  const [n,setN]=useState(4), view=chartModel(model,n);
  const parameter=model==="scatter-diagrams"?"Last score adjustment":model==="histograms"?"Second class density adjustment":
    model==="cumulative-frequency"||model==="percentiles-from-graphs"?"Middle class boundary adjustment":
      model==="stem-and-leaf"?"Final leaf in stem 3":model==="averages-and-range"||model==="quartiles-and-spread"?"Largest value adjustment":
        model==="venn-overlap"?"Number who chose both":model==="compare-spread"?"Group B distance from 8":"First category adjustment";
  return <section className={styles.explorer} data-statistics-explorer={model}><h3>{title}</h3>
    <label>{parameter} <strong>{n}</strong><input type="range" min="1" max="8" value={n} onChange={e=>setN(+e.target.value)}/></label>
    {view ? <><StatisticsPreview chart={view.chart} draft={view.draft}/><p role="status">{view.status}</p></>
      : model === "venn-overlap" ? <VennModel overlap={n}/>
        : model === "compare-spread" ? <CompareSpread distance={n}/> : <TableModel model={model} n={n}/>}
  </section>;
}
