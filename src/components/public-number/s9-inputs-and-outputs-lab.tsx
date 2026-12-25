import type {ActivityProps} from "@/lib/public-activities";
import {functionMap9,type Inputs9Model} from "@/lib/public-s9-inputs-and-outputs-tools";
import s from "./curve-plane.module.css";

export default function Inputs9Lab({values:v,change}:ActivityProps<Inputs9Model>){
  const [x,p,a,b,h,order,mode,show]=v;
  const {forward,formula,sample,outputs,inputs,report}=functionMap9(v);
  const operation=["","Keep value","Square","Cube"][p],linear="× "+a+(b>=0?" + "+b:" − "+(-b));
  const u=(n:number)=>43+(n+5)*28.8;
  const xx=Array.from({length:161},(_,i)=>i/16-5);
  const yy=xx.flatMap(t=>mode===4?[forward(t),forward(t,1-order)]:[forward(t)]);
  const low=Math.min(...yy,0,h),high=Math.max(...yy,0,h),w=(t:number)=>205-174*(t-low)/(high-low||1);
  const curve=(k:number)=>xx.map(t=>u(t)+","+w(forward(t,k))).join(" ");
  const targetY=(i:number)=>131+44*(i-(outputs.length-1)/2);
  const mapped=sample.find(r=>r.i===x);
  return <div className={s.lab}>
    <p>y = {formula}</p>
    {["Machine","Mapping","Graph","Compare order"].map((name,j)=><button key={name} type="button" aria-pressed={mode===j+1} onClick={()=>change(6,j+1)}>{name}</button>)}
    {mode===1?<svg viewBox="0 0 360 192" role="img" aria-label={"Machine taking "+x+" to "+forward(x)}>
      {[order?linear:operation,order?operation:linear].map((op,i)=><g key={i} transform={"translate(0 "+(30+i*74)+")"}>
        <rect x="92" y="0" width="176" height="40" rx="8" className={s.line}/>
        <text x="180" y="26" textAnchor="middle">{op}</text>
        <path d="M180 -23v20l-5 -6m5 6l5 -6" className={s.axis}/>
        <text x="210" y="-6">{i?(order?a*x+b:x**p):x}</text>
      </g>)}
      <text x="180" y="178" textAnchor="middle">Output {forward(x)}</text>
    </svg>:mode===2?<svg role="img" aria-label={sample.map(r=>r.i+" maps to "+r.y).join(", ")} viewBox="0 0 360 249">
      <text x="25" y="19">Input</text><text x="252" y="19">Output</text>
      {sample.map(({i,y},j)=>{
        const to=targetY(outputs.indexOf(y)),from=43+44*j;
        return <g key={i}>
          <text x="45" y={from+6} textAnchor="middle">{i}</text>
          <path className={i===x?s.line:s.axis} d={"M75 "+from+"L222 "+to+"H247l-7 -5m7 5l-7 5"}/>
        </g>;
      })}
      {outputs.map((y,i)=><g key={y}><text x="260" y={targetY(i)+6}>{y}</text>
        {mapped?.y===y&&<path d={"M258 "+(targetY(i)+11)+"h70"} className={s.span}/>}</g>)}
    </svg>:<svg role="img" aria-label={"Graph of "+formula+" with horizontal target "+h+" and point "+x+", "+forward(x)} viewBox="0 0 360 250">
      <path className={s.axis} d={"M43 "+w(0)+"H331M187 24V214"}/>
      <text x="12" y="18">{high}</text><text x="12" y="224">{low}</text>
      <path className={s.guide} d={"M43 "+w(h)+"H331"}/>
      <polyline className={s.line} points={curve(order)}/>
      {mode===4&&<polyline className={s.other} points={curve(1-order)}/>}
      <circle className={s.partner} r="6" cx={u(x)} cy={w(forward(x))}/>
      {!!show&&inputs.filter(t=>Math.abs(t)<=5).map(t=><circle key={t} className={s.point} r="6" cx={u(t)} cy={w(h)}/>)}
      {[-5,-3,0,3,5].map(t=><text key={t} x={u(t)} y="244" textAnchor="middle">{t}</text>)}
    </svg>}
    <p>Input {x} → {forward(x)} · target y = {h}</p>
    {mode===4&&<p>Dashed · reversed order gives {forward(x,1-order)} at x = {x}</p>}
    <button type="button" aria-pressed={!!order} onClick={()=>change(5,1-order)}>Swap operations</button>
    <button type="button" aria-pressed={!!show} onClick={()=>change(7,1-show)}>Find inputs</button>
    {!!show&&<p>{report}</p>}
  </div>;
}
