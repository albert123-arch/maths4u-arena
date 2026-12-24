import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {type UnrollCircle8Model,rolling,showLength,undoRim,piNames,piEstimate,outlines} from "@/lib/public-s8-the-circumference-of-a-circle-tools";

function Border({v}:{v:number[]}){
  const [d,b,k,stage]=v,r=d/2;
  const w=k===4?d+b:k===2?r:d,h=k===4?d:k===3?r+b:k===5?r/2:r;
  const unit=Math.min(370/w,165/h);
  const arc=(radius:number)=>"a"+radius+" "+radius+" 0 0 1 "+(2*radius)+" 0";
  const curve=k===4?"M"+r+" "+d+"a"+r+" "+r+" 0 0 1 0 -"+d+" M"+(r+b)+" 0a"+r+" "+r+" 0 0 1 0 "+d:
    k===2?"M0 0A"+r+" "+r+" 0 0 1 "+r+" "+r:
    "M0 "+(k===5?r/2:r)+(k===5?arc(r/2)+arc(r/2):arc(r));
  const straight=k===4?"M"+r+" 0h"+b+" M"+r+" "+d+"h"+b:k===3?"M0 "+r+"v"+b+"h"+d+"v-"+b:
    k===2?"M0 0V"+r+"H"+r:"M0 "+h+"h"+d;
  const join=k===3?"M0 "+r+"h"+d:k===4?"M"+r+" 0v"+d+" M"+(r+b)+" 0v"+d:"";
  return <svg viewBox="0 0 430 248" role="img" aria-label={outlines[k-1]+". "+["Outline","Straight edges","Curved edges","Complete boundary"][stage]}>
    <text x="215" y="22" textAnchor="middle">{outlines[k-1]}</text>
    <g transform={"translate("+(215-w*unit/2)+" "+(126-h*unit/2)+") scale("+unit+")"}>
      {join&&<path d={join} vectorEffect="non-scaling-stroke" className={s.guide} opacity=".45"/>}
      <path d={straight} vectorEffect="non-scaling-stroke" className={stage===0?s.axis:stage===2?s.grid:s.line}/>
      <path d={curve} vectorEffect="non-scaling-stroke" className={stage===0?s.axis:stage===1?s.grid:s.span}/>
    </g>
    <text x="215" y="238" textAnchor="middle">{k===5?"Total width ":"Diameter "}{d}{k===3||k===4?" · straight side "+b:""}</text>
  </svg>;
}
export default function UnrollCircle8Lab({model,values:v,change}:ActivityProps<UnrollCircle8Model>){
  const [d,t,e,step]=v;
  if(model==="s8OuterEdge")return <div className={s.lab}>
    <Border v={v}/>
    {["Outline","Straight edges","Curved edges","Both"].map((x,i)=><button key={x} type="button" aria-pressed={step===i} onClick={()=>change(3,i)}>{x}</button>)}
    <button type="button" onClick={()=>change(2,e%5+1)}>Next outline</button>
  </div>;
  if(model==="s8UndoRim"){
    const result=undoRim(v);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 400 245" aria-label={"Circumference "+d+". "+(e?"Half of the diameter":"Divide the rim by "+piNames[t])}>
        <circle cx="200" cy="120" r="85" className={s.line}/>
        <path d="M115 120H285" className={s.guide}/>
        <path d={e?"M200 120H285":"M115 120H285"} className={s.span}/>
        <circle cx="200" cy="120" r="4" className={s.dot}/>
        <text x="200" y="22" textAnchor="middle">C = {d} · using {piNames[t]}</text>
        <text x="200" y="232" textAnchor="middle">{e?"Radius ":"Diameter "}{showLength(e?result.r:result.d,4)}</text>
      </svg>
      <button type="button" onClick={()=>change(2,1-e)}>{e?"Show diameter":"Show radius"}</button>
      <button type="button" onClick={()=>change(1,(t+1)%4)}>Next approximation</button>
    </div>;
  }
  if(model==="s8PiTable")return <div className={s.lab}>
    <svg viewBox="0 0 416 100" role="img" aria-label={"Lengths for diameter "+d+". Selected "+piNames[t]}>
      {piNames.map((name,i)=><g key={name}>
        <text x="115" y={20+24*i} textAnchor="end">{name}</text>
        <path d={"M125 "+(15+i*24)+"h"+(88*piEstimate(d,i).length/d)} className={i===t?s.span:s.axis}/>
      </g>)}
    </svg>
    <table><caption>Diameter {d}</caption><thead><tr><th>Use</th><th>Length</th>{step===1&&<th>Error*</th>}</tr></thead>
      <tbody>{piNames.map((name,i)=>{
        const {length,error}=piEstimate(d,i);
        return <tr key={name}><th scope="row"><button type="button" aria-pressed={i===t} onClick={()=>change(1,i)}>{name}</button></th>
          <td>{length.toFixed(e)}</td>{step===1&&<td>{showLength(error,5)}</td>}</tr>;
      })}</tbody>
    </table>
    {step===1&&<p>* Difference from calculator π before rounding, shown to at most five places.</p>}
    <button type="button" aria-pressed={!!step} onClick={()=>change(3,1-step)}>Show errors</button>
  </div>;
  const x=64+100*Math.PI*t/360,{travel,measured,ratio}=rolling(v);
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 226" aria-label={"Rolled "+t+" degrees, travelling "+showLength(travel)+" units. Diameter "+d}>
      <path d="M64 125H390" className={s.axis}/>
      <path d={"M64 125H"+x} className={s.span}/>
      {[0,1,2,3].map(i=><g key={i} transform={"translate("+(64+i*100)+" 125)"}>
        <path d="M0 0V12" className={s.axis}/><text y="34" textAnchor="middle">{showLength(i*d)}</text>
      </g>)}
      <g transform={"translate("+x+" 75) rotate("+t+")"}>
        <circle r="50" className={s.line}/><path d="M0 -50V50" className={s.guide}/>
        <circle cy="50" r="6" className={s.point}/>
      </g>
      <text x="220" y="191" textAnchor="middle">String {showLength(measured)} · diameter {d}</text>
      <text x="220" y="218" textAnchor="middle">Measured ratio ≈ {showLength(ratio,5)}</text>
    </svg>
    <button type="button" onClick={()=>change(1,t===360?0:Math.min(t+90,360))}>{t===360?"Roll back":"Quarter turn"}</button>
    <button type="button" onClick={()=>change(1,360)}>Roll once</button>
  </div>;
}
