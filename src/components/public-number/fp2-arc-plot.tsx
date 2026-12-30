import type {ArcPlot} from "@/lib/public-fp2-arc";
import type {Point} from "@/lib/public-fp2-tangents";
import {Grid,X,Y} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const path=(points:Point[])=>points.map(([x,y])=>X(x).toFixed(2)+","+Y(y).toFixed(2)).join(" ");
export function ArcGraph({p}:{p:ArcPlot}){
  return <>
    <Grid/>
    <polyline data-arc points={path(p.curve)} className={s.line}/>
    <polyline data-chords points={path(p.vertices)} className={s.other}/>
    {p.vertices.map(([x,y],i)=><circle data-node={i} key={i} cx={X(x)} cy={Y(y)} r="4.5" className={s.partner}/>)}
  </>;
}
