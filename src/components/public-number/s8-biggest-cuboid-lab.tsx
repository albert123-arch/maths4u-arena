import type {ActivityProps} from "@/lib/public-activities";
import {boxTrial8,boxContest8,type BiggestCuboid8Model} from "@/lib/public-s8-biggest-cuboid-tools";
import {boxMesh} from "@/lib/public-solid-view";
import {SolidTurn} from "./solid-turn";
import s from "./curve-plane.module.css";

export default function BiggestCuboid8Lab({model,values:v,change}:ActivityProps<BiggestCuboid8Model>){
  const [n,a,b,c,turn,show,table]=v;
  const {area,pieces}=boxTrial8(v),step=290/n;
  const rows=table?boxContest8(n,a):[];
  const missing=area>n*n?"Too little card for six faces.":"Enough area, but no grid layout.";
  return <div className={s.lab}>
    <p>Box {a} × {b} × {c} · sheet {n} × {n}</p>
    <SolidTurn label={"Cuboid with edges "+a+", "+b+", "+c} turn={turn} rotate={x=>change(4,x)} mesh={boxMesh(a,c,b)}/>
    <button type="button" aria-pressed={!!show} onClick={()=>change(5,1-show)}>{show?"Hide cuts":"Show cuts"}</button>
    <svg role="img" viewBox="0 0 350 325" aria-label={n+" by "+n+" sheet. "+(show?pieces?.map(p=>p.w+" by "+p.h+" at "+p.x+", "+p.y).join(". ")??missing:"Draw a plan before revealing the cuts.")}>
      <g transform="translate(30 18)">
        {Array.from({length:n+1},(_,i)=><path key={i} d={"M0 "+i*step+"h290M"+i*step+" 0v290"} className={s.grid}/>)}
        <rect width="290" height="290" className={s.axis}/>
        {!!show&&pieces?.map(({x,y,w,h},i)=><g key={i} transform={"translate("+x*step+" "+y*step+")"}>
          <rect width={w*step} height={h*step} stroke="currentColor" strokeWidth="2" fill={["var(--jade)","var(--copper)","currentColor"][Math.floor(i/2)]} fillOpacity=".25"/>
          <text textAnchor="middle" transform={"translate("+w*step/2+" "+h*step/2+") rotate("+(h>w?-90:0)+")"} y="5" style={{fontSize:Math.min(17,Math.max(w,h)*step/3.7)}}>{w}×{h}</text>
        </g>)}
      </g>
    </svg>
    <p aria-live="polite">{!show?"Plan six pieces on the unit grid.":pieces?"Six pieces fit. Empty squares are offcuts.":missing}</p>
    {model==="s8BoxContest"&&<>
      <button type="button" aria-pressed={!!table} onClick={()=>change(6,1-table)}>Compare designs</button>
      {!!table&&(rows.length?<table>
        <caption>Shortest edge {a} · sheet side {n}</caption>
        <thead><tr>{["b","c","Area","Volume","Fits"].map(x=><th key={x} scope="col">{x}</th>)}</tr></thead>
        <tbody>{rows.map(r=><tr key={r.b+"-"+r.c}><td>{r.b}</td><td>{r.c}</td><td>{r.area}</td><td>{r.v}</td><td>{r.fit?"Yes":"No"}</td></tr>)}</tbody>
      </table>:<p>No design with this shortest edge passes the area test.</p>)}
    </>}
  </div>;
}
