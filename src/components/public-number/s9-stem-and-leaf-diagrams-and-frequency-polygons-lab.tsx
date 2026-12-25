import type {ActivityProps} from "@/lib/public-activities";
import {pairedLeaves9,plotPairs9,stemsPolygons9Labs,type StemsPolygons9Model} from "@/lib/public-s9-stem-and-leaf-diagrams-and-frequency-polygons-tools";
import s from "./curve-plane.module.css";

export default function StemsPolygons9Lab({model,values:v,change}:ActivityProps<StemsPolygons9Model>){
  const [a,b,c,d,e]=v;
  if(model==="s9PairedLeaves"){
    const {rows,stats,n}=pairedLeaves9(v),rank=Math.min(c,n),height=80+rows.length*29;
    return <div className={s.lab}>
      <p>Key · 2 | 1 | 7 gives 12 on the left and 17 on the right</p>
      <svg viewBox={"0 0 450 "+height} role="img" aria-label={"Stems and leaves. "+rows.map(r=>r.left.join(" ")+" | "+r.stem+" "+r.band+" | "+r.right.join(" ")).join(". ")}>
        <text textAnchor="middle" x="85" y="24">Left</text><text textAnchor="middle" x="225" y="24">Stem</text><text textAnchor="middle" x="365" y="24">Right</text>
        <path className={s.axis} d={"M179 33V"+(height-30)+" M271 33V"+(height-30)}/>
        {rows.map((r,i)=><g key={i} transform={"translate(0 "+(57+29*i)+")"}>
          <text x="167" textAnchor="end">{r.left.join(" ")}</text>
          <text x="225" textAnchor="middle">{r.stem}{r.band?" ("+r.band+")":""}</text>
          <text x="283">{r.right.join(" ")}</text>
          <path d="M12 8H438" className={s.grid}/>
        </g>)}
      </svg>
      <p>Rank {rank} of {n} · left {stats[0].item}, right {stats[1].item}</p>
      <button type="button" aria-pressed={!!b} onClick={()=>change(1,1-b)}>Split stems</button>
      <button type="button" onClick={()=>change(2,Math.ceil(n/2))}>Find middle rank</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Compare summaries</button>
      {!!d&&<p>{stemsPolygons9Labs.s9PairedLeaves.result(v)}</p>}
    </div>;
  }
  const r=plotPairs9(v),mid=(i:number)=>82+72*i,y=(n:number)=>236-20*n;
  return <div className={s.lab}>
    <p>{a===1?"Towns · journey time (minutes)":"Parcels · mass (g)"}</p>
    <svg role="img" viewBox="0 0 450 297" aria-label={"Midpoints "+r.mids.slice(0,c).join(", ")+". First counts "+r.first.slice(0,c).join(", ")+(d?". Second counts "+r.second.slice(0,c).join(", "):"")}>
      <text x="46" y="22">Frequency</text>
      {[2,4,6,8,10].map(n=><g key={n}><path d={"M46 "+y(n)+"H406"} className={s.grid}/><text x="35" y={y(n)+5} textAnchor="end">{n}</text></g>)}
      <path d="M46 36V236H406" className={s.axis}/>
      {Array.from({length:6},(_,i)=><text x={46+i*72} y="261" textAnchor="middle" key={i}>{r.start+r.width*i}</text>)}
      {!!e&&r.first.slice(0,c).map((n,i)=><rect key={i} x={mid(i)-36} y={y(n)} width="72" height={20*n} stroke="currentColor" fill="var(--jade)" fillOpacity=".12"/>)}
      <path className={s.guide} d={"M"+mid(b-1)+" 36V236"}/>
      {(d?[r.first,r.second]:[r.first]).map((row,j)=><g key={j}>
        <polyline className={j?s.other:s.line} points={row.slice(0,c).map((n,i)=>mid(i)+","+y(n)).join(" ")}/>
        {row.slice(0,c).map((n,i)=>j?<rect key={i} x={mid(i)-5} y={y(n)-5} width="10" height="10" className={s.point}/>:<circle key={i} cx={mid(i)} cy={y(n)} r="6" className={s.partner}/>)}
      </g>)}
      <text x="226" y="290" textAnchor="middle">{a===1?"Minutes":"Grams"}</text>
    </svg>
    <p>{r.x-r.width/2} to under {r.x+r.width/2} · midpoint {r.x}</p>
    <p>Solid {r.y}{d?" · dashed "+r.z:""}</p>
    <button type="button" onClick={()=>change(2,c%5+1)}>Plot next class</button>
    <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Compare groups</button>
    <button type="button" aria-pressed={!!e} onClick={()=>change(4,1-e)}>Show first bars</button>
  </div>;
}
