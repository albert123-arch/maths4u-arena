import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {onCircle} from "@/lib/public-circles-tools";
import {toDegrees,turnArc} from "@/lib/public-am-radians-tools";
import {designData,inverseData,sectorExperiment,sliceShape,unknownTypes,type AmSectorAreasModel} from "@/lib/public-am-sector-areas-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof sectorExperiment>;
const jade="var(--jade)",copper="var(--copper)";
const wedge=(angle:number,r:number)=>turnArc(angle,r)+"L0 0Z";

function Disc({d}:{d:Data}){
  const r=d.scale?8*d.r:117;
  const [x,y]=onCircle(d.deg,r);
  return <g>
    <g transform="translate(220 177)">
      {d.scale&&Array.from({length:31},(_,i)=>
        <path key={i} className={s.grid} d={"M"+(8*i-120)+" -120v240M-120 "+(8*i-120)+"h240"}/>)}
      <circle r={r} className={s.grid}/>
      <path d={wedge(d.deg,r)} fill={jade} fillOpacity=".3" stroke={jade} strokeWidth="2.5" data-radius={d.r}/>
      {d.exact&&Array.from({length:24},(_,i)=>
        <path key={i} data-part={i<d.v/15} d={"M0 0L"+onCircle(15*i,r)} className={s.grid}/>)}
      <path d={turnArc(d.deg,r)} className={s.span} style={{strokeWidth:4}}/>
      <circle r="3" fill="currentColor"/>
      {!d.inverse&&<circle r="7" cx={x} cy={y} fill={copper}/>}
    </g>
    <text x="220" y="335" textAnchor="middle">
      {d.exact?d.v/15+" of 24 equal parts":d.inverse?"Card "+d.u+" · "+unknownTypes[d.v]:"Each grid square covers 1 cm²"}
    </text>
    <text x="220" y="385" textAnchor="middle">
      {d.mode===2?(d.inverse?d.report:"Area · "+d.answer+" cm²"):d.prompt}
    </text>
  </g>;
}

function Pieces({d}:{d:Data}){
  const {n,r,length}=d;
  const {a,b,sag,long}=sliceShape(r,length,n);
  const k=Math.min(72/r,346/(long+a),104/(b+2*sag));
  const half=toDegrees(d.angle/(2*n));
  const tile="M0 0L"+(-a)+" "+(-b)+"A"+r+" "+r+" 0 0 1 "+a+" "+(-b)+"Z";
  const fill=(i:number)=>i%2?jade:copper;
  return <g>
    <g transform="translate(220 119)">
      <circle r={k*r} className={s.grid}/>
      {Array.from({length:n},(_,i)=><path key={i} data-wedge={i} d={wedge(2*half,k*r)}
        transform={"rotate("+(-2*half*i)+")"} fill={fill(i)} fillOpacity=".72"/>)}
    </g>
    <text x="220" y="216" textAnchor="middle">{n} pieces · rearranged below</text>
    <g transform={"translate("+(220-k*(n-1)*a/2)+" "+(286+k*b/2)+") scale("+k+")"}>
      {Array.from({length:n},(_,i)=><path key={i} d={tile} data-tile={i}
        transform={"translate("+a*i+" "+(i%2?-b:0)+") rotate("+(i%2?180:0)+")"}
        fill={fill(i)} fillOpacity=".72"/>)}
      <path d={"M"+(-a/2)+" 0h"+long+"v"+(-b)+"h"+(-long)+"Z"} className={s.guide}
        style={{strokeWidth:1.5}} vectorEffect="non-scaling-stroke"/>
    </g>
    <text x="220" y="367" textAnchor="middle">Dashed rectangle · {long.toFixed(3)} by {b.toFixed(3)} cm</text>
    <text x="220" y="403" textAnchor="middle">{d.mode===2?"Area · "+d.answer+" cm²":d.prompt}</text>
  </g>;
}

