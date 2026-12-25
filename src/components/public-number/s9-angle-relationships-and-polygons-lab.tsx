import type {ActivityProps} from "@/lib/public-activities";
import {legs9,roof9,type AngleChain9Model} from "@/lib/public-s9-angle-relationships-and-polygons-tools";
import type {Vertex} from "@/lib/public-polygons-tools";
import s from "./curve-plane.module.css";

function tick([x,y]:Vertex,[u,v]:Vertex){
  const k=8/Math.hypot(u-x,v-y),a=(x+u)/2,b=(y+v)/2;
  return <line x1={a-k*(v-y)} x2={a+k*(v-y)} y1={b+k*(u-x)} y2={b-k*(u-x)} className={s.axis}/>;
}
export default function AngleChain9Lab({model,values:v,change}:ActivityProps<AngleChain9Model>){
  const roof=model==="s9Roof",i=roof?3:2,index=v[i]-1,open=!!v[i+1],all=!!v[i+2];
  const {points:p,names,values}=roof?roof9(v):legs9(v);
  const [a,b,c,d,e]=p,selected=names[index],marked=selected.split("").map(l=>p["ABCDE".indexOf(l)]);
  const given=roof?"AB parallel to EC · ED = DC · EAB "+v[0]+"° · ABC "+v[1]+"° · ECD "+v[2]+"°":
    "AB parallel to CD · AD = BC · DAB "+v[0]+"° · BAC "+v[1]+"°";
  return <div className={s.lab}>
    <p>{given}</p>
    <svg role="img" viewBox={roof?"0 0 410 396":"0 0 410 335"} aria-label={given+". Selected angle "+selected}>
      <polygon points={p.join(" ")} className={s.axis}/>
      <path d={"M"+(roof?e:a)+"L"+c} className={s.line}/>
      <polyline points={marked.join(" ")} className={s.other}/>
      <circle cx={marked[1][0]} cy={marked[1][1]} r="6" className={s.point}/>
      {[a,c].map(([x,y],j)=><path key={x} d={"M"+((x+(j?(roof?e:d):b)[0])/2-5)+" "+(y-7)+"l10 7 -10 7"} className={s.axis}/>)}
      {roof?<>{tick(e,d)}{tick(c,d)}</>:<>{tick(a,d)}{tick(b,c)}</>}
      {p.map(([x,y],j)=><text key={j} x={x+(j===2?16:j===(roof?4:3)?-16:0)} y={y+(j<2?24:-11)} textAnchor="middle">{"ABCDE"[j]}</text>)}
    </svg>
    <p>Angle {selected} · {open||all?values[index]+"°":"?"}</p>
    <button type="button" onClick={()=>change(i,v[i]%names.length+1)}>Next angle</button>
    <button type="button" aria-pressed={open} onClick={()=>change(i+1,1-v[i+1])}>{open?"Cover angle":"Lift flap"}</button>
    <button type="button" aria-pressed={all} onClick={()=>change(i+2,1-v[i+2])}>Check chain</button>
    {all&&<p>{names.map((name,k)=>name+" "+values[k]+"°").join(" · ")}</p>}
  </div>;
}
