import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {onCircle} from "@/lib/public-circles-tools";
import {toDegrees,turnArc} from "@/lib/public-am-radians-tools";
import {compoundExperiment,gapLayers,gapAngles,type AmCompoundCircularModel} from "@/lib/public-am-compound-circular-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof compoundExperiment>;
const jade="var(--jade)",copper="var(--copper)";
const thick={strokeWidth:4};

function Ring({d}:{d:Data}){
  const f=toDegrees(d.angle),R=120,r=R*d.r/d.outer;
  const inner=turnArc(f,r),outer=turnArc(f,R);
  return <g transform="translate(220 176)">
    <circle r={R} className={s.grid}/><circle r={r} className={s.grid}/>
    <path d={outer+"L0 0Z"+inner+"L0 0Z"} fill={jade} fillRule="evenodd" fillOpacity=".24"/>
    <path d={"M0 0H"+r+"M0 0L"+onCircle(f,r)} className={s.guide}/>
    <path data-circles={d.outer} d={outer} className={s.line} style={thick}/>
    <path data-circles={d.r} d={inner} className={s.line} style={thick}/>
    <path data-end={d.v} d={"M"+r+" 0H120M"+onCircle(f,r)+"L"+onCircle(f,R)} className={s.span} style={thick}/>
    <circle r="4" fill="currentColor"/>
  </g>;
}

function RoundEnd({d}:{d:Data}){
  const k=Math.min(320/(d.v+d.r),100/d.r),r=d.r*k,L=d.v*k;
  const curve="M"+L+" "+(-r)+"A"+r+" "+r+" 0 0 "+(d.inward?0:1)+" "+L+" "+r;
  return <g transform={"translate("+(220-(L+r)/2)+" 172)"}>
    <path d={curve+"H0V"+(-r)+"Z"} fill={jade} fillOpacity=".22"/>
    <path d={"M"+L+" "+(-r)+"V"+r} className={s.guide}/>
    <path data-straight={2*d.v+2*d.r} d={"M"+L+" "+r+"H0V"+(-r)+"H"+L} className={s.line} style={thick}/>
    <path data-bend={d.inward?"in":"out"} d={curve} className={s.span} style={thick}/>
    <text x={L/2} y={-r-17} textAnchor="middle">{d.v} cm</text>
    <text x="-29" y="5" textAnchor="middle">{2*d.r} cm</text>
  </g>;
}

function Plate({d}:{d:Data}){
  const k=344/d.v,H=12*k,r=k*d.r;
  const holes=Array.from({length:d.hole},(_,i)=>d.hole===1?172:86+172*i);
  const cutouts=holes.map(x=>"M"+(x+r)+" 0a"+r+" "+r+" 0 1 0 "+(-2*r)+" 0a"+r+" "+r+" 0 1 0 "+(2*r)+" 0Z").join("");
  return <g transform="translate(48 176)">
    <path d={"M0 "+(-H/2)+"h344v"+H+"h-344Z"+cutouts} fill={jade} fillRule="evenodd" fillOpacity=".22"/>
    <rect x="0" y={-H/2} width="344" height={H} className={s.line} style={thick}/>
    {holes.map(x=><g key={x}>
      <circle data-hole={d.r} cx={x} r={r} className={s.span} style={thick}/>
      <path className={s.guide} d={"M"+x+" 0h"+r}/>
      <circle cx={x} r="2.5" fill="currentColor"/>
    </g>)}
    <text x="172" y={H/2+27} textAnchor="middle">{d.hole===0?"Outside edge only":"Outside edge and "+(d.hole===1?"one rim":"two rims")}</text>
  </g>;
}

function Tangents({d}:{d:Data}){
  const h=d.angle/2,c=Math.cos(h),q=Math.sin(h);
  const R=Math.min(105,328/(1+1/c)),p=R/c,x=R*c,y=R*q;
  const arc="M"+x+" "+y+"A"+R+" "+R+" 0 0 0 "+x+" "+(-y);
  const frame="M0 0L"+x+" "+(-y)+"L"+p+" 0L"+x+" "+y+"Z";
  const fill=d.w===1?frame:d.w===2?arc+"L0 0Z":arc+"L"+p+" 0Z";
  return <g transform={"translate("+(220+(R-p)/2)+" 176)"}>
    <circle r={R} className={s.grid}/>
    <path d={fill} data-layer={gapLayers[d.w]} fill={d.w===2?copper:jade} fillOpacity=".32"/>
    <path d={"M0 0H"+p} className={s.guide}/>
    <path d={"M"+x+" "+(-y)+"L0 0L"+x+" "+y} className={s.axis}/>
    <path data-contacts={d.angle} d={"M"+x+" "+(-y)+"L"+p+" 0L"+x+" "+y} className={s.line} style={thick}/>
    <path d={arc} className={s.span} style={thick}/>
    {[-1,1].map(sign=><g key={sign}>
      <path d={"M"+(x-11*c)+" "+sign*(y-11*q)+"l"+(11*q)+" "+(-sign*11*c)+"l"+(11*c)+" "+sign*11*q} className={s.axis}/>
      <text x={x} y={sign*y+(sign<0?-12:23)} textAnchor="middle">{sign<0?"A":"B"}</text>
    </g>)}
    <circle r="3.5" fill="currentColor"/>
    <text x="-16" y="6" textAnchor="middle">O</text>
    <circle cx={p} r="5" fill={jade}/>
    <text x={p+18} y="6" textAnchor="middle">P</text>
  </g>;
}

