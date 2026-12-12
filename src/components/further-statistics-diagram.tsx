"use client";

import { useId } from "react";
import type { FurtherLabId } from "@/lib/further-lab-model";
import { DiagramZoom } from "./diagram-zoom";

type Values = Record<string,number>;
type Rows = (number|string)[][];
const ink = "currentColor", blue = "var(--c-primary)", line = "var(--c-border)";
const short = (n:number) => Number(n.toFixed(3));
const labels = {
  density:"Area under the density and change in cumulative probability",
  inference:"Test statistic on a scale with shaded rejection regions",
  chiSquare:"Observed and expected frequencies in each cell",
  ranking:"Signed ranks shown in the original pair order",
  pgf:"Pairs of powers and the probability distribution of their sum",
};
export function hasStatisticsDiagram(model:FurtherLabId): model is keyof typeof labels {
  return Object.hasOwn(labels,model);
}

function Density({a,l,u}:Values) {
  // Common fixed horizontal scale. The density and cumulative axes have different units.
  const x=(v:number)=>64+40*v;
  const from=Math.max(0,Math.min(a,l,u)), to=Math.min(a,Math.max(0,l,u));
  const F=(v:number)=>(v/a)**2, y=(v:number)=>111-86*v/(a*a), z=(v:number)=>244-78*F(v);
  return <>
    <text x="16" y="18">Density · area between the limits</text>
    <path d="M24 111H304 M64 25V111 M24 244H304 M64 166V244" stroke={ink} fill="none"/>
    <path d={"M"+x(from)+" 111V"+y(from)+" L"+x(to)+" "+y(to)+"V111Z"} fill={blue} fillOpacity=".32"/>
    <path d={"M24 111H64 L"+x(a)+" "+y(a)+" M"+x(a)+" 111H304"} stroke={blue} strokeWidth="2.4" fill="none"/>
    <text x="54" y="34" textAnchor="end">2</text>
    <text x="16" y="151">Cumulative probability · rise in F</text>
    <text x="54" y="171" textAnchor="end">1</text>
    <path d={"M24 244H64 "+Array.from({length:48},(_,i)=>{const v=a*(i+1)/48;return "L"+x(v)+" "+z(v)}).join(" ")+"H304"}
      stroke={blue} strokeWidth="2.4" fill="none"/>
    {[from,to].map((v,i)=><g key={i}>
      <path d={"M"+x(v)+" "+y(v)+"V111 M"+x(v)+" 244V"+z(v)+"H323"} stroke={ink} strokeDasharray="4 3" fill="none"/>
      <circle cx={x(v)} cy={z(v)} r="3.5" fill={blue}/>
    </g>)}
    <path d={"M317 "+z(from)+"H329 M323 "+z(from)+"V"+z(to)+" M317 "+z(to)+"H329"} stroke={ink} strokeWidth="3"/>
    {[-1,0,1,2,3,4,5,6].map(v=><g key={v}><text x={x(v)} y="128" textAnchor="middle">{v}</text><text x={x(v)} y="262" textAnchor="middle">{v}</text></g>)}
    <text x="330" y="128">x</text><text x="330" y="262">x</text>
    <text x="180" y="289" textAnchor="middle">F({to}) − F({from}) ≈ {short(F(to)-F(from))}</text>
  </>;
}

function Tail({values,rows}:{values:Values;rows:Rows}){
  const statistic=Number(rows[2][1]), cutoff=Number(rows[3][1]);
  const x=(v:number)=>180+40*v;
  const y=(v:number)=>210-137*(values.known?Math.exp(-v*v/2):(1+v*v/15)**-8);
  const curve=(lo:number,hi:number)=>Array.from({length:101},(_,i)=>{
    const v=lo+(hi-lo)*i/100;
    return (i?"L":"M")+x(v)+" "+y(v);
  }).join(" ");
  const limits=values.sides===2?[-cutoff,cutoff]:[cutoff];
  return <>
    <text x="180" y="24" textAnchor="middle">{values.known?"Standard normal":"Student t · 15 degrees of freedom"}</text>
    {limits.map(v=><g key={v}>
      <path d={curve(v,Math.sign(v)*4)+"V210H"+x(v)+"Z"} fill={blue} fillOpacity=".45"/>
      <path d={"M"+x(v)+" 55V210"} stroke={ink} strokeDasharray="4 4"/>
      <text x={x(v)} y="48" textAnchor="middle">{short(v)}</text>
    </g>)}
    <path d={curve(-4,4)} stroke={blue} strokeWidth="2.5" fill="none"/>
    <path d="M20 210H340" stroke={ink}/>
    {[-4,-3,-2,-1,0,1,2,3,4].map(v=><text key={v} x={x(v)} y="229" textAnchor="middle">{v}</text>)}
    <path d={"M"+x(statistic)+" 78V210"} stroke={blue} strokeWidth="3"/>
    <circle cx={x(statistic)} cy="210" r="5" fill={blue} stroke={ink}/>
    <text x="180" y="257" textAnchor="middle">● Statistic = {statistic} · p ≈ {short(Number(rows[4][1]))}</text>
    <text x="180" y="283" textAnchor="middle">Shaded rejection {limits.length===2?"tails · "+values.level/2+"% each":"tail · "+values.level+"%"}</text>
  </>;
}

