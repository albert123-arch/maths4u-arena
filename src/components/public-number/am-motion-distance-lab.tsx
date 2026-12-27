import type {ActivityProps} from "@/lib/public-activities";
import {journeyTrial,tripText as read,type AmMotionDistanceModel} from "@/lib/public-am-motion-distance-tools";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

export default function AmMotionDistanceLab({model,values,change}:ActivityProps<AmMotionDistanceModel>){
  const d=journeyTrial(model,values),{start,end,graph}=d;
  const track=(p:number)=>60+320*(p-d.lo)/(d.hi-d.lo);
  const X=(t:number)=>65+320*(t-start)/(end-start);
  const curve=[d.v,d.speed,d.distance][graph],compare=graph===2?d.net:curve;
  const points=Array.from({length:145},(_,j)=>start+(end-start)*j/144);
  const ys=points.flatMap(t=>[curve(t),compare(t)]);
  const lo=Math.floor(Math.min(0,...ys)),hi=Math.max(lo+1,Math.ceil(Math.max(0,...ys)));
  const Y=(v:number)=>278-103*(v-lo)/(hi-lo);
  const path=(rule:(t:number)=>number,l=start,r=end)=>Array.from({length:121},(_,j)=>{
    const t=l+(r-l)*j/120;
    return (j?"L":"M")+X(t).toFixed(2)+" "+Y(rule(t)).toFixed(2);
  }).join("");
  return <div className={s.lab}>
    <p><LessonFormula tex={d.source+"(t)="+d.label}/></p>
    <p>Start at t = {read(start)} s with s = {read(d.s(start))} m</p>
    <RailPlot title="Track · one row per leg (m)" desc={d.report} lo={0} hi={12} probe={d.k} move={k=>change(0,k)}
      caption={"Time "+read(d.t)+" s"}>
      {d.current.pieces.map(({left,right,change},i)=>{
        const x=track(d.s(left)),z=track(d.s(right)),y=45+22*i;
        const colour=change<0?copper:jade;
        return <g key={i} data-trip-leg={Math.sign(change)}>
          <path d={"M60 "+y+"H380"} className={s.grid}/>
          {i>0&&<path d={"M"+x+" "+(y-22)+"v22"} className={s.guide}/>}
          <path d={"M"+x+" "+y+"H"+z} stroke={colour} strokeWidth="5"/>
          <circle cx={x} cy={y} r="4" stroke={colour} strokeWidth="2" fill={paper}/>
          {Math.abs(z-x)>16&&<path d="M0 0L-12 -7V7Z" fill={colour} transform={"translate("+z+" "+y+") scale("+Math.sign(change)+" 1)"}/>}
          {i===d.current.pieces.length-1&&<circle cx={z} cy={y} r="4.5" fill="currentColor"/>}
        </g>;
      })}
      <text x="60" y="119">{read(d.lo)}</text>
      <text x="380" y="119">{read(d.hi)}</text>
      <text x="220" y="151">{["Velocity (m/s)","Speed (m/s)","Distance and signed change (m)"][graph]}</text>
      <text x="54" textAnchor="end" y="181">{read(hi)}</text>
      <text x="54" textAnchor="end" y="284">{read(lo)}</text>
      <path d={"M65 175V278M65 "+Y(0)+"H385"} className={s.axis}/>
      {Array.from({length:5},(_,j)=><g key={j}>
        <path d={"M"+X(d.instant(3*j))+" 175V278"} className={s.grid}/>
        <text x={X(d.instant(3*j))} y="310">{read(d.instant(3*j))}</text>
      </g>)}
      {graph===2?<path data-trip-net d={path(d.net)} className={s.other}/>:
        d.current.pieces.map(({left,right,change},j)=><path key={j} data-trip-shade d={path(curve,left,right)+"L"+X(right)+" "+Y(0)+"H"+X(left)+"Z"}
          fill={change<0?copper:jade} fillOpacity=".25"/>)}
      <path d={path(curve)} className={s.line}/>
      {graph<2&&d.zeros.map(t=><circle data-trip-zero key={t} cx={X(t)} cy={Y(0)} r="5" fill={paper} stroke="currentColor" strokeWidth="2"/>)}
      <path d={"M"+X(d.t)+" 169V284"} className={s.guide}/>
      {graph===2&&<circle cx={X(d.t)} cy={Y(d.net(d.t))} r="7" stroke={copper} strokeWidth="3" fill={paper}/>}
      <circle cx={X(d.t)} cy={Y(curve(d.t))} r="5.5" className={s.partner}/>
    </RailPlot>
    <p>Drag time in seconds. The track uses the same scale on every row. {graph===2?"Distance is solid. Signed change is dashed.":"The circles mark zero velocity."}</p>
    <div>{["Velocity","Speed","Totals"].map((name,n)=><button type="button" key={name} aria-pressed={graph===n} onClick={()=>change(2,n)}>{name}</button>)}</div>
    <div>
      <button type="button" onClick={()=>change(0,0)}>Start time</button>
      {d.view>0&&d.turns.map((t,j)=><button key={j} type="button" onClick={()=>change(0,Math.round(12*(t-start)/(end-start)))}>Turn {j+1}</button>)}
      <button type="button" onClick={()=>change(0,12)}>End time</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next journey</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p>Reversals in this interval · {d.turns.length?d.turns.map(t=>read(t)+" s").join(", "):"none"}. Signed legs so far in metres · {d.current.pieces.map(p=>read(p.change)).join(", ")}.</p>}
    {d.view===2&&<>
      <p data-trip-report>{d.report}</p>
      <p data-trip-mean>{d.means}</p>
    </>}
  </div>;
}
