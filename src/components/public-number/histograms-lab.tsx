import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {boundaries,histogram,portion,tidy,type HistogramsModel} from "@/lib/public-histograms-tools";
import s from "./curve-plane.module.css";

function RoundWindow({v}:{v:number[]}){
  const {left,right,step,last}=boundaries(v);
  return <>
    <p>Recorded {v[0]} to {last} · step {step}</p>
    <svg viewBox="0 0 420 154" role="img" aria-label={"Class from "+v[0]+" to "+last+" in steps of "+step}>
      <rect x="48" y="51" width="324" height="38" fill="var(--jade)" fillOpacity=".19"/>
      <path className={s.axis} d="M12 70H408"/>
      {Array.from({length:v[1]},(_,i)=><circle className={s.dot} key={i} cx={48+324*(i+0.5)/v[1]} cy="70" r="6"/>)}
      <text x="210" y="28" textAnchor="middle">{v[1]} possible recorded {v[1]===1?"value":"values"}</text>
      {!!v[3]&&<>
        <circle cx="48" cy="70" r="7" fill="var(--copper)"/>
        <circle cx="372" cy="70" r="6" fill="var(--page)" stroke="var(--copper)" strokeWidth="3"/>
        <text x="48" y="116" textAnchor="middle">{left}</text>
        <text x="372" y="116" textAnchor="middle">{right}</text>
      </>}
    </svg>
    {!!v[3]&&<p>Include {left} · exclude {right}</p>}
  </>;
}
export default function HistogramsLab({model,values:v,change}:ActivityProps<HistogramsModel>){
  const [id,j,h,reveal]=v;
  const toggle=(i:number,label:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{label}</button>;
  if(model==="hgRound")return <div className={s.lab}><RoundWindow v={v}/>{toggle(3,"Show limits")}</div>;
  const area=model==="hgArea",build=model==="hgBuild",windowed=model==="hgWindow",trap=model==="hgBars"&&!!h;
  const data=area?null:histogram(id),part=windowed?portion(v):null;
  const edges=data?.edges??[0,j,j+h],letters="ABCD";
  const rows=data?.rows??[j,h].map((width,i)=>({a:edges[i],b:edges[i+1],f:id,d:id/width,width}));
  const heights=rows.map((r,i)=>build&&i===j-1?h:trap?r.f:r.d);
  const scale=build?8:4*Math.ceil(Math.max(...heights)/4);
  const x=(n:number)=>53+350*(n-edges[0])/(edges.at(-1)!-edges[0]),y=(n:number)=>240-192*n/scale;
  const vertical=trap?"Trial · frequency as height":"Frequency density";
  function move(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix||!build)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    change(2,Math.min(8,Math.max(0,Math.round((240-p.y)*10/24)/10)));
  }
  return <div className={s.lab}>
    {area&&<p>Each bar represents {id} observations.</p>}
    {part&&<p aria-live="polite">Window {tidy(part.left)} to {tidy(part.right)}</p>}
    <svg viewBox="0 0 435 312" style={build?{touchAction:"none",cursor:"crosshair"}:undefined}
      role="img" aria-label={(data?.name??"Equal frequencies")+". "+vertical+". "+heights.map((d,i)=>letters[i]+" "+tidy(d)).join(", ")}
      onPointerDown={e=>{if(build&&e.isPrimary){e.currentTarget.setPointerCapture(e.pointerId);move(e);}}}
      onPointerMove={e=>{if(build&&e.currentTarget.hasPointerCapture(e.pointerId))move(e);}}>
      <text x="220" y="25" textAnchor="middle">{vertical}</text>
      {Array.from({length:5},(_,i)=><g key={i}>
        <path className={s.grid} d={"M53 "+y(i*scale/4)+"H403"}/>
        <text x="43" textAnchor="end" y={y(i*scale/4)+6}>{i*scale/4}</text>
      </g>)}
      {rows.map((r,i)=>{
        const focus=!area&&!part&&i===j-1,slice=part?.slices[i];
        return <g key={i}>
          <rect x={x(r.a)} y={y(heights[i])} width={x(r.b)-x(r.a)} height={240-y(heights[i])}
            fill={focus?"var(--copper)":"var(--jade)"} fillOpacity=".23" stroke="currentColor" strokeWidth="1.6"/>
          {slice&&slice.count>0&&<rect x={x(slice.from)} y={y(r.d)} width={x(slice.to)-x(slice.from)} height={240-y(r.d)} fill="var(--copper)" fillOpacity=".53"/>}
          {build&&focus&&!!reveal&&<line x1={x(r.a)} x2={x(r.b)} y1={y(r.d)} y2={y(r.d)} className={s.other}/>}
          <text x={x((r.a+r.b)/2)} y={heights[i]<scale/6?y(heights[i])-6:231} textAnchor="middle">{letters[i]}</text>
        </g>;
      })}
      {part&&[part.left,part.right].map((u,i)=><line key={i} className={s.guide} x1={x(u)} x2={x(u)} y1="48" y2="240"/>)}
      <path className={s.axis} d="M53 48V240H403"/>
      {edges.map(a=><text key={a} x={x(a)} y="264" textAnchor="middle">{a}</text>)}
      <text x="220" y="299" textAnchor="middle">{data?.name??"Class boundary"}</text>
    </svg>
    {build&&<p>Tap or drag to draw bar {letters[j-1]}.</p>}
    {!area&&!part&&rows.map((_,i)=><button type="button" key={i} aria-pressed={j===i+1} onClick={()=>change(1,i+1)}>{letters[i]}</button>)}
    {model==="hgBars"&&<>{toggle(2,"Use counts as heights")}{toggle(3,"Complete table")}</>}
    {build&&toggle(3,"Reveal target")}
    {part&&toggle(3,"Show contributions")}
    {trap&&<p>Compare the trial areas with the frequencies. Return to density to correct the scale.</p>}
    <table>
      <caption>{area?"Fixed count":data?.name+" · lower boundary included"}</caption>
      <thead><tr><th scope="col">Bar</th><th scope="col">Width</th><th scope="col">Count</th><th scope="col">{part?"Inside":"Height"}</th></tr></thead>
      <tbody>{rows.map((r,i)=><tr key={i}>
        <th scope="row">{letters[i]}</th><td>{r.width}</td><td>{r.f}</td>
        <td>{part?reveal?tidy(part.slices[i].count):"?":model==="hgBars"&&!reveal?"?":tidy(heights[i])}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}
