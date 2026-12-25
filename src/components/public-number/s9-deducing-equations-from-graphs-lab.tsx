import type {ActivityProps} from "@/lib/public-activities";
import {reflected9,type LineRule9Model} from "@/lib/public-s9-deducing-equations-from-graphs-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

export default function LineRule9Lab({values:v,change}:ActivityProps<LineRule9Model>){
  const {base,other,report}=reflected9(v);
  const {first,second}=base;
  return <div className={s.lab}>
    <p>{base.equation} · {["Original","Reflection in x-axis","Reflection in y-axis"][v[3]]}</p>
    <CoordinateGrid points={[first,second,base.along(-1),other.first,other.second]} label={base.equation+" with "+["original line","x-axis reflection","y-axis reflection"][v[3]]}>{map=>{
      const path=(l:typeof base)=>[map(l.along(-200)),map(l.along(200))].join(" ");
      return base.a||base.b?<><polyline className={s.line} points={path(base)}/>
        {v[3]!==0&&<polyline className={s.other} points={path(other)}/>}
        {!!v[4]&&<polyline className={s.guide} points={[map(first),map([second[0],first[1]]),map(second)].join(" ")}/>}
        {[first,second].map(map).map(([x,y],i)=><circle key={i} className={s.partner} cx={x} cy={y} r="6"/>)}
      </>:<text x="225" y="100" textAnchor="middle">{base.report}</text>;
    }}</CoordinateGrid>
    {["Original","Mirror in x","Mirror in y"].map((name,i)=><button key={i} type="button" aria-pressed={v[3]===i} onClick={()=>change(3,i)}>{name}</button>)}
    <div><button type="button" aria-pressed={!!v[4]} onClick={()=>change(4,1-v[4])}>Show step</button>
      <button type="button" aria-pressed={!!v[5]} onClick={()=>change(5,1-v[5])}>Check values</button></div>
    {!!v[4]&&<p>Original step · across {base.b} · up {-base.a}</p>}
    {!!v[5]&&<><p>{report}</p>{!!v[3]&&<p>{other.equation}</p>}</>}
  </div>;
}
