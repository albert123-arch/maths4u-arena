import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {turningData,type AmTurningModel} from "@/lib/public-am-turning-tools";
import s from "./curve-plane.module.css";

export default function AmTurningLab({model,values,change}:ActivityProps<AmTurningModel>){
  const id=useId();
  const {a,h,k,f,left,right,equation,report}=turningData(model,values);
  const bounded=model==="amBounds";
  const extent=Math.max(10,10*Math.ceil((Math.max(Math.abs(k),Math.abs(f(left)),Math.abs(f(right)))+1)/10));
  const X=(x:number)=>237+30*x,Y=(y:number)=>133-110*y/extent;
  // A quadratic Bézier with a linear x parameter traces this parabola exactly.
  function curve(l:number,r:number){
    const mid=(l+r)/2,control=2*f(mid)-(f(l)+f(r))/2;
    return "M"+X(l)+" "+Y(f(l))+" Q"+X(mid)+" "+Y(control)+" "+X(r)+" "+Y(f(r));
  }
  const points=Array.from(new Set([left,right,...(left<=h&&h<=right?[h]:[])])).sort((x,y)=>x-y);
  return <div className={s.lab}>
    <p><strong>{equation}</strong></p>
    <svg viewBox="0 0 450 270" role="img" aria-label={equation+". Vertex at ("+h+", "+k+"). "+report}>
      <defs><clipPath id={id}><rect x="56" y="14" width="362" height="238"/></clipPath></defs>
      {[-6,-4,-2,0,2,4,6].map(x=><g key={x}>
        <path className={s.grid} d={"M"+X(x)+" 23v220"}/>
        <text x={X(x)} y="264" textAnchor="middle">{x}</text>
      </g>)}
      {[-extent,-extent/2,0,extent/2,extent].map(y=><g key={y}>
        <path className={s.grid} d={"M57 "+Y(y)+"h360"}/>
        <text x="49" y={Y(y)+5} textAnchor="end">{y}</text>
      </g>)}
      <path className={s.axis} d="M57 133h366l-7 -5m7 5l-7 5 M237 243V13l-5 7m5 -7l5 7"/>
      <text x="430" y="138">x</text><text x="248" y="19">y</text>
      <g clipPath={"url(#"+id+")"}>
        <path className={s.guide} d={"M"+X(h)+" 23v220"} opacity=".55"/>
        {bounded&&<path className={s.guide} d={curve(-6,6)} opacity=".4"/>}
        <path className={s.line} d={curve(bounded?left:-6,bounded?right:6)}/>
        {!bounded&&<path className={s.other} d={"M"+X(left)+" "+Y(f(left))+"H"+X(right)}/>}
      </g>
      {points.map(x=><circle key={x} cx={X(x)} cy={Y(f(x))} r="6" className={x===h?s.point:s.partner}/>)}
    </svg>
    <div>
      <button type="button" onClick={()=>change(0,h-0.5)} disabled={h<=-4} aria-label="Move vertex left">←</button>
      <button type="button" onClick={()=>change(3,a>0?1:0)}>Turn over</button>
      <button type="button" onClick={()=>change(0,h+0.5)} disabled={h>=4} aria-label="Move vertex right">→</button>
    </div>
    <p>{bounded?"Allowed interval ["+left+", "+right+"]":"Distance from the vertex along the x-axis · "+values[4]}</p>
    <table>
      <caption>{bounded?"Candidates for the extreme values":"Compare the heights"}</caption>
      <tbody>
        <tr><th scope="row">x</th>{points.map(x=><td key={x}>{x}</td>)}</tr>
        <tr><th scope="row">f(x)</th>{points.map(x=><td key={x}>{f(x)}</td>)}</tr>
      </tbody>
    </table>
  </div>;
}