function Counts({rows}:{rows:Rows}) {
  return <>
    <text x="16" y="22">Solid = observed · outline = expected</text>
    {rows.slice(0,4).map(([cell,o,e],i)=><g transform={"translate(0,"+(44+60*i)+")"} key={i}>
      <text x="16" y="18">{cell}</text>
      <rect x="60" width={7*Number(o)} height="13" fill={blue}/>
      <text x={68+7*Number(o)} y="12">{o}</text>
      <rect x="60" y="20" width={7*Number(e)} height="13" fill="none" stroke={ink} strokeWidth="2"/>
      <text x={68+7*Number(e)} y="33">{short(Number(e))}</text>
    </g>)}
    <text x="16" y="293">Cell (row, column) · same scale throughout</text>
  </>;
}

function Ranks({rows}:{rows:Rows}) {
  return <>
    <text x="180" y="23" textAnchor="middle">Sort by size, then restore the sign</text>
    <text x="14" y="51">Change</text>
    <text x="112" y="51">− ranks</text><text x="251" y="51">+ ranks</text>
    <path d="M207 60V265" stroke={ink}/>
    {rows.map(([d,,rank],i)=>{
      const sign=Math.sign(Number(d)), end=207+sign*Number(rank)*21, y=78+41*i;
      return <g key={i}>
        <text x="30" y={y+5}>{sign>0?"+":""}{d}</text>
        <path d={"M207 "+y+"H"+end} stroke={blue} strokeWidth="10"/>
        <text x={end+sign*15} y={y+5} textAnchor="middle">{rank}</text>
      </g>;
    })}
    <text x="180" y="289" textAnchor="middle">The two rank totals always add to 15.</text>
  </>;
}

function Powers({rows,t}:{rows:Rows;t:number}) {
  const mass=[0,0,0,0];
  for(const [,,power,ratio] of rows.slice(0,6)){
    const [n,d]=String(ratio).split("/").map(Number);
    mass[Number(power)]+=n/d;
  }
  return <>
    <text x="180" y="18" textAnchor="middle">Joint probability · outlined pairs total {t}</text>
    {[0,1,2].map(i=><text x={102+94*i} y="44" textAnchor="middle" key={i}>X = {i}</text>)}
    {[0,1].map(j=><text key={j} x="7" y={78+40*j}>Y = {j}</text>)}
    {rows.slice(0,6).map(([x,y,s,ratio],i)=>{
      const px=102+94*Number(x),py=72+40*Number(y);
      return <g key={i}>
        <rect x={px-43} y={py-17} width="86" height="34" rx="4" fill={blue} fillOpacity={s === t ? .2 : .03}
          stroke={s===t?blue:line} strokeWidth={s===t?3:1}/>
        <text x={px} y={py+5} fontWeight={s===t?700:400} textAnchor="middle">{ratio}</text>
      </g>;
    })}
    <text x="180" y="155" textAnchor="middle">Probability of each sum</text>
    <path d="M40 259H340 M40 169V259" stroke={ink} fill="none"/>
    <text x="26" y="178">1</text><text x="26" y="262">0</text>
    {mass.map((p,i)=><g key={i}>
      <rect x={60+74*i} y={259-p*88} width="34" height={p*88} fill={blue} fillOpacity={i===t?1:.38}/>
      <text x={77+74*i} y={251-p*88} textAnchor="middle">{short(p)}</text>
      <text x={77+74*i} y="283" textAnchor="middle" fontWeight={i===t?700:400}>{i===t?"↑ ":""}{i}</text>
    </g>)}
  </>;
}

export function FurtherStatisticsDiagram({model,values,rows}:{model:keyof typeof labels; values:Values; rows:Rows}) {
  const id=useId();
  return <DiagramZoom controlsAfter><svg role="img" width="360" height="306" viewBox="0 0 360 306" aria-labelledby={id}
    fontSize="14" fill={ink} data-statistics-diagram={model}>
    <title id={id}>{labels[model]}. Numerical values appear in the results table.</title>
    {model==="density"?<Density {...values}/>:model==="inference"?<Tail values={values} rows={rows}/>:
      model==="ranking"?<Ranks rows={rows}/>:model==="chiSquare"?<Counts rows={rows}/>:<Powers rows={rows} t={values.t}/>}
  </svg></DiagramZoom>;
}
