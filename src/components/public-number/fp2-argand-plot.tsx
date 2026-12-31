import type {ArgandPlot} from "@/lib/public-fp2-argand";
import type {Complex} from "@/lib/public-p3-complex";
import {copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export function ArgandGraph({p}:{p:ArgandPlot}){
  const {extent:r,start,result,trail,rings}=p,scale=114/r;
  const X=(x:number)=>220+scale*x,Y=(y:number)=>178-scale*y;
  const pair=([x,y]:Complex)=>X(x)+","+Y(y);
  return <>
    {[-1,-.5,.5,1].map(v=><path key={v} className={s.grid} d={"M"+X(v*r)+" 64V292M106 "+Y(v*r)+"H334"}/>)}
    <path className={s.axis} d="M92 178H348m-6 -5 6 5 -6 5M220 303V53m-5 6 5 -6 5 6"/>
    <text x="373" y="184">Re</text><text x="220" y="43">Im</text>
    <text x="106" y="314">{-r}</text><text x="334" y="314">{r}</text>
    <text x={r<10?84:60} y="69">{r}</text><text x={r<10?84:60} y="298">{-r}</text>
    {rings.map((radius,k)=><circle key={k} cx="220" cy="178" r={radius*scale} stroke="currentColor" strokeDasharray="4 5" fill="none" opacity=".52"/>)}
    {trail.length>1&&<polyline points={trail.map(pair).join(" ")} stroke={jade} strokeWidth="2" fill="none" strokeDasharray="4 3"/>}
    {trail.map(([x,y],k)=><circle key={k} data-step={k} cx={X(x)} cy={Y(y)} r="3.3" fill={jade}/>)}
    <polyline points={"220,178 "+pair(start)} className={s.other}/>
    <polyline points={"220,178 "+pair(result)} className={s.line}/>
    <circle data-input cx={X(start[0])} cy={Y(start[1])} r="9.5" fill="none" stroke={copper} strokeWidth="3"/>
    <circle data-output cx={X(result[0])} cy={Y(result[1])} r="6" className={s.partner}/>
  </>;
}
