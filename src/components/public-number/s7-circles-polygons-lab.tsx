import type {ActivityProps} from "@/lib/public-activities";
import {chordWalk,regularFacts,rimPoints,type CirclesPolygonsModel} from "@/lib/public-s7-circles-polygons-tools";
import s from "./curve-plane.module.css";

export default function CirclesPolygonsLab({model,values:v,change}:ActivityProps<CirclesPolygonsModel>){
  const [n,b,c,d]=v;
  const pts=rimPoints(n,101);
  if(model==="s7CircleSteps"){
    const labels=rimPoints(n,126),{done,count,path,valid}=chordWalk(v);
    return <div className={s.lab}>
      <svg viewBox="-158 -148 316 296" role="img" aria-label={n+" equally spaced points clockwise from 0. "+(valid?"Visit "+path.join(", "):"Step too large")}>
        <circle r="101" className={s.axis}/>
        {!!d&&pts.map(([x,y],i)=><path key={i} d={"M0 0L"+x+" "+y} className={s.guide}/>)}
        {valid&&done>0&&<polyline points={path.map(i=>pts[i].join(",")).join(" ")} className={s.line}/>}
        {pts.map(([x,y],i)=><g key={i}>
          <circle cx={x} cy={y} r={valid&&path[done]===i?7:4} className={valid&&path[done]===i?s.point:s.dot}/>
          <text x={labels[i][0]} y={labels[i][1]+6} textAnchor="middle">{i}</text>
        </g>)}
        <circle r="4" fill="currentColor"/>
      </svg>
      <p>{valid?path.join(" → "):"Choose a smaller step."}</p>
      <button type="button" disabled={!valid} onClick={()=>change(2,done===count?0:done+1)}>{done===count?"Start again":"Draw next chord"}</button>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide radii":"Show radii"}</button>
    </div>;
  }
  const {parallel}=regularFacts(n);
  const side=(i:number)=>"M"+pts[i].join(" ")+"L"+pts[(i+1)%n].join(" ");
  return <div className={s.lab}>
    <svg viewBox="-140 -134 280 268" role="img" aria-label={"Regular polygon of "+n+" sides. "+(b?n+" mirror lines. ":"")+(c?parallel?"Opposite parallel side marked.":"No parallel side.":"")}>
      <polygon points={pts.map(p=>p.join(",")).join(" ")} className={s.axis}/>
      <path d={side(0)} className={s.line} style={{strokeWidth:6}}/>
      {!!c&&!!parallel&&<path d={side(parallel)} className={s.span} style={{strokeWidth:6}}/>}
      {!!b&&pts.map((_,i)=><path key={i} transform={"rotate("+(180*i/n)+")"} d="M0 -118V118" className={s.guide}/>)}
      <circle r="3" fill="currentColor"/>
    </svg>
    {!!c&&<p>{parallel?"The two thick sides are parallel.":"No parallel partner for this side."}</p>}
    <button type="button" onClick={()=>change(1,1-b)}>{b?"Hide mirrors":"Show mirrors"}</button>
    <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide comparison":"Find parallel side"}</button>
  </div>;
}
