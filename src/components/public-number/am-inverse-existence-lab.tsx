import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {bubbleY} from "@/lib/public-am-mapping-functions-tools";
import {inverseExistence,existenceDrag,type AmInverseExistenceModel} from "@/lib/public-am-inverse-existence-tools";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof inverseExistence>;
const copper="var(--copper)",jade="var(--jade)",paper="var(--page)";
function Undo({d}:{d:Extract<Trial,{kind:"arrows"}>}){
  const y=(i:number)=>bubbleY(i-1,4);
  return <g>
    <text x="84" y="45">Inputs</text><text x="356" y="45">Outputs</text>
    {d.inputs.map(x=>{
      const fx=d.rule[x-1],lit=fx===d.selected,colour=lit?copper:jade;
      return <g key={x} data-return={lit} opacity={lit?1:.68}>
        <path d={"M108 "+y(x)+"C186 "+y(x)+" 254 "+y(fx)+" 332 "+y(fx)} stroke={colour} strokeWidth={lit?4:2.5} fill="none"/>
        <path d={d.back?"M108 "+y(x)+"l14 -7v14Z":"M332 "+y(fx)+"l-14 -7v14Z"} fill={colour}/>
      </g>;
    })}
    {[d.inputs,d.images].map((list,col)=>[1,2,3,4].map(n=>{
      const chosen=col?n===d.selected:d.matches.includes(n);
      return <g key={col+"-"+n} transform={"translate("+(col?356:84)+" "+y(n)+")"} opacity={list.includes(n)?1:.42}>
        <circle r="22" fill={paper} stroke={chosen?copper:"currentColor"} strokeWidth={chosen?4:1.5} strokeDasharray={list.includes(n)?undefined:"5 4"}/>
        <text y="6">{n}</text>
      </g>;
    }))}
  </g>;
}

function Sweep({d}:{d:Extract<Trial,{kind:"plot"}>}){
  const X=(x:number)=>58+336*(x-d.xmin)/(d.xmax-d.xmin),Y=(y:number)=>82+212*(d.top-y)/(d.top-d.bottom);
  const xs=d.trig?[-90,0,90,180,270,360]:[-2,-1,0,1,2].map(t=>d.h+t);
  const ys=[0,1,2,3,4].map(i=>d.bottom+(d.top-d.bottom)*i/4);
  const path=(lo:number,hi:number)=>"M"+Array.from({length:181},(_,i)=>{
    const t=lo+(hi-lo)*i/180;
    return X(t).toFixed(2)+" "+Y(d.f(t)).toFixed(2);
  }).join("L");
  return <g>
    <text x="220" y="54">{d.domain}</text>
    {xs.map(t=><g key={t}>
      <path d={"M"+X(t)+" 82V294"} className={t?s.grid:s.axis}/>
      <text x={X(t)} y="322">{d.label(t)}</text>
    </g>)}
    {ys.map(y=><g key={y}>
      <path className={y?s.grid:s.axis} d={"M58 "+Y(y)+"H394"}/>
      <text x="27" y={Y(y)+6}>{y}</text>
    </g>)}
    <text x="419" y={Y(0)+5}>x</text><text x="26" y="60">y</text>
    {(d.lo!==d.xmin||d.hi!==d.xmax)&&<path className={s.guide} opacity=".35" d={path(d.xmin,d.xmax)}/>}
    {d.pair&&<path className={s.guide} opacity=".5" d={"M"+X(d.h)+" 82V294"}/>}
    <path data-domain className={s.line} d={path(d.lo,d.hi)}/>
    {[...new Set([d.lo,d.hi])].map(t=><circle key={t} className={s.partner} r="5" cx={X(t)} cy={Y(d.f(t))}/>)}
    <path className={s.other} data-level={d.level} d={"M58 "+Y(d.level)+"H394"}/>
    {d.matches.map(x=><g key={x}>
      <path d={"M"+X(x)+" "+Y(d.level)+"V294"} className={s.guide} opacity=".55"/>
      <circle data-meeting cx={X(x)} cy={Y(d.level)} r="7" className={s.point}/>
    </g>)}
  </g>;
}

export default function AmInverseExistenceLab({model,values,change}:ActivityProps<AmInverseExistenceModel>){
  const d=inverseExistence(model,values),last=values.length-1,check=d.view===2;
  const arrows=d.kind==="arrows";
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    change(arrows||d.trig?2:last-1,existenceDrag(d,p.x,p.y));
  }
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle"
      aria-label={check?d.report:d.header+". "+(arrows?"":d.domain+". ")+d.note}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}}
      style={{touchAction:"none",cursor:"grab"}}>
      <text x="220" y="21">{d.header}</text>
      {arrows?<Undo d={d}/>:<Sweep d={d}/>}
      <text x="220" y="354">{d.note}</text>
      <text x="220" y="388">{check?d.result:"Can every output be reversed?"}</text>
    </svg>
    <div>
      {arrows&&<>
        <button type="button" onClick={()=>change(3,1-values[3])}>{d.back?"Forward arrows":"Reverse arrows"}</button>
        <button type="button" onClick={()=>change(0,(values[0]+1)%4)}>Next map</button>
        <button type="button" onClick={()=>change(1,(values[1]+1)%5)}>{values[1]===4?"Restore all":"Omit input "+(values[1]+1)}</button>
      </>}
      {!arrows&&d.scan&&<button type="button" onClick={()=>change(0,(values[0]+1)%6)}>Next graph</button>}
      {!arrows&&d.pair&&<button type="button" onClick={()=>change(0,1-values[0])}>{values[0]?"Use square":"Use modulus"}</button>}
      {!arrows&&d.trim&&<>
        <button type="button" onClick={()=>change(1,values[1]?0:2)}>{values[1]?"Remove left":"Restore left"}</button>
        <button type="button" onClick={()=>change(2,values[2]?0:2)}>{values[2]?"Remove right":"Restore right"}</button>
      </>}
      {!arrows&&d.trig&&<>
        <button type="button" onClick={()=>change(0,1-values[0])}>{values[0]?"Use sine":"Use cosine"}</button>
        <button type="button" onClick={()=>change(1,(values[1]+1)%7)}>Next interval</button>
        <button type="button" onClick={()=>change(3,1-values[3])}>{values[3]?"Degrees":"Radians"}</button>
      </>}
    </div>
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={d.view===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    {d.view>0&&<p>{d.explain}</p>}
    {check&&<p data-existence>{d.report}</p>}
  </div>;
}
