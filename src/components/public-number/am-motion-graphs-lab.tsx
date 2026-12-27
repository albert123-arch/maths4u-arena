import {useState,type PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {motionGraph,chartNames,type AmMotionGraphsModel} from "@/lib/public-am-motion-graphs-tools";
import {tripText as read} from "@/lib/public-am-motion-distance-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,type Pair} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const L=63,R=387,T=54,B=270;
type Props=ActivityProps<AmMotionGraphsModel>;

// Keep a fast pen stroke from becoming a fling that consumes the next tap in Chromium.
// Only the drawing surface owns this gesture. The clock and the page keep their usual controls.
function attachPaper(el:SVGRectElement|null){
  if(!el)return;
  const drawOnly=(event:TouchEvent)=>{if(event.cancelable)event.preventDefault();};
  el.addEventListener("touchstart",drawOnly,{passive:false});
  return ()=>el.removeEventListener("touchstart",drawOnly);
}

function Sketch({d,change}:{d:ReturnType<typeof motionGraph>;change:Props["change"]}){
  const [mode,setMode]=useState<"trace"|"sketch"|"compare">("trace");
  const [strokes,setStrokes]=useState<Pair[][]>([]);
  const [entry,setEntry]=useState("");
  const X=(t:number)=>L+(R-L)*(t-d.start)/(d.end-d.start),Y=(p:number)=>B-(B-T)*(p-d.lo)/(d.hi-d.lo);
  const path=d.dots.map((t,j)=>(j?"L":"M")+X(t).toFixed(2)+" "+Y(d.curve(t)).toFixed(2)).join("");
  const drawing=mode==="sketch",number=Number(entry),valid=!!entry.trim()&&Number.isFinite(number)&&number>=d.lo&&number<=d.hi;
  function ink(e:PointerEvent<SVGRectElement>,first:boolean){
    e.stopPropagation();
    if(!e.isPrimary||!first&&!e.currentTarget.hasPointerCapture(e.pointerId))return;
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    if(first)e.currentTarget.setPointerCapture(e.pointerId);
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    const point:Pair=[Math.min(R,Math.max(L,p.x)),Math.min(B,Math.max(T,p.y))];
    setStrokes(old=>{
      const last=old.at(-1),prev=last?.at(-1);
      if(first||!last||!prev)return [...old,[point]];
      if(Math.hypot(prev[0]-point[0],prev[1]-point[1])<1)return old;
      return [...old.slice(0,-1),[...last,point]];
    });
  }
  return <>
    <RailPlot title={d.title+" ("+d.unit+") against time (s)"}
      desc={drawing?"Sketch "+d.title.toLowerCase()+" against time":d.report} lo={0} hi={12} probe={d.k} move={n=>change(0,n)}
      caption={"Time "+read(d.t)+" s"}>
      {d.ticks.map(v=><g key={v}>
        <path d={"M"+L+" "+Y(v)+"H"+R} className={v?s.grid:s.axis}/>
        <text x="53" textAnchor="end" y={Y(v)+6}>{read(v)}</text>
      </g>)}
      {Array.from({length:1+d.end},(_,t)=><g key={t}>
        <path d={"M"+X(t)+" "+T+"V"+B} className={t?s.grid:s.axis}/>
        <text x={X(t)} y="300">{t}</text>
      </g>)}
      <path d={"M"+X(d.t)+" "+T+"V"+B} className={s.guide}/>
      {strokes.map((points,i)=>points.length===1?
        <circle data-motion-ink key={i} cx={points[0][0]} cy={points[0][1]} r="5" fill={copper}/>:
        <polyline data-motion-ink key={i} points={points.map(p=>p.join(",")).join(" ")}
          fill="none" stroke={copper} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>)}
      {!drawing&&<>
        <path data-motion-exact d={path} className={s.line}/>
        <circle cx={X(d.t)} cy={Y(d.reading)} r="6" className={s.partner}/>
      </>}
      {drawing&&<rect ref={attachPaper} data-motion-paper x={L} y={T} width={R-L} height={B-T} fill="transparent"
        onPointerDown={e=>ink(e,true)} onPointerMove={e=>ink(e,false)} style={{cursor:"crosshair"}}/>}
    </RailPlot>
    <div>
      <button type="button" aria-pressed={drawing} onClick={()=>setMode("sketch")}>Sketch</button>
      <button type="button" aria-pressed={mode==="compare"} onClick={()=>setMode("compare")}>Compare</button>
      <button type="button" disabled={!strokes.length} onClick={()=>setStrokes(lines=>lines.slice(0,-1))}>Undo stroke</button>
      <button type="button" disabled={!strokes.length} onClick={()=>setStrokes([])}>Clear sketch</button>
    </div>
    {drawing?<div>
      <p>Draw on the grid or use the clock and enter a height. Compare to reveal the exact graph.</p>
      <label>Height ({d.unit}) <input type="number" step="any" min={d.lo} max={d.hi} value={entry}
        style={{font:"inherit",maxWidth:"6em"}} onChange={e=>setEntry(e.target.value)}/></label>
      <button type="button" disabled={!valid} onClick={()=>{setStrokes(old=>[...old,[[X(d.t),Y(number)]]]);setEntry("");}}>Mark point</button>
      <p>Choose a height from {read(d.lo)} to {read(d.hi)}.</p>
    </div>:<p>{mode==="compare"&&strokes.length?"Compare your marks with the curve through the time marker.":"Choose Sketch to draw your own graph."} Move the clock to trace the graph.</p>}
    {strokes.length>0&&<p>Changing graph or journey clears this sketch.</p>}
  </>;
}

export default function AmMotionGraphsLab({model,values,change}:Props){
  const d=motionGraph(model,values);
  return <div className={s.lab}>
    <p><LessonFormula tex={d.source+"(t)="+d.label}/> {d.source==="v"&&<>with s(0) = {read(d.s0)} m</>}</p>
    <Sketch key={model+"-"+d.i+"-"+d.graph} d={d} change={change}/>
    <div>
      {chartNames.map((name,n)=><button key={name} type="button" aria-pressed={d.graph===n} onClick={()=>change(2,n)}>{name}</button>)}
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next journey</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p>{d.help}</p>}
    {d.view===2&&<>
      <p data-motion-report>{d.report}</p>
      <p>s = {read(d.s(d.t))} m · v = {read(d.v(d.t))} m/s · a = {read(d.a(d.t))} m/s²</p>
      <p>Speed {read(d.speed(d.t))} m/s · distance {read(d.distance(d.t))} m</p>
    </>}
  </div>;
}
