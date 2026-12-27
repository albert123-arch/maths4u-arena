import type {ActivityProps} from "@/lib/public-activities";
import {areaRead,axisAreaTrial,type AmAxisAreasModel} from "@/lib/public-am-axis-areas-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function AmAxisAreasLab({model,values,change}:ActivityProps<AmAxisAreasModel>){
  const d=axisAreaTrial(model,values);
  const X=(x:number)=>57+326*(x-d.a)/(d.b-d.a);
  const mid=d.running?120:173,range=d.running?49:96;
  const Y=(v:number)=>mid-range*v/d.peak;
  const y=(t:number)=>Y(d.fold?Math.abs(d.f(t)):d.f(t));
  const path=(fn:(x:number)=>number,l=d.a,r=d.b)=>Array.from({length:161},(_,j)=>{
    const t=l+(r-l)*j/160;
    return (j?"L":"M")+X(t).toFixed(2)+" "+fn(t).toFixed(2);
  }).join("");
  const totalY=(v:number)=>260-47*v/d.full.area;
  const title=d.roots?"Does the sign change?":d.running?"Curve and accumulated totals":d.wave?"A wave in radians":"Signed and geometric area";
  return <div className={s.lab}>
    <p><LessonFormula tex={"y="+d.label}/></p>
    <RailPlot title={title} desc={d.report} lo={0} hi={8} probe={d.k} move={n=>change(0,n)}
      caption={(d.roots?"Probe x = ":"Boundary x = ")+d.axis(d.x)}>
      <text x="56" y="53">{d.axis(d.a)}</text>
      <text x="220" y="53">{d.fold?"Reflected":"Original"}</text>
      <text x="384" y="53">{d.axis(d.b)}</text>
      <path d={"M57 65V"+(mid+range+5)+"M383 65V"+(mid+range+5)} className={s.grid}/>
      {d.a<0&&d.b>0&&<path d={"M"+X(0)+" 65V"+(mid+range+5)} className={s.axis}/>}
      <path d={"M46 "+mid+"H395"} className={s.axis}/>
      <text x="411" y={mid+6}>x</text>
      {d.pieces.map(({left,right,change},j)=><path key={j} data-axis-band={Math.sign(change)}
        d={path(y,left,right)+"L"+X(right)+" "+mid+"H"+X(left)+"Z"} fill={change<0?copper:jade}
        stroke={change<0?copper:jade} strokeWidth="1.5" fillOpacity=".25"/>)}
      {d.fold===1&&<path data-axis-original d={path(t=>Y(d.f(t)))} className={s.other}/>}
      <path d={path(y)} className={s.line}/>
      <path d={"M"+X(d.x)+" 65V"+(mid+range+5)} className={s.guide}/>
      {d.contacts.map(t=><circle key={t} data-axis-zero cx={X(t)} cy={mid} r="5.5" fill={paper} stroke="currentColor" strokeWidth="2"/>)}
      <circle cx={X(d.x)} cy={y(d.x)} r="6" className={s.point}/>
      {d.running?<g data-axis-totals>
        <text x="220" y="200">Area solid · integral dashed</text>
        <path d="M57 260H383" className={s.grid}/>
        <path d={path(t=>totalY(d.measure(t).area))} className={s.line}/>
        <path d={path(t=>totalY(d.measure(t).net))} className={s.other}/>
        <path d={"M"+X(d.x)+" 209V312"} className={s.guide}/>
        <circle cx={X(d.x)} cy={totalY(d.area)} r="7" stroke={jade} strokeWidth="3" fill={paper}/>
        <circle cx={X(d.x)} cy={totalY(d.net)} r="4" fill={copper}/>
      </g>:<text x="220" y="307">{d.view?"Original y = "+areaRead(d.f(d.x)):"Inspect the marked point"}</text>}
    </RailPlot>
    <p>{d.roots?"Move the probe across each zero. The shading covers the entire interval.":
      "Move the right edge of the shading. The end labels show the full x interval."}</p>
    <p>{d.fold?"The dashed outline shows the original curve. The integral still uses the original signs.":
      "Reflect the parts below the axis to see their positive areas."}</p>
    <div>
      <button type="button" onClick={()=>change(2,1-d.fold)}>{d.fold?"Restore signs":"Reflect below"}</button>
      <button type="button" onClick={()=>change(0,d.roots?4:8)}>{d.roots?"Midpoint":"Full interval"}</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next curve</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p>{d.contacts.length?"Axis contacts at x = "+d.contacts.map(t=>d.axis(t)).join(", "):"No axis contacts in this window"}. {d.wave?"Readings are rounded. Keep exact angles in your working.":"Test the sign on each side."}</p>}
    {d.view===2&&<p data-axis-report>{d.report}</p>}
  </div>;
}
