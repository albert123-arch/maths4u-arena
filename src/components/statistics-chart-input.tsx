"use client";

import { useState, type PointerEvent } from "react";
import { chartLabels, chartNumber, chartPointOnGrid, canJoinCumulative, emptyStatisticsDraft, readStatisticsDraft, smoothCumulativePath,
  type ChartPoint, type StatisticsChart, type StatisticsDraft } from "@/lib/igcse-statistics-chart";
import { Button, Input, Select } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import styles from "./statistics-chart.module.css";

const frame={left:58,right:410,top:15,bottom:207};
const seriesColors=["#0a968a","#5e70da","#b47a25","#b9517f"];
const snap=(value:number,step:number)=>Math.round(value/step)*step;

function cross([x,y]:ChartPoint,i:number) {
  return <path key={i} d={`M${x-4} ${y-4}l8 8 M${x-4} ${y+4}l8 -8`} className={styles.cross}/>;
}

function svgPoint(e:PointerEvent<SVGSVGElement>){
  const matrix=e.currentTarget.getScreenCTM();
  return matrix && new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
}

export function StatisticsPreview({chart,draft,onPoint}:{chart:StatisticsChart;draft:StatisticsDraft;onPoint?:(point:ChartPoint)=>void}) {
  const values=draft.values.map(chartNumber);
  if(chart.kind==="stem") return <table className={styles.table}><thead><tr><th scope="col">Stem</th><th scope="col">Leaves</th></tr></thead>
    <tbody>{chart.stems.map((stem,i)=><tr key={stem}><th scope="row">{stem}</th><td>{draft.values[i]}</td></tr>)}</tbody>
    <caption>{draft.key || "Stem-and-leaf diagram"}</caption></table>;
  if(chart.kind==="pictogram") return <table className={styles.table}><caption>One full symbol represents {chart.key} students</caption>
    <tbody>{chart.categories.map((name,i)=><tr key={name}><th scope="row">{name}</th><td aria-label={Number.isFinite(values[i])?`${values[i]} symbols`:"Blank"}>
      <span className={styles.symbols} aria-hidden="true">{Array.from({length:Math.min(14,Math.max(0,Math.floor(values[i])))},(_,j)=><span key={j}>●</span>)}
      {values[i]>0 && !Number.isInteger(values[i]) && <span>◐</span>}{values[i]===0 && "0"}</span></td></tr>)}</tbody></table>;
  if(chart.kind==="pie") {
    const sizes=values.map(value=>value>=0&&value<=360 ? value : 0);
    const radial=(degrees:number,r:number):ChartPoint=>[220+r*Math.cos(degrees*Math.PI/180),112+r*Math.sin(degrees*Math.PI/180)];
    return <><svg viewBox="0 0 440 242" role="img" aria-label="Pie chart showing your sectors" onPointerUp={onPoint ? e=>{
      const p=svgPoint(e);
      if(e.button!==0||!p||Math.hypot(p.x-220,p.y-112)<18||Math.hypot(p.x-220,p.y-112)>110) return;
      onPoint([(Math.atan2(p.y-112,p.x-220)*180/Math.PI+450)%360,0]);
    }:undefined}>
      <circle cx="220" cy="112" r="88" className={styles.grid}/>
      {[0,45,90,135,180,225,270,315].map(tick=>{
        const degrees=tick-90, a=radial(degrees,89),b=radial(degrees,95),[x,y]=radial(degrees,110);
        return <g key={tick}><path d={`M${a.join(" ")}L${b.join(" ")}`} className={styles.axis}/>
          <text x={x} y={Math.max(13,y+4)} textAnchor="middle">{tick}°</text></g>;
      })}
      {chart.categories.map((category,i)=>{
        const size=values[i];
        if(!(size>=0 && size<=360)) return null;
        const xy=(degrees:number)=>radial(degrees,88).join(" ");
        const begin=sizes.slice(0,i).reduce((sum,angle)=>sum+angle,-90), end=begin+size;
        return size===360 ? <circle key={category} cx="220" cy="112" r="88" fill={seriesColors[i]}/>
          : <path key={category} d={`M220 112 L${xy(begin)} A88 88 0 ${size>180?1:0} 1 ${xy(end)} Z`} fill={seriesColors[i]} className={styles.sector}/>;
      })}<path d="M220 112V24" className={styles.axis}/>
    </svg><Legend labels={chart.categories}/></>;
  }
  if(chart.kind==="box") {
    const x=(v:number)=>frame.left+v*(frame.right-frame.left)/chart.xMax;
    const [low,q1,mid,q3,high]=values;
    const valid=values.length===5 && values.every((v,i)=>v>=0&&v<=chart.xMax&&(i===0||v>=values[i-1]));
    return <svg viewBox="0 0 440 150" role="img" aria-label="Min-to-max box plot">
      <path d={`M${frame.left} 110H${frame.right}`} className={styles.axis}/>
      {Array.from({length:7},(_,i)=>chart.xMax*i/6).map(v=><g key={v}><path d={`M${x(v)} 110v6`} className={styles.axis}/><text x={x(v)} y="132" textAnchor="middle">{v}</text></g>)}
      {valid && <><path d={`M${x(low)} 58H${x(q1)} M${x(q3)} 58H${x(high)} M${x(low)} 44v28 M${x(high)} 44v28`} className={styles.cross}/>
        <rect x={x(q1)} y="35" width={x(q3)-x(q1)} height="46" fill={seriesColors[0]} fillOpacity=".28" className={styles.axis}/>
        <path d={`M${x(mid)} 35v46`} className={styles.cross}/></>}
    </svg>;
  }
  const plot=chart.kind==="cf"||chart.kind==="scatter" ? chart : undefined;
  const histogram=chart.kind==="hist" ? chart : undefined;
  const bars=chart.kind==="bar"||chart.kind==="dual"||chart.kind==="stack" ? chart : undefined;
  const start=histogram?.bounds[0]??0;
  const xmax=plot?.xMax??histogram?.bounds.at(-1)??bars?.categories.length??1;
  const ymax=chart.yMax;
  const x=(v:number)=>frame.left+(v-start)*(frame.right-frame.left)/(xmax-start);
  const y=(v:number)=>frame.bottom-v*(frame.bottom-frame.top)/ymax;
  const xticks=histogram?.bounds??(bars ? bars.categories.map((_,i)=>i+.5) : plot ? ticks(plot.xMax) : []);
  const yticks=ticks(ymax);
  const plotted=(points:ChartPoint[])=>points.map(([a,b]):ChartPoint=>[x(a),y(b)]);
  function pointer(e:PointerEvent<SVGSVGElement>){
    if(!onPoint || e.button!==0) return;
    const point=svgPoint(e);
    if(!point) return;
    if(point.x<frame.left-5||point.x>frame.right+5||point.y<frame.top-5||point.y>frame.bottom+5) return;
    onPoint([start+(point.x-frame.left)*(xmax-start)/(frame.right-frame.left),(frame.bottom-point.y)*ymax/(frame.bottom-frame.top)]);
  }
  return <><svg viewBox="0 0 440 254" role="img" aria-label={plot ? `${plot.yLabel} against ${plot.xLabel}` : histogram ? "Histogram with unequal class widths" : "Bar chart"} onPointerUp={onPoint?pointer:undefined}>
    {yticks.map(v=><g key={v}><path d={`M${frame.left} ${y(v)}H${frame.right}`} className={styles.grid}/><text x={frame.left-8} y={y(v)+4} textAnchor="end">{v}</text></g>)}
    <path d={`M${frame.left} ${frame.top}V${frame.bottom}H${frame.right}`} className={styles.axis}/>
    {xticks.map((v,i)=><g key={v}><path d={`M${x(v)} ${frame.bottom}v5`} className={styles.axis}/><text x={x(v)} y={frame.bottom+19} textAnchor="middle">{bars?.categories[i]??v}</text></g>)}
    <text x="225" y="248" textAnchor="middle">{plot?.xLabel??histogram?.xLabel??"Category"}</text>
    <text transform="translate(15 112) rotate(-90)" textAnchor="middle">{plot?.yLabel??(histogram?"Frequency density":"Frequency")}</text>
    {bars && bars.series.flatMap((series,j)=>bars.categories.map((label,i)=>{
      const n=bars.categories.length, v=values[j*n+i], stacked=bars.kind==="stack";
      const base=stacked && j>0 ? Math.max(0,values[i]||0) : 0;
      const width=bars.kind==="dual"?.34:.66, left=i+(bars.kind==="dual"?.15+j*width:.17);
      return v>=0 && v+base<=ymax ? <rect key={series+label} x={x(left)} y={y(base+v)-(v===0?1:0)} width={x(left+width)-x(left)} height={Math.max(2,y(base)-y(base+v))} fill={seriesColors[j]} className={styles.sector}/> : null;
    }))}
    {histogram?.bounds.slice(1).map((upper,i)=>{
      const v=values[i];
      return v>=0 && v<=ymax ? <rect key={upper} x={x(histogram.bounds[i])} y={y(v)-(v===0?1:0)} width={x(upper)-x(histogram.bounds[i])}
        height={Math.max(2,y(0)-y(v))} fill={seriesColors[0]} className={styles.sector}/> : null;
    })}
    {chart.kind==="cf" && draft.joined && canJoinCumulative(draft.points) && <path d={smoothCumulativePath(draft.points,(a,b)=>[x(a),y(b)])} className={styles.cross}/>}
    {chart.kind==="scatter" && draft.line.length===2 && <path d={plotted(draft.line).map(([a,b],i)=>`${i?"L":"M"}${a},${b}`).join(" ")} className={styles.fit}/>}
    {plot && plotted(draft.points).map(cross)}
  </svg>{bars && <Legend labels={bars.series}/>}</>;
}

