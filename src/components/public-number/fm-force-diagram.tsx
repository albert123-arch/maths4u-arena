import type {Balance} from "@/lib/public-fm-balance";
import {motionValue as f} from "@/lib/public-m1-motion";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const X=(x:number)=>60+x*40,Y=(y:number)=>170-y*40;
export function ForceDiagram({d,arm=false}:{d:Balance;arm?:boolean}){
  const P=X(d.pivot);
  return <>
    <text x="220" y="49">x right · y up · marks every 1 m</text>
    <path d="M60 170H380" className={s.axis} strokeWidth="5"/>
    {Array.from({length:9},(_,i)=><path key={i} className={s.axis} d={"M"+X(i)+" 163v14"}/>)}
    {d.terms.map(t=>{
      const {fx,fy,x,y,magnitude,foot}=t,a=X(x),b=Y(y);
      if(magnitude<1e-8)return null;
      const length=32+1.6*magnitude,colour=fy<0?copper:jade;
      const dx=fx/magnitude,dy=-fy/magnitude;
      return <g key={t.name} data-force={t.name}>
        {y!==0&&<path d={"M"+a+" 170V"+b} className={s.axis}/>}
        {arm&&<g data-arm="">
          <path d={"M"+a+" "+b+"L"+X(foot[0])+" "+Y(foot[1])} className={s.guide} opacity=".6"/>
          <path d={"M"+P+" 170L"+X(foot[0])+" "+Y(foot[1])} className={s.other}/>
          <circle cx={X(foot[0])} cy={Y(foot[1])} r="4" fill={copper}/>
        </g>}
        <g transform={"translate("+a+" "+b+") rotate("+Math.atan2(dy,dx)*180/Math.PI+")"}>
          <path d={"M-"+length+" 0H-5"} stroke={colour} strokeWidth="4"/>
          <path d="M0 0L-13 -7V7Z" fill={colour}/>
        </g>
        <text x={a-(length+17)*dx} y={b-(length+17)*dy+6}>{t.name}</text>
      </g>;
    })}
    <circle cx={P} cy="170" r="5.5" fill={paper} stroke="currentColor" strokeWidth="2.5"/>
    <text x="220" y="292">Pivot O at x = {f(d.pivot)} m</text>
    <text x="220" y="317">{arm?"Dashed arm to the force line":"Forces labelled · lengths schematic"}</text>
  </>;
}
