import type {PlaneMap,Point} from "@/lib/public-fp1-matrix-plane";
import {Grid,X,Y,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

function line(points:Point[]){
  return points.map(([x,y])=>X(x)+","+Y(y)).join(" ");
}
export function MatrixPlane({p}:{p:PlaneMap}){
  const {before,after,guides,focus}=p;
  const start=before[focus],end=after[focus];
  return <>
    <Grid/>
    {guides.map((path,k)=><polyline key={k} data-map-guide points={line(path)} className={s.guide}/>)}
    {p.loci?<>
      {p.loci.target&&<polyline data-image-line points={line(p.loci.target)} className={s.line} style={{strokeWidth:5}}/>}
      <polyline data-source-line points={line(p.loci.source)} className={s.other}/>
    </>:before.length===3?<>
      <polygon data-map-polygon="image" points={line(after)} stroke={jade} strokeWidth="4" fill={jade} fillOpacity=".16"/>
      <polygon data-map-polygon="original" points={line(before)} stroke={copper} strokeWidth="2.75" strokeDasharray="7 4" fill={copper} fillOpacity=".1"/>
    </>:before.map((P,k)=><g key={k}>
      <polyline points={line([[0,0],after[k]])} className={s.line}/>
      <polyline points={line([[0,0],P])} className={s.other}/>
    </g>)}
    <polyline points={line([start,end])} className={s.guide} data-map-move/>
    {before.map(([x,y],k)=><rect key={k} data-map-from={k} x={X(x)-7} y={Y(y)-7} width="14" height="14"
      fill="none" stroke={copper} strokeWidth="2.5"/>)}
    {after.map(([x,y],k)=><circle key={k} data-map-to={k} cx={X(x)} cy={Y(y)} r="5.5" className={s.partner}/>)}
    <circle data-map-focus={focus} cx={X(end[0])} cy={Y(end[1])} r="12" fill="none" stroke="currentColor" strokeWidth="1.75"/>
  </>;
}
