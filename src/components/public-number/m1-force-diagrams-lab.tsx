import type {ActivityProps} from "@/lib/public-activities";
import {forceTrial,m1ForceDiagramsLabs,type M1ForceDiagramsModel} from "@/lib/public-m1-force-diagrams-tools";
import {Force,ForcePlane} from "./m1-force-plane";
import {copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function M1ForceDiagramsLab({model,values,change}:ActivityProps<M1ForceDiagramsModel>){
  const t=forceTrial(model,values),a=t.link*Math.PI/180;
  const tick=(n:number)=>t.weight?n+2:t.contact?n*5+"°":t.connection?n*10+"°":(n+1)*10;
  return <ForcePlane activity={m1ForceDiagramsLabs[model]} trial={t} values={values} change={change} guide={t.guide} tick={tick}>
    {t.weight&&<>
      {t.j?<path className={s.guide} d="M180 44H260M220 44V180"/>:<path d="M79 190H361" className={s.axis}/>}
      <Force angle={90} length={1.04*t.W} label={t.j?"T":"R"}/>
      <Force angle={-90} length={1.04*t.W} label="W" colour={copper}/>
    </>}
    {t.contact&&<>
      <g transform={"translate(220 180) rotate("+(-t.angle)+")"}>
        <path className={s.axis} d="M-174 10H174"/>
        <path className={s.axis} d="M0 -16H16V0"/>
      </g>
      <Force angle={t.angle+90} length={2*t.R} label="R"/>
      <Force angle={t.j?180+t.angle:t.angle} length={2*t.friction} label="F"/>
      <Force angle={-90} length={100} colour={copper} label="W"/>
    </>}
    {t.connection&&<>
      <path d={"M220 180l"+143*Math.cos(a)+" "+(-143*Math.sin(a))}
        className={t.j?s.axis:s.guide}/>
      <circle cx={220+143*Math.cos(a)} cy={180-143*Math.sin(a)} r="6" fill="none" stroke="currentColor" strokeWidth="3"/>
      <Force angle={t.direction} length={93} label={t.j?"P":"T"} colour={t.j?copper:jade}/>
    </>}
    {t.balance&&<>
      <Force angle={90} length={85} label="R"/>
      <Force angle={-90} length={85} label="W" colour={copper}/>
      <Force angle={180} length={1.7*t.left} label="L"/>
      <Force angle={0} length={1.7*t.right} label="P" colour={copper}/>
    </>}
    {t.pair?<>{[t.onA,t.onB].map((v,n)=>{
      if(n===0&&t.j)return null;
      const x=n?320:120;
      return <g key={n}>
        <Force x={x} angle={v>0?0:180} length={Math.abs(v)} label="" colour={n?jade:copper}/>
        <circle cx={x} cy="180" r="4" fill="currentColor"/>
        <text x={x} y="153">{Math.abs(v)} N</text>
        <text x={x} y="218">{n?"B":"A"}</text>
      </g>;
    })}</>:<circle className={s.dot} cx="220" cy="180" r="4"/>}
  </ForcePlane>;
}