function ticks(max:number){
  const step=max<=6 ? 1 : max<=30 ? 5 : 10;
  return Array.from({length:Math.floor(max/step)+1},(_,i)=>i*step);
}

function Legend({labels}:{labels:string[]}) {
  return <ul className={styles.legend}>{labels.map((label,i)=><li key={label}><span style={{background:seriesColors[i]}} aria-hidden="true"/>{label}</li>)}</ul>;
}

export function StatisticsChartInput({chart,value,onChange,disabled=false,describedBy}:{chart:StatisticsChart;value:string;
  onChange:(value:string)=>void;disabled?:boolean;describedBy?:string}) {
  const draft=readStatisticsDraft(value)??emptyStatisticsDraft;
  const [history,setHistory]=useState<StatisticsDraft[]>([]),[point,setPoint]=useState(["",""]),[action,setAction]=useState("points"),[sector,setSector]=useState(0);
  const [notice,setNotice]=useState("");
  const labels=chartLabels(chart);
  const plot=chart.kind==="cf"||chart.kind==="scatter" ? chart : undefined;
  function set(change:Partial<StatisticsDraft>){
    setHistory(previous=>[...previous.slice(-39),draft]); setNotice(""); onChange(JSON.stringify({...draft,...change}));
  }
  function entry(i:number,val:string){
    const values=labels.map((_,j)=>j===i ? val : draft.values[j]??""); set({values});
  }
  function addPoint(p:ChartPoint){
    if(!plot||!chartPointOnGrid(plot,p)){setNotice("Use coordinates on the displayed grid.");return;}
    if(action==="line"){
      if(draft.line.length===1 && draft.line[0][0]===p[0]){setNotice("Use two different x-coordinates for a best-fit line.");return;}
      set({line:draft.line.length<2?[...draft.line,p]:[p]});return;
    }
    if(draft.points.some(([x,y])=>x===p[0]&&y===p[1])){setNotice("That cross is already on the chart.");return;}
    if(draft.points.length>=24) return;
    set({points:[...draft.points,p],joined:false});
  }
  function pointer([x,y]:ChartPoint){
    if(plot){addPoint([snap(x,plot.stepX),snap(y,plot.stepY)]);return;}
    if(chart.kind==="pie"){
      const previous=labels.slice(0,sector).map((_,i)=>chartNumber(draft.values[i]??""));
      if(!previous.every(v=>v>=0&&v<=360)){setNotice("Set each earlier sector angle first.");return;}
      const start=previous.reduce((sum,v)=>sum+v,0), boundary=Math.round(x);
      const end=boundary<start && boundary<=3 ? 360 : boundary;
      if(end<start){setNotice("Mark the boundary clockwise from the preceding sector.");return;}
      entry(sector,String(end-start));
    }else if(chart.kind==="hist"){
      const i=chart.bounds.findIndex((n,i)=>i>0 && n>x)-1;
      if(i>=0) entry(i,String(Math.max(0,snap(y,chart.step))));
    }else if(chart.kind==="bar"||chart.kind==="dual"||chart.kind==="stack"){
      const i=Math.floor(x);
      if(i<0||i>=chart.categories.length) return;
      const j=Number(action==="second series");
      const base=chart.kind==="stack"&&j ? chartNumber(draft.values[i]??"")||0 : 0;
      entry(i+j*chart.categories.length,String(Math.max(0,snap(y-base,chart.step))));
    }
  }
  const pointerActive=!disabled && (plot || ["bar","dual","stack","hist","pie"].includes(chart.kind));
  return <fieldset className={styles.editor} data-statistics-chart={chart.kind} aria-describedby={describedBy}>
    <legend>Construct the chart</legend>
    <DiagramZoom><StatisticsPreview chart={chart} draft={draft} onPoint={pointerActive?pointer:undefined}/></DiagramZoom>
    {!disabled&&chart.kind==="pie"&&<label>Sector boundary to plot <Select value={sector} onChange={e=>setSector(+e.target.value)}>
      {chart.categories.map((category,i)=><option key={category} value={i}>{category}</option>)}</Select></label>}
    {!disabled&&(chart.kind==="dual"||chart.kind==="stack")&&<label>Series to plot on the chart <Select value={action} onChange={e=>setAction(e.target.value)}>
      <option value="points">{chart.series[0]}</option><option value="second series">{chart.series[1]}</option></Select></label>}
    {!!labels.length && <div className={styles.fields}>{labels.map((label,i)=><label key={label}>{label}
      <Input value={draft.values[i]??""} onChange={e=>entry(i,e.target.value)} maxLength={65} disabled={disabled} autoComplete="off"/>
    </label>)}</div>}
    {chart.kind==="stem" && <label>Stem-and-leaf key<Input value={draft.key} onChange={e=>set({key:e.target.value})} placeholder="stem | leaf = value" maxLength={65} disabled={disabled}/></label>}
    {!disabled && plot && <>
      {plot.kind==="scatter" && plot.fit && <label>Plotting mode <Select value={action} onChange={e=>setAction(e.target.value)}>
        <option value="points">Data crosses</option><option value="line">Best-fit endpoints</option></Select></label>}
      <div className={styles.fields}>{point.map((v,i)=><label key={i}>{i?"y-coordinate":"x-coordinate"}<Input value={v} maxLength={40}
        onChange={e=>setPoint(point.map((n,j)=>j===i?e.target.value:n))}/></label>)}</div>
      <div className={styles.controls}>
        <Button type="button" onClick={()=>addPoint(point.map(chartNumber) as ChartPoint)}>Add point</Button>
        {plot.kind==="cf" && <Button type="button" onClick={()=>canJoinCumulative(draft.points) ? set({joined:true}) : setNotice("Use increasing x-coordinates and non-decreasing totals.")}>Join points</Button>}
      </div>
    </>}
    {plot && <p>{draft.points.length} {draft.points.length===1?"cross":"crosses"}{draft.joined?" · Joined in order":""}
      {draft.line.length ? ` · ${draft.line.length} best-fit endpoints` : ""}</p>}
    {!disabled && <div className={styles.controls}>
      <Button type="button" disabled={!history.length} onClick={()=>{onChange(JSON.stringify(history.at(-1)));setHistory(history.slice(0,-1));setNotice("");}}>Undo</Button>
      <Button type="button" onClick={()=>set(emptyStatisticsDraft)}>Reset chart</Button>
    </div>}
    {notice && <p role="status">{notice}</p>}
  </fieldset>;
}
