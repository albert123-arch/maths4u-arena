import type {PolarSketch,XY} from "@/lib/public-fp1-polar";
import {copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

function Turn({angle}:{angle:number}){
  const n=Math.max(4,Math.ceil(36*Math.abs(angle)));
  const arc=Array.from({length:n+1},(_,i)=>{
    const t=i*angle/n;
    return [220+30*Math.cos(t),178-30*Math.sin(t)];
  });
  const [x,y]=arc[n];
  return <g data-turn={angle}>
    <polyline points={arc.map(v=>v.join(",")).join(" ")} fill="none" stroke={copper} strokeWidth="2.5"/>
    <path d="M0 0L-8 -4V4Z" fill={copper} transform={"translate("+x+" "+y+") rotate("+(-angle*180/Math.PI-Math.sign(angle)*90)+")"}/>
  </g>;
}
export function PolarPlot({p}:{p:PolarSketch}){
  const scale=24/p.unit,X=(x:number)=>220+scale*x,Y=(y:number)=>178-scale*y;
  const coords=(points:XY[])=>points.map(([x,y])=>X(x).toFixed(3)+","+Y(y).toFixed(3)).join(" ");
  const [x,y]=p.focus,angle=p.direction;
  return <>
    {[1,2,3,4,5].map(n=><circle key={n} cx="220" cy="178" r={24*n} className={s.grid}/>)}
    {[1,2,3,4,5].map(n=><path key={n} className={s.grid} d="M100 178H340" transform={"rotate("+(30*n)+" 220 178)"}/>)}
    {p.regions?.map((q,n)=><polygon key={n} data-polar-region={n} points={coords(q)} fill={jade} fillOpacity=".2"/>)}
    <path d="M72 178H368l-9 -5m9 5l-9 5M220 306V48l-5 9m5 -9l5 9" className={s.axis}/>
    <text x="389" y="184">x</text><text x="239" y="51">y</text>
    <text x="220" y="326">Ring spacing {p.unit}</text>
    {p.guides?.map((q,n)=><polyline key={n} data-polar-guide={n} points={coords(q)} className={s.guide}/>)}
    {p.secondary?.map((q,n)=><polyline key={n} data-polar-other={n} points={coords(q)} className={s.other}/>)}
    {p.tracks?.map((q,n)=><polyline key={n} data-polar-curve={n} points={coords(q)} className={s.line}/>)}
    {p.projections&&<path data-components="true" className={s.guide} d={"M"+X(x)+" 178V"+Y(y)+"H220"}/>}
    {angle!==null&&<>
      <path data-radius="true" stroke={jade} strokeWidth="3" d={"M220 178L"+X(x)+" "+Y(y)}/>
      {angle!==0&&p.arc!==false&&<Turn angle={angle}/>}
    </>}
    <circle cx="220" cy="178" r="3.5" fill="currentColor"/>
    {p.marks?.map(([u,v],n)=><circle key={n} data-polar-mark={n} cx={X(u)} cy={Y(v)} r="6" className={s.point}/>)}
    {p.holes?.map(([u,v],n)=><circle key={n} data-polar-open={n} cx={X(u)} cy={Y(v)} r="6"
      fill="var(--page)" stroke={copper} strokeWidth="3"/>)}
    <circle data-polar-focus="true" cx={X(x)} cy={Y(y)} r="7" className={s.partner}/>
  </>;
}
