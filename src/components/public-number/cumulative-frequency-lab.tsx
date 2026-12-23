import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {compareRoutes,curveInterval,distribution,type CumulativeModel} from "@/lib/public-cumulative-frequency-tools";
import {tidy} from "@/lib/public-histograms-tools";
import s from "./curve-plane.module.css";

export default function CumulativeLab({model,values:v,change}:ActivityProps<CumulativeModel>){
  const [id,k,h]=v,plot=model==="cfPlot",rank=model==="cfRank",spread=model==="cfSpread";
  const pair=model==="cfCompare"?compareRoutes(v):null,band=model==="cfBetween"?curveInterval(v):null;
  const d=pair?.a??distribution(id),other=pair?.b,percent=!!(pair&&h),interactive=plot||rank;
  const show=pair||!!v.at(-1),total=percent?100:plot?120:Math.max(d.n,other?.n??0);
  const x=(a:number)=>54+350*(a-d.low)/(d.high-d.low),y=(f:number)=>266-222*f/total;
  const level=(r:typeof d,f:number)=>percent?100*f/r.n:f;
  const points=(r:typeof d)=>r.edges.map((u,i)=>x(u)+","+y(level(r,plot&&i===k?h:r.cum[i]))).join(" ");
  const guide=(u:number,f:number,alt=false)=><path className={alt?s.other:s.guide} d={"M54 "+y(f)+"H"+x(u)+"V266"}/>;
  const toggle=(i:number,label:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{label}</button>;
  function setPoint(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m||!interactive)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()),f=Math.min(1,Math.max(0,(266-p.y)/222));
    change(plot?2:1,plot?Math.round(f*120):Math.round(f*200)/2);
  }
  const description=d.name+" · "+(percent?"cumulative percentage":"cumulative frequency")+
    (plot?" · trial "+h+" at "+d.edges[k]:"")+(other?" compared with "+other.name:"");
  return <div className={s.lab}>
    {other&&<p>Solid · {d.name} · {d.n}<br/>Dashed · {other.name} · {other.n}</p>}
    {plot&&<p>Tap to set the total below {d.edges[k]}.</p>}
    {rank&&<p>Tap a height to read across and down.</p>}
    <svg viewBox="0 0 440 342" role="img" aria-label={description}
      style={interactive?{touchAction:"none",cursor:"crosshair"}:undefined}
      onPointerDown={e=>{if(interactive&&e.isPrimary){e.currentTarget.setPointerCapture(e.pointerId);setPoint(e);}}}
      onPointerMove={e=>{if(interactive&&e.currentTarget.hasPointerCapture(e.pointerId))setPoint(e);}}>
      <text x="54" y="24">{percent?"Cumulative percentage":"Cumulative frequency"}</text>
      {[0,.25,.5,.75,1].map(p=><g key={p}>
        <path className={s.grid} d={"M54 "+y(p*total)+"H404"}/>
        <text x="47" y={y(p*total)+5} textAnchor="end">{p*total}</text>
      </g>)}
      {d.edges.map(u=><g key={u}>
        <path className={s.grid} d={"M"+x(u)+" 44V266"}/>
        <text x={x(u)} y="290" textAnchor="middle">{u}</text>
      </g>)}
      <path className={s.axis} d="M54 44V266H404"/>
      <text x="230" y="329" textAnchor="middle">{other?"Journey time (min)":d.name}</text>
      {band&&<rect x={x(band.lo)} y="44" width={x(band.hi)-x(band.lo)} height="222" fill="var(--jade)" opacity=".12"/>}
      <polyline className={s.line} points={points(d)}/>
      {d.edges.map((u,i)=><circle key={u} className={plot&&i===k?s.point:s.partner} cx={x(u)} cy={y(level(d,plot&&i===k?h:d.cum[i]))} r={plot&&i===k?7:4.5}/>)}
      {plot&&show&&<circle cx={x(d.edges[k])} cy={y(d.cum[k])} r="10" fill="none" stroke="currentColor" strokeWidth="2"/>}
      {band&&<>{guide(band.lo,band.f)}{guide(band.hi,band.g,true)}</>}
      {rank&&guide(d.value(k),d.n*k/100)}
      {spread&&!!k&&guide(d.median,d.n/2,true)}
      {spread&&!!h&&<>{guide(d.q1,d.n/4)}{guide(d.q3,3*d.n/4)}
        <path className={s.span} d={"M"+x(d.q1)+" 302v5H"+x(d.q3)+"v-5"}/></>}
      {pair&&other&&<>
        <polyline className={s.other} points={points(other)}/>
        {guide(pair.first,level(d,d.n*k/100))}
        {guide(pair.second,level(other,other.n*k/100),true)}
      </>}
    </svg>
    {band&&<p>Lower {tidy(band.lo)} · upper {tidy(band.hi)}</p>}
    {(rank||pair)&&[25,50,75].map(p=><button key={p} type="button" aria-pressed={p===k} onClick={()=>change(1,p)}>{p}%</button>)}
    {spread&&<>{toggle(1,"Show median")}{toggle(2,"Show quartiles")}</>}
    {pair?toggle(2,"Use percentages"):toggle(v.length-1,"Show totals")}
    <table>
      <caption>{other?"Cumulative "+(percent?"percentages":"counts"):d.name+" · "+d.n+" values"}</caption>
      <thead><tr><th scope="col">Below</th><th scope="col">{other?"A":"Class count"}</th><th scope="col">{other?other.name.split(" ")[1]:"Total"}</th></tr></thead>
      <tbody>{d.edges.map((u,i)=><tr key={u}>
        <th scope="row">{u}</th><td>{other?tidy(level(d,d.cum[i])):d.counts[i-1]??"–"}</td>
        <td>{other?tidy(level(other,other.cum[i])):show?d.cum[i]:plot&&i===k?h+" ?":"?"}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}
