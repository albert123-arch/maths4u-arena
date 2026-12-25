import type {ActivityProps} from "@/lib/public-activities";
import {roomGroups8,rooms8,type DataDisplays8Model} from "@/lib/public-s8-representing-data-tools";
import s from "./curve-plane.module.css";

export default function DataDisplays8Lab({model,values:v,change}:ActivityProps<DataDisplays8Model>){
  const [a,b,c,d]=v;
  if(model==="s8RoomGroups"){
    const {groups,both,area,people,neither}=roomGroups8(v);
    const cell=(i:number)=>d?groups[i].join(", ")||"—":groups[i].length;
    return <div className={s.lab}>
      <p>A · at least {a} m² · B · at least {b} visitors</p>
      <svg role="img" viewBox="0 0 440 260" aria-label={"Twenty rooms. A only "+area+", both "+both+", B only "+people+", neither "+neither}>
        <rect x="14" y="12" width="412" height="236" className={s.axis}/>
        <circle cx="155" cy="127" r="97" fill="var(--jade)" fillOpacity=".2" stroke="var(--jade)" strokeWidth="3"/>
        <circle cx="285" cy="127" r="97" fill="var(--copper)" fillOpacity=".2" stroke="var(--copper)" strokeWidth="3"/>
        <text x="70" y="53">A</text><text x="352" y="53">B</text>
        {[area,both,people].map((n,i)=><text key={i} x={125+i*95} y="134" textAnchor="middle">{n}</text>)}
        <text x="365" y="229">Out {neither}</text>
      </svg>
      <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Two-way table</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Room numbers</button>
      {(!!c||!!d)&&<table>
        <caption>{d?"Room numbers by group":"Room counts"}</caption>
        <thead><tr><th>Area</th><th>In B</th><th>Outside B</th></tr></thead>
        <tbody>
          <tr><th scope="row">In A</th><td>{cell(0)}</td><td>{cell(1)}</td></tr>
          <tr><th scope="row">Outside A</th><td>{cell(2)}</td><td>{cell(3)}</td></tr>
        </tbody>
      </table>}
    </div>;
  }
  const data=d?rooms8.slice(0,-1):rooms8,n=Math.min(a,data.length),[x,y]=data[n-1],px=(z:number)=>50+3.6*z,py=(z:number)=>251-4*z;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 450 325" aria-label={"Area in square metres and visitors in room order. "+data.map(([x,y])=>x+" and "+y).join(". ")}>
      <text x="50" y="26">Visitors</text>
      {[0,1,2,3,4,5].map(i=><g key={i}>
        <path d={"M50 "+py(10*i)+"h360M"+px(20*i)+" 51v200"} className={s.grid}/>
        <text x={px(20*i)} y="277" textAnchor="middle">{20*i}</text>
        <text x="42" y={py(10*i)+5} textAnchor="end">{10*i}</text>
      </g>)}
      <path d="M50 51V251H410" className={s.axis}/>
      <text x="224" y="311" textAnchor="middle">Floor area (m²)</text>
      {!!b&&<path d={"M50 "+py(y)+"H"+px(x)+"V251"} className={s.guide}/>}
      {data.map(([u,w],i)=><circle key={i} cx={px(u)} cy={py(w)} r={i===n-1?7:5} className={i===n-1?s.point:s.partner}/>)}
    </svg>
    <p>Room {n}{b?" · "+x+" m² · "+y+" visitors":""}</p>
    <button type="button" aria-pressed={!!b} onClick={()=>change(1,1-b)}>Coordinates</button>
    <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Records</button>
    <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>First 19 only</button>
    {!!c&&<table>
      <caption>Exhibition rooms · first hour</caption>
      <thead><tr><th>Room</th><th>Area (m²)</th><th>Visitors</th></tr></thead>
      <tbody>{data.map(([x,y],i)=><tr key={i}><th scope="row">{i+1}</th><td>{x}</td><td>{y}</td></tr>)}</tbody>
    </table>}
  </div>;
}
