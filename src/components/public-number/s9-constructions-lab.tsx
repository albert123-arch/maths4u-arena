import type {ActivityProps} from "@/lib/public-activities";
import {compass9,ring9,sweep9,polar9,type PlanPoint9 as P,type Arcs9Model} from "@/lib/public-s9-constructions-tools";
import s from "./curve-plane.module.css";

function swing(o:P,p:P){
  const dx=p[0]-o[0],dy=o[1]-p[1],angle=Math.atan2(dy,dx)*180/Math.PI,r=Math.hypot(dx,dy);
  return "M"+polar9(o,r,angle-12)+"A"+r+" "+r+" 0 0 0 "+polar9(o,r,angle+12);
}
function dot(p:P,name="",dx=0,dy=0){
  return <g key={name||p.join(",")}><circle cx={p[0]} cy={p[1]} r="4" className={s.point}/>
    {name&&<text x={p[0]+dx} y={p[1]+dy} textAnchor="middle">{name}</text>}</g>;
}
export default function Arcs9Lab({model,values:v,change}:ActivityProps<Arcs9Model>){
  if(model==="s9JoinAngles"){
    const {first,second,angle,report}=sweep9(v),o:P=[200,192];
    return <div className={s.lab}>
      <svg viewBox="0 0 400 372" role="img" aria-label={first+" degrees then "+second+" degrees "+(v[2]?"clockwise":"anticlockwise")}>
        <path d={"M"+o+"L"+polar9(o,170,0)} className={s.axis}/>
        <path d={"M"+o+"L"+polar9(o,170,first)} className={s.line}/>
        <path d={"M"+o+"L"+polar9(o,170,angle)} className={s.other}/>
        <path d={"M"+polar9(o,83,0)+"A83 83 0 0 0 "+polar9(o,83,first)} className={s.line}/>
        <path d={"M"+polar9(o,125,first)+"A125 125 0 0 "+v[2]+" "+polar9(o,125,angle)} className={s.span}/>
        {dot(o,"O",-12,21)}
      </svg>
      <p>{first}° anticlockwise, then {second}° {v[2]?"clockwise":"anticlockwise"}</p>
      <button type="button" aria-pressed={!!v[2]} onClick={()=>change(2,1-v[2])}>Turn back</button>
      <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Measure</button>
      {!!v[3]&&<p>{report}</p>}
    </div>;
  }
  const k=v[2],buttons=<>
    <button type="button" disabled={k===1} onClick={()=>change(2,k-1)}>Previous step</button>
    <button type="button" onClick={()=>change(2,k%5+1)}>{k===5?"Start again":"Next step"}</button>
  </>;
  if(model==="s9Inscribe"){
    const {n,centre,circle,marks,vertices,inner,action,report}=ring9(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 396 350" role="img" aria-label={"Step "+k+" for "+n+" sides. "+action}>
        <circle cx={centre[0]} cy={centre[1]} r={circle} className={s.axis}/>
        {k>1&&marks.map((p,i)=><g key={i}>
          {marks.length===6?<path d={swing(p,marks[(i+1)%6])} className={s.guide}/>:<path d={"M"+centre+"L"+p} className={s.guide}/>}
          <circle cx={p[0]} cy={p[1]} r="4" className={s.partner}/>
        </g>)}
        {k>2&&vertices.map((p,i)=><g key={i}>
          <path d={"M"+centre+"L"+p} className={s.grid}/>
          {dot(p)}
        </g>)}
        {k>3&&<polygon points={vertices.join(" ")} className={s.line}/>}
        {k===5&&<><polygon points={inner.join(" ")} className={s.span}/>{inner.map(p=>dot(p))}</>}
        {dot(centre,"O",14,16)}
        {k===1&&dot(vertices[0])}
      </svg>
      <p>Step {k} of 5 · {action}</p>
      {buttons}
      <button type="button" onClick={()=>change(0,v[0]%4+1)}>Next polygon</button>
      {k>=4&&<p>{report}</p>}
    </div>;
  }
  const {o,a,b,c,p,up,down,r,right,action,report}=compass9(v);
  return <div className={s.lab}>
    <svg viewBox="0 0 398 344" role="img" aria-label={"Step "+k+". "+action}>
      <path d={"M"+(right?c:o)+"L"+a} className={s.axis}/>
      {right&&dot(c,"C",-13,16)}
      {k>=2&&<path className={s.guide} d={right?swing(a,up)+swing(c,up)+swing(a,down)+swing(c,down):swing(a,b)+swing(o,b)}/>}
      {k>=3&&<><path d={right?"M"+down+"L"+b:"M"+a+"L"+b+"L"+o} className={s.line}/>
        {right&&<><path className={s.guide} d={swing(o,b)}/><path d={"M"+o+"m0 -11h11v11"} className={s.axis}/></>}
      </>}
      {k>=4&&<><path d={swing(a,p)+swing(b,p)} className={s.span}/>{dot(p,"P",17,-9)}</>}
      {k>=5&&<path d={"M"+o+"L"+p} className={s.other}/>}
      {dot(o,"O",-12,23)}{dot(a,"A",11,21)}
      {k>=(right?3:2)&&dot(b,"B",-12,-12)}
      <text x={o[0]+r/2} y={o[1]+45} textAnchor="middle">{v[1]} mm</text>
    </svg>
    <p>Step {k} of 5 · {action}</p>
    {buttons}
    {k===5&&<p>{report}</p>}
  </div>;
}
