import type {ActivityProps} from "@/lib/public-activities";
import {pendant9,mirrorNames9,type Pendants9Model} from "@/lib/public-s9-pendant-design-and-plane-symmetry-tools";
import {projectSolid,type Point3} from "@/lib/public-solid-view";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

function CuttingPlan({p,d}:{p:ReturnType<typeof pendant9>;d:number}){
  const left=Math.min(...p.net.map(q=>q[0])),h=Math.max(...p.net.map(q=>q[1]));
  const k=Math.min(490/(p.perimeter-left),224/(2*h+d)),cx=260-k*(p.perimeter+left)/2;
  return <svg role="img" aria-label={p.name+". Net with two ends and "+p.sides.length+" rectangles of height "+d+" mm"} viewBox="0 0 520 264">
    {[-1,1].map(sign=><polygon key={sign} points={p.net.map(([x,y])=>(cx+x*k)+","+(132+sign*(y+d/2)*k)).join(" ")} stroke="currentColor" fill="var(--copper)" fillOpacity=".3" strokeWidth="2"/>)}
    {p.sides.map((w,i)=>{
      const x=cx+k*p.sides.slice(0,i).reduce((a,b)=>a+b,0);
      return <g key={i}>
        <rect x={x} y={132-d*k/2} width={w*k} height={d*k} fill="var(--jade)" fillOpacity=".35" stroke="currentColor" strokeWidth="1.5"/>
        <text x={x+w*k/2} y={132+d*k/2+20} textAnchor="middle">{i?w:""}</text>
      </g>;
    })}
    <text x="260" y="258" textAnchor="middle">First fold · {p.sides[0]} mm</text>
  </svg>;
}
export default function Pendants9Lab({values:v,change}:ActivityProps<Pendants9Model>){
  const [design,scale,d,turn,choice,check,open,measure]=v,p=pendant9(v);
  const view=projectSolid({points:[...p.rings.flat(),...p.plane,...p.misses],faces:[]},turn,17);
  const path=(polygon:Point3[])=>polygon.map(view.point).join(" ");
  return <div className={s.lab}>
    <p>{p.name} · scale {scale} · thickness {d} mm</p>
    {open?<CuttingPlan p={p} d={d}/>:<TurnStage label={p.name+". Mirror candidate. "+mirrorNames9[choice]} turn={turn} rotate={x=>change(3,x)}>
      {p.rings.map((r,i)=><polygon key={i} points={path(r)} fill="var(--jade)" fillOpacity=".23" stroke="currentColor" strokeWidth="2"/>)}
      {p.rings[0].map((q,i)=><path key={i} className={s.axis} d={"M"+view.point(q)+"L"+view.point(p.rings[1][i])}/>)}
      <polygon points={path(p.plane)} stroke="var(--copper)" strokeWidth="2" strokeDasharray="7 3" fill="var(--copper)" fillOpacity=".22"/>
      {!!check&&p.misses.map((q,i)=><circle key={i} className={s.point} r="4" transform={"translate("+view.point(q)+")"}/>)}
    </TurnStage>}
    <button type="button" onClick={()=>change(0,design%6+1)}>Next design</button>
    <button type="button" aria-pressed={!!open} onClick={()=>change(6,1-open)}>{open?"Fold solid":"Open net"}</button>
    <button type="button" aria-pressed={!!measure} onClick={()=>change(7,1-measure)}>Measure</button>
    {open?<p>Strip widths in mm · {p.sides.join(" + ")}</p>:<>
      <p>Mirror plane · {mirrorNames9[choice]}</p>
      <button type="button" onClick={()=>change(4,(choice+1)%5)}>Next plane</button>
      <button type="button" aria-pressed={!!check} onClick={()=>change(5,1-check)}>Test reflection</button>
      {!!check&&<p aria-live="polite">{p.misses.length?"No match · dots mark "+p.misses.length+" unmatched reflected vertices.":"Mirror match · vertices and edges coincide."}</p>}
    </>}
    {!!measure&&<p>End {p.face} mm² · perimeter {p.perimeter} mm · volume {p.volume} mm³ · paint {p.paint} mm²</p>}
  </div>;
}
