import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {angleFromDrag,exactMarks,nearestMark,nearbyTurn,positiveTurn,ratioNames,unitTrial,type AmUnitCircleModel} from "@/lib/public-am-unit-circle-tools";
import {turnArc} from "@/lib/public-am-radians-tools";
import {onCircle} from "@/lib/public-circles-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof unitTrial>;
const jade="var(--jade)",copper="var(--copper)";

function Triangle({d}:{d:Data}){
  const square=d.i===2,low=d.i===1;
  const run=low?104*Math.sqrt(3):square?176:104,rise=low?104:square?176:104*Math.sqrt(3);
  const outer=low?"M0 0L"+run+" "+rise+"V"+(-rise):square?"M0 0V-176H176":"M0 0H208L104 "+(-rise);
  return <g transform={low?"translate(108 184)":square?"translate(132 272)":"translate(116 274)"}>
    {d.j===1&&<path className={s.guide} d={outer} data-whole={square?"square":"equilateral"}/>}
    <path d={"M0 0H"+run+"V"+(-rise)+"Z"} stroke={jade} strokeWidth="3.5" fill={jade} fillOpacity=".13" data-angle={d.a}/>
    <path className={s.axis} d={"M"+(run-13)+" 0v-13h13"}/>
    <path className={s.span} d={turnArc(d.a,40)}/>
    <text x={run/2} y="24" textAnchor="middle">{low?"√3":1}</text>
    <text x={run+22} y={-rise/2+6} textAnchor="middle">{d.i===3?"√3":1}</text>
    <text x={run/2-22} y={-rise/2-12} textAnchor="middle">{square?"√2":2}</text>
  </g>;
}

function Rotation({degrees}:{degrees:number}){
  const n=Math.floor(Math.abs(degrees)/360),part=Math.abs(degrees)%360;
  const turns=[...Array<number>(n).fill(360),...(part?[part]:[])];
  return <g transform={degrees<0?"scale(1 -1)":undefined}>
    {turns.map((a,i)=>{
      const r=47+20*i,arrow=a===360?110:a;
      return <g key={i}>
        <path d={turnArc(a,r)} className={s.span} data-turn={a}/>
        <path d="M-5 4L0 -5L5 4Z" fill={copper} transform={"rotate("+(-arrow)+") translate("+r+" 0)"}/>
      </g>;
    })}
  </g>;
}

function Circle({d}:{d:Data}){
  const x=112*d.x,y=-112*d.y;
  const flip=d.x<0?-1:1,up=d.y<0?-1:1;
  return <g transform="translate(220 182)">
    <circle r="112" className={s.grid} style={{opacity:.65,strokeWidth:2}}/>
    <path className={s.axis} style={{opacity:.7}} d="M-139 0H139l-7 -4m7 4l-7 4M0 134V-134l-4 7m4 -7l4 7"/>
    <text x="148" y="7">x</text>
    <text x="13" y="-124">y</text>
    <text x="-150" y="6" textAnchor="end">−1</text>
    <text x="120" y="22">1</text>
    {d.marked&&exactMarks.map(a=>{
      const [u,v]=onCircle(a,112);
      return <circle key={a} cx={u} cy={v} r="4" className={s.dot}/>;
    })}
    {d.rotation?<Rotation degrees={d.degrees}/>:d.x!==0&&d.y!==0&&
      <path transform={"scale("+flip+" "+up+")"} d={turnArc(d.ref,40)} className={s.span}/>}
    <path d={"M"+x+" "+y+"V0"} className={s.guide}/>
    <path d={"M0 0H"+x} className={s.span} style={{strokeWidth:4}}/>
    <line x1={0} y1={0} x2={x} y2={y} className={s.line}/>
    <circle r="4" className={s.dot}/>
    <circle r="7" cx={x} cy={y} className={s.point} data-direction={d.a}/>
  </g>;
}

export default function AmUnitCircleLab({model,values,change}:ActivityProps<AmUnitCircleModel>){
  const d=unitTrial(model,values),{mode,marked,rotation,signs}=d;
  const movable=rotation||marked||signs;
  function drag(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    const x=p.x-220,y=182-p.y;
    if(Math.hypot(x,y)<14)return;
    const a=angleFromDrag(x,y);
    change(0,rotation?nearbyTurn(a,d.degrees):marked?nearestMark(a):a);
  }
  function reflect(deg:number){
    change(0,marked?nearestMark(deg):positiveTurn(deg));
  }
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" aria-label={d.header+". "+d.note+". "+(mode===2?d.report:d.prompt)}
      style={movable?{touchAction:"none",cursor:"grab"}:undefined}
      onPointerDown={movable?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={movable?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="28" textAnchor="middle">{d.header}</text>
      {d.triangle?<Triangle d={d}/>:<Circle d={d}/>}
      <text x="220" y="349" textAnchor="middle">{d.note}</text>
      <text x="220" y="385" textAnchor="middle">{mode===2?d.summary:d.prompt}</text>
    </svg>
    {rotation&&<div>
      <button type="button" disabled={d.i< -360} onClick={()=>change(0,d.i-360)}>Subtract a turn</button>
      <button type="button" disabled={d.i>360} onClick={()=>change(0,d.i+360)}>Add a turn</button>
    </div>}
    {(rotation||marked)&&<button type="button" onClick={()=>change(rotation?1:2,Number(!d.rad))}>
      {d.rad?"Show degrees":"Show radians"}</button>}
    {d.triangle&&<div>
      <button type="button" onClick={()=>change(0,d.i%3+1)}>Next triangle</button>
      <button type="button" onClick={()=>change(1,1-d.j)}>{d.j?"Hide other half":"Show whole shape"}</button>
    </div>}
    {(signs||marked)&&<div>
      <button type="button" onClick={()=>reflect(-d.a)}>Reflect in x-axis</button>
      <button type="button" onClick={()=>reflect(180-d.a)}>Reflect in y-axis</button>
    </div>}
    {d.ray&&<div>
      <button type="button" onClick={()=>change(1,d.j%4+1)}>Next sign pattern</button>
      <button type="button" onClick={()=>change(2,1-d.h)}>Swap legs</button>
    </div>}
    <div>{["Explore","Explain","Check values"].map((l,i)=>
      <button type="button" key={l} aria-pressed={mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {mode===2&&(rotation?<p data-rotation={d.degrees}>{d.report}</p>:<table>
      <caption>{signs?"Signs and axis cases":"Exact ratios"} · {d.where}</caption>
      <tbody>{[0,1,2].map(n=><tr key={n}>
        <th scope="row">{ratioNames[n]}</th><td data-ratio={ratioNames[n]}>{d.entries[n]}</td>
        <th scope="row">{ratioNames[n+3]}</th><td data-ratio={ratioNames[n+3]}>{d.entries[n+3]}</td>
      </tr>)}</tbody>
    </table>)}
  </div>;
}