function Fans({d}:{d:Data}){
  const r=13*d.r,t=13*d.v;
  return <g transform="translate(220 176)">
    {[r,t].map((rad,i)=>{
      const f=toDegrees(i?d.other:d.angle),arc=turnArc(f,rad);
      return <g key={i} transform={i?"scale(1 -1)":undefined}>
        <path d={arc+"L0 0Z"} fill={jade} fillOpacity={i?0.3:0.16}/>
        <path data-fan={rad/13} d={arc} className={s.line} style={thick}/>
        <path d={"M0 0L"+onCircle(f,rad)} className={s.span} style={thick}/>
      </g>;
    })}
    <path data-seam={Math.min(d.r,d.v)} d={"M0 0H"+Math.min(r,t)} className={s.guide}/>
    <path data-step={Math.abs(d.r-d.v)} d={"M"+r+" 0H"+t} className={s.span} style={{strokeWidth:6}}/>
    <circle r="4" fill="currentColor"/>
    <circle cx={t} r="8" fill={copper}/>
  </g>;
}

export default function AmCompoundCircularLab({model,values,change}:ActivityProps<AmCompoundCircularModel>){
  const d=compoundExperiment(model,values);
  function drag(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    if(d.join&&Math.abs(176-p.y)<=39)change(1,Math.min(9,Math.max(3,Math.round((p.x-220)/13))));
    if(!d.ring)return;
    const x=p.x-220,y=176-p.y;
    if(Math.hypot(x,y)<24||p.y>304)return;
    let t=Math.atan2(y,x);
    if(t<0||t===0&&d.angle>Math.PI)t+=2*Math.PI;
    change(2,Math.min(60,Math.max(5,5*Math.round(2*t))));
  }
  const handle=d.join||d.ring;
  const label=d.header+". "+d.key+". "+(d.mode===2?d.report:d.prompt);
  return <div className={s.lab}>
    <svg role="img" data-turn={d.angle} viewBox="0 0 440 420" aria-label={label}
      style={handle?{touchAction:"none",cursor:"crosshair"}:undefined}
      onPointerDown={handle?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={handle?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="29" textAnchor="middle">{d.header}</text>
      {d.ring?<Ring d={d}/>:d.cap?<RoundEnd d={d}/>:d.plate?<Plate d={d}/>:d.gap?<Tangents d={d}/>:<Fans d={d}/>}
      <text x="220" y="340" textAnchor="middle">{d.key}</text>
      <text x="220" y="389" textAnchor="middle">{d.mode===2?(d.gap?"Gap":"Area")+d.symbol+d.size+" cm² · P"+d.symbol+d.length+" cm":d.prompt}</text>
    </svg>
    {d.ring&&<div>
      <button type="button" disabled={d.w===5} onClick={()=>change(2,d.w-5)}>Smaller angle</button>
      <button type="button" disabled={d.w===60} onClick={()=>change(2,d.w+5)}>Larger angle</button>
      <button type="button" onClick={()=>change(1,d.v%6+1)}>Change width</button>
    </div>}
    {d.cap&&<div>
      <button type="button" onClick={()=>change(2,1-d.w)}>{d.inward?"Add cap":"Cut notch"}</button>
      <button type="button" onClick={()=>change(0,d.r===7?2:d.r+1)}>Change radius</button>
    </div>}
    {d.plate&&<div>
      <button type="button" disabled={d.hole===2} onClick={()=>change(2,d.hole+1)}>Drill a hole</button>
      <button type="button" disabled={d.hole===0} onClick={()=>change(2,d.hole-1)}>Fill one hole</button>
      <button type="button" onClick={()=>change(0,d.r%4+1)}>Change radius</button>
    </div>}
    {d.gap&&<div>
      {gapLayers.map((l,i)=><button type="button" key={l} aria-pressed={d.w===i} onClick={()=>change(2,i)}>{l}</button>)}
      <button type="button" onClick={()=>change(1,d.v%gapAngles.length+1)}>Next angle</button>
    </div>}
    {d.join&&<div>
      <button type="button" disabled={d.v===3} onClick={()=>change(1,d.v-1)}>Shorter radius</button>
      <button type="button" disabled={d.v===9} onClick={()=>change(1,d.v+1)}>Longer radius</button>
      <button type="button" onClick={()=>change(1,d.r)}>Equal radii</button>
    </div>}
    <div>{["Explore","Explain","Check shape"].map((l,i)=>
      <button type="button" key={l} aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {d.mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-compound-result={d.answer}>{d.report}</p>}
  </div>;
}
