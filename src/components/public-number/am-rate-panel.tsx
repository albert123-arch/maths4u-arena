import {useId} from "react";
import s from "./curve-plane.module.css";

type Reading=(t:number)=>number|null;
type PanelProps={
  label:string;top:number;bottom:number;left:number;right:number;limit:number;
  ticks:[number,string][];x:number;fn:Reading;gaps?:number[];
  show?:boolean;slope?:number|null;chord?:{step:number;rate:number};
};

// A missing sample breaks the trace. The guide positions split it even between samples.
export function RatePanel({label,top,bottom,left,right,limit,ticks,x,fn,gaps=[],show=true,slope,chord}:PanelProps){
  const id=useId(),mid=(top+bottom)/2;
  const X=(t:number)=>54+(t-left)*332/(right-left),Y=(y:number)=>mid-y*(mid-top-6)/limit;
  const vertical=(t:number)=>"M"+X(t)+" "+top+"V"+bottom;
  const point=fn(x);
  function line(m:number,y:number){
    return "M54 "+Y(y+m*(left-x))+"L386 "+Y(y+m*(right-x));
  }
  function trace(){
    let path="",pen=false,previous=left;
    for(let i=0;i<=288;i++){
      const t=left+i*(right-left)/288,val=fn(t);
      if(val===null||!Number.isFinite(val)){pen=false;previous=t;continue;}
      if(gaps.some(g=>previous<g&&g<=t))pen=false;
      const ordinate=Math.min(5*limit,Math.max(-5*limit,val));
      path+=(pen?"L":"M")+X(t).toFixed(2)+" "+Y(ordinate).toFixed(2);
      pen=true;previous=t;
    }
    return path;
  }
  const next=chord?fn(x+chord.step):null;
  return <g data-panel={label}>
    <defs><clipPath id={id}><rect x="54" y={top} width="332" height={bottom-top}/></clipPath></defs>
    <text x="220" y={top-7}>{label}</text>
    <path className={s.grid} d={"M54 "+top+"H386V"+bottom+"H54Z"}/>
    <path className={s.axis} d={"M54 "+mid+"H386"}/>
    <text x="46" y={top+10} textAnchor="end">{limit}</text>
    <text x="46" y={bottom-1} textAnchor="end">−{limit}</text>
    <text x="405" y={mid+6}>x</text>
    {ticks.map(([t,name])=><g key={t}>
      <path d={vertical(t)} className={t===0?s.axis:s.grid}/>
      <text x={X(t)} y={bottom+20}>{name}</text>
    </g>)}
    <g clipPath={"url(#"+id+")"}>
      {gaps.map(g=><path key={g} data-gap d={vertical(g)} className={s.guide}/>)}
      {show&&<path data-trace d={trace()} className={s.line}/>}
      {point!==null&&slope!=null&&<path data-tangent d={line(slope,point)} className={s.other}/>}
      {point!==null&&chord&&<path data-chord d={line(chord.rate,point)} className={s.axis}/>}
      {chord&&next!==null&&<circle cx={X(x+chord.step)} cy={Y(next)} className={s.dot} r="4"/>}
    </g>
    {point!==null&&Math.abs(point)<=limit*1.001&&<circle data-reading cx={X(x)} cy={Y(point)} className={s.point} r="5"/>}
  </g>;
}
