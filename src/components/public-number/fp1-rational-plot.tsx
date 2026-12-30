import {useId} from "react";
import {curvePieces,type Curve,type RationalSketch} from "@/lib/public-fp1-rational";
import s from "./curve-plane.module.css";
import {copper} from "./am-vector-plane";

export function RationalPlot({p}:{p:RationalSketch}){
  const id="rational"+useId().replace(/[^a-z0-9]/gi,"");
  const sx=p.xStep??1,sy=p.yStep??1,X=(x:number)=>228+29*x/sx,Y=(y:number)=>166-20*y/sy;
  const curve=(role:string,fn:Curve,style:string,split=true)=>
    curvePieces(p,fn,split).map((part,h)=><polyline key={role+h} className={style} data-curve={role}
      points={part.map(([x,y])=>X(x).toFixed(2)+","+Y(y).toFixed(2)).join(" ")}/>);
  const px=p.probe,py=px===undefined?null:p.at(px);
  return <>
    <defs><clipPath id={id}><rect x="54" y="46" width="348" height="240"/></clipPath></defs>
    {Array.from({length:13},(_,k)=>k-6).map(k=><g key={k}>
      <path className={k?s.grid:s.axis} d={"M"+X(k*sx)+" 46V286M54 "+Y(k*sy)+"H402"}/>
      {k%2===0&&<>
        <text x={X(k*sx)} y="311">{k*sx}</text>
        <text x="25" y={Y(k*sy)+6}>{k*sy}</text>
      </>}
    </g>)}
    <text x="423" y="172">x</text><text x="228" y="42">y</text>
    <g clipPath={"url(#"+id+")"}>
      {p.poles?.map(x=><path key={x} data-pole={x} d={"M"+X(x)+" 46V286"} className={s.other}/>)}
      {p.asymptote&&curve("asymptote",p.asymptote,s.other,false)}
      {p.compare&&curve("comparison",p.compare,s.guide,false)}
      {curve("function",p.at,s.line)}
      {p.second&&curve("second",p.second,s.line)}
      {px!==undefined&&<path data-slice={px} opacity=".7" d={"M"+X(px)+" 46V286"} className={s.guide}/>}
      {px!==undefined&&py!==null&&<circle cx={X(px)} cy={Y(py)} r="6" className={s.partner}/>}
      {p.points?.map(([x,y],h)=><circle key={h} data-feature={x+","+y} cx={X(x)} cy={Y(y)} r="5.5" className={s.point}/>)}
      {p.holes?.map(([x,y],h)=><circle key={h} data-hole={x+","+y} cx={X(x)} cy={Y(y)} r="6.5"
        fill="var(--page)" stroke={copper} strokeWidth="3"/>)}
    </g>
    {p.bands?.map(({from,to,left,right},h)=>{
      const a=from===null?54:X(from),b=to===null?402:X(to);
      return <g key={h} data-solution-band={h} transform="translate(0 325)">
        <path d={"M"+a+" 0H"+b} stroke={copper} strokeWidth="4" fill="none"/>
        {from===null?<path d="M62 -5L54 0L62 5" fill="none" stroke={copper} strokeWidth="3"/>:
          <circle cx={a} r="4.5" stroke={copper} strokeWidth="2" fill={left?copper:"var(--page)"}/>}
        {to===null?<path d="M394 -5L402 0L394 5" fill="none" stroke={copper} strokeWidth="3"/>:
          <circle cx={b} r="4.5" stroke={copper} strokeWidth="2" fill={right?copper:"var(--page)"}/>}
      </g>;
    })}
  </>;
}
