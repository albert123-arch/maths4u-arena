import type {ActivityProps} from "@/lib/public-activities";
import {skin9,shelter9,compareCylinders9,neatArea9 as fmt,type PrismArea9Model} from "@/lib/public-s9-surface-area-of-a-prism-tools";
import {camera,projectSolid,type Point3} from "@/lib/public-solid-view";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

function Skin({item,angle,centre=260,scale,flat=false}:{item:ReturnType<typeof skin9>;angle:number;centre?:number;scale?:number;flat?:boolean}){
  const view=camera(angle,flat?0:21);
  const {caps,strip}=item;
  const points=[...strip,...caps].flat().map(view);
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const x=(Math.max(...xs)+Math.min(...xs))/2,y=(Math.max(...ys)+Math.min(...ys))/2;
  const k=scale??Math.min(458/(Math.max(...xs)-Math.min(...xs)),223/(Math.max(...ys)-Math.min(...ys)));
  const pt=(p:Point3)=>{const [u,w]=view(p);return (centre+k*(u-x))+","+(124-k*(w-y))};
  return <>
    {strip[0].slice(1).map((q,i)=><polygon key={i} points={[strip[0][i],q,strip[1][i+1],strip[1][i]].map(pt).join(" ")} fill="var(--jade)" fillOpacity=".34"/>)}
    {strip.map((rim,i)=><polyline key={i} points={rim.map(pt).join(" ")} className={s.axis}/>)}
    {[0,16,32,48,64].map(i=><path key={i} className={i===0||i===64?s.span:s.grid} d={"M"+pt(strip[0][i])+"L"+pt(strip[1][i])}/>)}
    {caps.map((ring,i)=><polygon key={i} points={ring.map(pt).join(" ")} stroke="currentColor" fill="var(--copper)" fillOpacity=".4" strokeWidth="2"/>)}
  </>;
}

export default function PrismArea9Lab({model,values:v,change}:ActivityProps<PrismArea9Model>){
  const [a,b,c,d,e,f,g,h]=v;
  if(model==="s9CylinderSkin"){
    const skin=skin9(v);
    return <div className={s.lab}>
      <p>Radius {a} · height {b} · {c} circular {c===1?"end":"ends"}</p>
      <TurnStage turn={e} rotate={n=>change(4,n)} label={"Cylinder with "+c+" discs. Sheet unrolled "+d+" percent"}>
        <Skin item={skin} angle={e} flat={d===100}/>
      </TurnStage>
      <button type="button" onClick={()=>change(3,d===100?0:100)}>{d===100?"Roll up":"Unroll fully"}</button>
      <button type="button" onClick={()=>change(4,0)}>Face the net</button>
      <button type="button" onClick={()=>change(2,(c+1)%3)}>Change ends</button>
      <button type="button" aria-pressed={!!f} onClick={()=>change(5,1-f)}>Show areas</button>
      <p>Strip width {2*a}π · height {b}</p>
      {!!f&&<p>Curved area {skin.wrap}π · selected area {skin.area}π</p>}
    </div>;
  }
  if(model==="s9CylinderPair"){
    const r=compareCylinders9(v),k=210/Math.max(Math.hypot(2*a,b),Math.hypot(2*c,r.height));
    return <div className={s.lab}>
      <p>Radius and height · A ({a}, {b}) · B ({c}, {fmt(r.height)})</p>
      <TurnStage turn={f} rotate={n=>change(5,n)} label={"Two closed cylinders at the same scale. Volumes "+r.volume+"π and "+r.other+"π"}>
        <Skin item={skin9([a,b,2,0])} angle={f} centre={134} scale={k}/>
        <Skin item={skin9([c,r.height,2,0])} angle={f} centre={386} scale={k}/>
        <text x="134" y="254" textAnchor="middle">A</text><text x="386" y="254" textAnchor="middle">B</text>
      </TurnStage>
      <p>Volumes {r.volume}π and {r.other}π</p>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Match volumes</button>
      <button type="button" aria-pressed={!!g} onClick={()=>change(6,1-g)}>Show areas</button>
      {!!g&&<p>Closed areas {r.area}π and {fmt(r.second)}π</p>}
    </div>;
  }
  const r=shelter9(v),view=projectSolid(r.mesh,g,21);
  return <div className={s.lab}>
    <p>Width {a} · rise {fmt(r.h)} · length {c}</p>
    <TurnStage turn={g} rotate={n=>change(6,n)} label={"Triangular shelter. Two roof panels, "+e+" triangular ends and "+(d?"a floor":"no floor")}>
      {r.mesh.faces.map((ids,i)=>{
        const active=i<2?i<e:i!==2||!!d;
        return <polygon key={i} points={ids.map(j=>view.point(r.mesh.points[j])).join(" ")} stroke="currentColor" strokeWidth="2" strokeDasharray={active?"":"5 5"} fill={active?i<2?"var(--copper)":"var(--jade)":"none"} fillOpacity=".34"/>;
      })}
    </TurnStage>
    <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Include floor</button>
    <button type="button" onClick={()=>change(4,(e+1)%3)}>Change end panels</button>
    <button type="button" aria-pressed={!!f} onClick={()=>change(5,1-f)}>Equilateral</button>
    <button type="button" aria-pressed={!!h} onClick={()=>change(7,1-h)}>Show calculation</button>
    <p>Two slopes · {d?"floor included":"no floor"} · ends {e}</p>
    {!!h&&<p>Slant ≈ {fmt(r.slant)} · roof ≈ {fmt(r.roof)} · fabric ≈ {fmt(r.area)}</p>}
  </div>;
}
