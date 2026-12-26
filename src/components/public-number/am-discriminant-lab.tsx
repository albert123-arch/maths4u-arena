import {useId,useState} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {discriminantData,type AmDiscModel} from "@/lib/public-am-discriminant-tools";
import s from "./curve-plane.module.css";

export default function AmDiscriminantLab({model,values,change}:ActivityProps<AmDiscModel>){
  const id=useId();
  const {initial,current,width,height:extent,contact,report}=discriminantData(model,values);
  const [zoom,setZoom]=useState(false);
  const closeUp=Math.max(0.5,Math.ceil(3*Math.abs(current.vertex?.y??0))/2);
  const height=zoom?Math.min(extent,closeUp):extent;
  const scale=model==="amRescale";
  const limit=contact===null?24:18;
  const X=(x:number)=>235+174*x/width,Y=(y:number)=>135-106*y/height;
  function path(f:(x:number)=>number){
    const l=f(-width),r=f(width);
    return "M61 "+Y(l)+" Q235 "+Y(2*f(0)-(l+r)/2)+" 409 "+Y(r);
  }
  const v=current.vertex;
  return <div className={s.lab}>
    <p><strong>y = {current.expression}</strong></p>
    <svg viewBox="0 0 450 271" role="img" aria-label={"y = "+current.expression+". "+report}>
      <defs><clipPath id={id}><rect x="61" y="29" width="348" height="212"/></clipPath></defs>
      {[-1,-0.5,0,0.5,1].map(t=><g key={t}>
        <path className={s.grid} d={"M"+X(width*t)+" 29v212 M61 "+Y(height*t)+"h348"}/>
        <text x={X(width*t)} y="263" textAnchor="middle">{width*t}</text>
        {Math.abs(t)===1&&<text x="53" y={Y(height*t)+5} textAnchor="end">{height*t}</text>}
      </g>)}
      <path className={s.axis} d="M61 135h357l-6 -5m6 5l-6 5 M235 241V13l-5 7m5 -7l5 7"/>
      <text x="424" y="140">x</text><text x="246" y="19">y</text>
      <g clipPath={"url(#"+id+")"}>
        {v&&<path className={s.guide} d={"M"+X(v.x)+" 29v212"} opacity=".4"/>}
        {scale&&values[3]!==1&&<path className={s.other} d={path(initial.f)}/>}
        <path className={s.line} d={path(current.f)}/>
      </g>
      {current.roots.map(x=><circle key={x} data-root={x} cx={X(x)} cy="135" r="6" className={s.point}/>)}
    </svg>
    {scale?<div>
      <p>Original y = {initial.expression} · multiplier {values[3]}</p>
      {[-2,0,1,2].map(n=><button key={n} type="button" aria-pressed={values[3]===n} onClick={()=>change(3,n)}>× {n}</button>)}
    </div>:<div>
      <button type="button" onClick={()=>change(2,values[2]-1)} disabled={values[2]-1< -limit}>Lower by 1</button>
      {contact===null?<button type="button" onClick={()=>change(1,-values[1])}>Reflect in y-axis</button>:
        <button type="button" onClick={()=>change(2,contact)}>Move to contact</button>}
      <button type="button" onClick={()=>change(2,values[2]+1)} disabled={values[2]+1>limit}>Raise by 1</button>
    </div>}
    {(zoom||v&&closeUp<extent)&&<button type="button" onClick={()=>setZoom(!zoom)} aria-pressed={zoom}>
      {zoom?"Restore scale":"Zoom at the x-axis"}</button>}
    <table><caption>Compare the two terms</caption>
      <thead><tr><th scope="col">Graph</th><th scope="col">b²</th><th scope="col">4ac</th><th scope="col">D</th></tr></thead>
      <tbody>{(scale?[initial,current]:[current]).map(({a,b,c,D},i)=>
        <tr key={i}><th scope="row">{scale&&!i?"Original":"Current"}</th><td>{b*b}</td><td>{4*a*c}</td><td>{D??"n/a"}</td></tr>)}</tbody>
    </table>
    {current.D===null&&<p>The coefficient of x² is zero. {current.description}</p>}
  </div>;
}
