import type {ActivityProps} from "@/lib/public-activities";
import {areaTarget8,trapezium8,type AreaTrapezium8Model} from "@/lib/public-s8-the-area-of-a-parallelogram-and-a-trapezium-tools";
import s from "./curve-plane.module.css";

export default function AreaTrapezium8Lab({model,values:v,change}:ActivityProps<AreaTrapezium8Model>){
  const shear=model==="s8SlideTriangle",target=model==="s8TargetArea";
  const [b,a,h]=shear?[v[0],v[0],v[1]]:v;
  const mode=target||shear?0:v[4],pair=mode===2;
  const d=shear?v[2]*b/100:(b-a)*(target ? .5 : v[3]/100);
  const left=Math.min(0,d),right=pair?b+a+Math.max(0,d):Math.max(b,d+a);
  const {mean}=trapezium8([b,a,h]),goal=target?areaTarget8(v).missing:h;
  const u=Math.min(346/(right-left),178/Math.max(h,goal));
  const x=246-(left+right)*u/2,y=219-h*u;
  const origin=x+d*u,end=origin+a*u,base=x+b*u,level=219-goal*u;
  const pts=(...points:number[][])=>points.map(p=>p.join(",")).join(" ");
  const shape=pts([x,219],[base,219],[end,y],[origin,y]);
  const name=shear?"Parallelogram":a===b?"Equal parallel sides":"Trapezium";
  const centre=(x+base+origin+end)/4;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 460 267" aria-label={name+" with parallel sides "+a+" and "+b+", height "+h+(pair?", joined to a rotated copy":"")}>
      <path d={"M"+origin+" "+y+"H60V219H"+x} className={s.guide}/>
      <path d="M60 209h10v10" className={s.axis}/>
      <text x="52" y={(219+y)/2+6} textAnchor="end">{h}</text>
      <polygon points={shape} className={s.guide}/>
      <polygon points={shear?pts([origin,219],[base,219],[end,y],[origin,y]):shape} fill="var(--jade)" stroke="var(--jade)" strokeWidth="2" fillOpacity=".25"/>
      {shear&&<polygon points={pts([x,219],[origin,219],[origin,y])} transform={"translate("+b*u*v[3]/100+" 0)"} fill="var(--copper)" stroke="var(--copper)" strokeWidth="2" fillOpacity=".65"/>}
      {mode===1&&[Math.max(x,origin),Math.min(base,end)].map((p,i)=><line key={i} x1={p} x2={p} y1={y} y2="219" className={s.guide}/>)}
      {pair&&<polygon points={pts([base,219],[base+a*u,219],[end+b*u,y],[end,y])} fill="var(--copper)" fillOpacity=".27" stroke="var(--copper)" strokeWidth="2"/>}
      {target&&<path d={"M67 "+level+"H433"} className={s.other}/>}
      {(mode===3||(target&&!!v[4]))&&<rect x={centre-mean*u/2} y={level} width={mean*u} height={219-level} className={s.span}/>}
      <text x={(origin+end+(pair?b*u:0))/2} y={y-12} textAnchor="middle">{pair?a+" + "+b:a}</text>
      <text x={(x+base+(pair?a*u:0))/2} y="246" textAnchor="middle">{pair?b+" + "+a:b}</text>
    </svg>
    {shear?<button type="button" onClick={()=>change(3,v[3]===100?0:100)}>{v[3]===100?"Return triangle":"Slide triangle"}</button>
      :target?<><p>Target area {v[3]} · current area {mean*h}</p>
        <button type="button" aria-pressed={!!v[4]} onClick={()=>change(4,1-v[4])}>Target rectangle</button></>
      :["Single shape","Split","Join copy","Mean width"].map((label,i)=><button key={i} type="button" aria-pressed={mode===i} onClick={()=>change(4,i)}>{label}</button>)}
    {mode===3&&<p>Rectangle width {mean} · height {h}</p>}
  </div>;
}
