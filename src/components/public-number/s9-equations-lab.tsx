import type {ActivityProps} from "@/lib/public-activities";
import {clear9,radial9,type Divide9Model} from "@/lib/public-s9-equations-tools";
import s from "./curve-plane.module.css";

export default function Divide9Lab({model,values:v,change}:ActivityProps<Divide9Model>){
  const i=v.length-1,show=!!v[i],check=<button type="button" aria-pressed={show} onClick={()=>change(i,1-v[i])}>Check values</button>;
  if(model==="s9SpokeRing"){
    const {points,report}=radial9(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 360 218" role="img" aria-label={v[0]+" equal "+(v[2]?"edges":"spokes")+" of "+v[1]+" cm"}>
        <circle cx="180" cy="108" r="92" className={s.grid}/>
        {points.map(([x,y],j)=>{
          const [a,b]=v[2]?points[(j+1)%points.length]:[180,108];
          return <line key={j} x1={x} y1={y} x2={a} y2={b} className={j===0?s.span:s.line}/>;
        })}
        {v[2]===1&&<path d={"M180 16L180 108L"+points[1].join(" ")} className={s.guide}/>}
        <circle cx="180" cy="108" r="4" className={s.dot}/>
      </svg>
      <p>{v[0]} {v[2]?"edges":"spokes"} · {v[1]} cm each</p>
      <button type="button" onClick={()=>change(2,1-v[2])}>{v[2]?"Use spokes":"Use edges"}</button>
      {check}{show&&<p>{report}</p>}
    </div>;
  }
  const {valid,left,right,above,below,report}=clear9(v);
  const scale=valid?124/Math.max(1,Math.abs(left),Math.abs(right)):0;
  const eq=v[6]?above+" = "+v[5]+" × ("+below+")":"("+above+") / ("+below+") = "+v[5];
  return <div className={s.lab}>
    <p>{eq}</p>
    <svg viewBox="0 0 360 166" role="img" aria-label={eq+" at x = "+v[0]+". "+(valid?"Compare markers from zero.":"No defined value.")}>
      {valid?<><path className={s.guide} d="M180 22v123"/><text x="180" y="18" textAnchor="middle">0</text>
        {[left,right].map((x,j)=><g key={j} transform={"translate(0 "+(46+65*j)+")"}>
          <path className={s.axis} d="M38 0H322"/>
          <path className={j?s.span:s.line} d={"M180 0h"+x*scale}/>
          <circle className={j?s.point:s.partner} cx={180+x*scale} cy="0" r="7"/>
          <text x="18" y="6">{j?"R":"L"}</text>
          {show&&<text x={180+x*scale} y="27" textAnchor="middle">{Number(x.toFixed(4))}</text>}
        </g>)}</>:<text x="180" y="82" textAnchor="middle">Division by zero is undefined</text>}
    </svg>
    <p>x = {v[0]} · denominator {below} ≠ 0</p>
    <button type="button" aria-pressed={!!v[6]} onClick={()=>change(6,1-v[6])}>Multiply both sides</button>
    {check}{show&&<p>{report}</p>}
  </div>;
}