function Designs({d}:{d:Data}){
  const {A,h,trial,possible,angle,valid}=d.trial!;
  const x=(r:number)=>40+360*r/h;
  const y=(a:number)=>328-480*a/(h*h);
  const limit=h/(Math.PI+1);
  // Quadratic Bezier control at the intersection of the two endpoint tangents.
  const graph=(a:number,b:number)=>"M"+x(a)+" "+y(a*(h-a))+"Q"+x((a+b)/2)+" "+y(a*(h-a)+(b-a)*(h-2*a)/2)+" "+x(b)+" "+y(b*(h-b));
  return <g>
    <g transform="translate(117 104)">
      <circle r="55" className={s.grid}/>
      {possible?<path d={wedge(toDegrees(angle),55)} fill={jade} fillOpacity=".25" stroke={jade} strokeWidth="3"/>:
        <path d="M-33 -33L33 33M-33 33L33 -33" className={s.span}/>}
    </g>
    <text x="302" y="80" textAnchor="middle">Radius {d.v} cm</text>
    <text x="302" y="113" textAnchor="middle">{possible?"Area "+trial+" cm²":"Over one turn"}</text>
    <text x="302" y="146" textAnchor="middle">Angle ≈ {angle.toFixed(3)} rad</text>
    <path d="M40 194V328H400" className={s.axis}/>
    <text x="81" y="187" textAnchor="middle">Area (cm²)</text>
    <path d={"M40 "+y(A)+"H400"} data-target={A} className={s.span}/>
    {Array.from({length:h-1},(_,i)=><path key={i} className={s.axis} d={"M"+x(i+1)+" 328v"+((i+1)%5===0?9:5)}/>)}
    <path d={graph(0,limit)} className={s.guide}/>
    <path d={graph(limit,h)} className={s.line}/>
    <path d={"M"+x(d.v)+" 329V"+y(trial)} className={s.guide}/>
    <circle data-trial={d.v} cx={x(d.v)} cy={y(trial)} r="7" className={s.dot}/>
    {d.mode===2&&valid.map(v=><circle key={v} data-valid={v} cx={x(v)} cy={y(A)} r="11" className={s.span}/>)}
    <text x="40" y="352" textAnchor="middle">0</text>
    <text x="220" y="352" textAnchor="middle">Radius (cm)</text>
    <text x="400" y="352" textAnchor="middle">{h}</text>
    <text x="220" y="393" textAnchor="middle">{d.prompt}</text>
  </g>;
}

export default function AmSectorAreasLab({model,values,change}:ActivityProps<AmSectorAreasModel>){
  const d=sectorExperiment(model,values);
  const dragEnabled=d.exact||d.scale||d.design;
  const step=d.exact?15:d.design?0.5:1,hi=d.exact?360:d.design?12:60;
  function drag(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    if(d.trial){
      if(p.y>=185&&p.y<=355)change(1,Math.max(1,Math.min(12,Math.round((p.x-40)*d.trial.h/180)/2)));
      return;
    }
    const x=p.x-220,y=177-p.y;
    if(Math.hypot(x,y)<10||p.y>312)return;
    let rad=Math.atan2(y,x);
    if(rad<0||rad===0&&d.angle>Math.PI)rad+=2*Math.PI;
    const next=d.exact?15*Math.round(toDegrees(rad)/15):Math.round(10*rad);
    change(1,Math.min(hi,Math.max(step,next)));
  }
  const label=d.header+(d.slices?". "+d.n+" pieces":d.design?". Trial radius "+d.v+" cm":"");
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 425" data-sweep={d.deg}
      aria-label={label+". "+(d.mode===2?d.report:d.prompt)}
      style={dragEnabled?{touchAction:"none",cursor:"crosshair"}:undefined}
      onPointerDown={dragEnabled?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={dragEnabled?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="29" textAnchor="middle">{d.header}</text>
      {d.slices?<Pieces d={d}/>:d.design?<Designs d={d}/>:<Disc d={d}/>}
    </svg>
    {d.inverse?<div>
      {unknownTypes.map((c,i)=><button key={c} type="button" aria-pressed={d.v===i} onClick={()=>change(1,i)}>{c}</button>)}
      <button type="button" onClick={()=>change(0,d.u%inverseData.length+1)}>Next card</button>
    </div>:d.slices?<div>
      <button type="button" disabled={d.w===1} onClick={()=>change(2,d.w-1)}>Halve pieces</button>
      <button type="button" disabled={d.w===5} onClick={()=>change(2,d.w+1)}>Double pieces</button>
      <button type="button" onClick={()=>change(1,d.v===18?3:d.v+1)}>Change arc</button>
    </div>:<div>
      <button type="button" disabled={d.v===(d.design?1:step)} onClick={()=>change(1,d.v-step)}>{d.design?"Smaller radius":"Smaller angle"}</button>
      <button type="button" disabled={d.v===hi} onClick={()=>change(1,d.v+step)}>{d.design?"Larger radius":"Larger angle"}</button>
      {d.exact&&<button type="button" disabled={d.v===360} onClick={()=>change(1,360-d.v)}>Remaining disc</button>}
      {d.scale&&<button type="button" disabled={d.u>7} onClick={()=>change(0,d.u*2)}>Double radius</button>}
      {d.design&&<button type="button" onClick={()=>change(0,d.u%designData.length+1)}>Next design</button>}
    </div>}
    <div>{["Explore","Explain","Check sector"].map((l,i)=>
      <button type="button" key={l} aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {d.mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-sector-result={d.answer}>{d.report}</p>}
  </div>;
}
