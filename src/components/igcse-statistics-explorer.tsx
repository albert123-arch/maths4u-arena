"use client";

import { useState } from "react";
import { emptyStatisticsDraft, type ChartPoint, type StatisticsChart, type StatisticsDraft } from "@/lib/igcse-statistics-chart";
import { StatisticsPreview } from "./statistics-chart-input";
import { Select } from "./controls";
import styles from "./statistics-chart.module.css";

export type StatisticsModel="data-and-tables"|"averages-and-range"|"frequency-tables"|"bar-charts-and-pictograms"|"pie-charts"|"stem-and-leaf"
  |"scatter-diagrams"|"quartiles-and-spread"|"grouped-data"|"cumulative-frequency"|"percentiles-from-graphs"|"histograms";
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
    return <><p>Ordered values: {values.join(", ")}</p><p role="status">{model==="averages-and-range" ? `Mean ${(59+n)/8} · Median 7 · Range ${11+n}`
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
      model==="stem-and-leaf"?"Final leaf in stem 3":model==="averages-and-range"||model==="quartiles-and-spread"?"Largest value adjustment":"First category adjustment";
  return <section className={styles.explorer} data-statistics-explorer={model}><h3>{title}</h3>
    <label>{parameter} <strong>{n}</strong><input type="range" min="1" max="8" value={n} onChange={e=>setN(+e.target.value)}/></label>
    {view ? <><StatisticsPreview chart={view.chart} draft={view.draft}/><p role="status">{view.status}</p></> : <TableModel model={model} n={n}/>}
  </section>;
}
