import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {quadraticTrace} from "@/lib/public-am-quadratic-modulus-tools";
import {modulusTrial,foldProbe,guessFromDrag,type AmModulusGraphsModel} from "@/lib/public-am-modulus-graphs-tools";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof modulusTrial>;
const copper="var(--copper)",paper="var(--page)";
function Reflection({d}:{d:Extract<Trial,{zeros:number[]}>}){
  const X=(x:number)=>220+41*x;
  const top=Math.max(6,Math.abs(d.f(-3)),Math.abs(d.f(3))),step=Math.ceil(top/3);
  const limit=3*step,Y=(y:number)=>177-37*y/step;
  const radius=d.parabola?Math.sqrt(limit-d.peak/d.a):0;
  const [lo,hi]=d.parabola?[Math.max(-4,d.vertex-radius),Math.min(4,d.vertex+radius)]:
    [Math.max(-4,d.vertex-limit/Math.abs(d.b)),Math.min(4,d.vertex+limit/Math.abs(d.b))];
  function path(fold:boolean){
    if(d.parabola)return quadraticTrace(d.parabola,lo,hi,fold,X,Y);
    const xs=fold?[lo,d.vertex,hi]:[lo,hi];
    return "M"+xs.map(x=>X(x)+" "+Y(fold?Math.abs(d.f(x)):d.f(x))).join("L");
  }
  return <g>
    {[-3,-2,-1,0,1,2,3].map(i=><g key={i}>
      <path d={"M56 "+Y(i*step)+"H384"} className={i?s.grid:s.axis}/>
      <text x="28" y={Y(i*step)+5}>{i*step}</text>
      <path d={"M"+X(i)+" 66V288"} className={i?s.grid:s.axis}/>
      <text x={X(i)} y="313">{i}</text>
    </g>)}
    <text x="408" y="183">x</text><text x="238" y="57">y</text>
    {d.mode!==0&&<path className={s.line} d={path(true)} data-fold/>}
    {d.mode!==2&&<path className={s.other} d={path(false)} data-inner/>}
    {d.zeros.map(x=><circle key={x} data-zero r="4" cx={X(x)} cy={Y(0)} fill={paper} stroke="currentColor" strokeWidth="2"/>)}
    {d.mode===1&&d.y<0&&<path data-reflected className={s.guide} d={"M"+X(d.x)+" "+Y(d.y)+"V"+Y(-d.y)}/>}
    {d.mode!==2&&<circle className={s.point} r="6" cx={X(d.x)} cy={Y(d.y)}/>}
    {d.mode!==0&&<circle className={s.partner} r="6" cx={X(d.x)} cy={Y(Math.abs(d.y))}/>}
  </g>;
}
function Recovery({d}:{d:Extract<Trial,{fitLine:boolean}>}){
  const X=(x:number)=>220+(x-d.h)*120/d.r,Y=(y:number)=>252-y*53/d.unit;
  // Split at the exact zeros. A quadratic segment has its control point at the midpoint in x.
  const path=(a:number)=>{
    const span=d.fitLine?Math.min(1.35,3.45/Math.abs(a)):1.35;
    const cuts=[d.h-d.r*span,d.left,...(d.fitLine?[]:[d.right]),d.h+d.r*span];
    let out="M"+X(cuts[0])+" "+Y(d.graph(cuts[0],a));
    for(let i=1;i<cuts.length;i++){
      const x=cuts[i-1],z=cuts[i],m=(x+z)/2;
      const control=2*d.graph(m,a)-(d.graph(x,a)+d.graph(z,a))/2;
      out+="Q"+X(m)+" "+Y(control)+" "+X(z)+" "+Y(d.graph(z,a));
    }
    return out;
  };
  return <g>
    <text x="220" y="55">{d.clue}</text>
    {[0,1,2,3].map(t=><g key={t}>
      <text x="29" y={Y(t*d.unit)+6}>{t*d.unit}</text>
      <path className={t?s.grid:s.axis} d={"M58 "+Y(t*d.unit)+"H382"}/>
    </g>)}
    {[d.h-d.r,d.h,d.h+d.r].map(x=><g key={x}>
      <path className={x?s.grid:s.axis} d={"M"+X(x)+" 76V252"}/>
      <text x={X(x)} y="279">{x}</text>
    </g>)}
    <text x="408" y="257">x</text><text x="29" y="68">y</text>
    <path className={s.line} d={path(d.guess)} data-trial/>
    <path className={s.other} d={path(d.target)} data-target/>
    <circle cx={X(d.x)} cy={Y(d.y)} r="10" stroke={copper} fill="none" strokeWidth="3"/>
    <circle cx={X(d.x)} cy={Y(d.trial)} r="6" className={s.partner} data-trial-height={d.trial}/>
    <text x="220" y="314">Dashed target · solid trial</text>
  </g>;
}

export default function AmModulusGraphsLab({model,values,change}:ActivityProps<AmModulusGraphsModel>){
  const d=modulusTrial(model,values),last=values.length-1,mode=values[last],check=mode===2;
  const fit=d.match!==undefined;
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    if(fit)change(3,guessFromDrag(p.y));
    else change(last-2,foldProbe(p.x));
  }
  const detail=fit?d.clue:["Original line or curve","Both graphs","Modulus only"][d.mode];
  const result=fit?d.match?"Both graphs match":"Trial height "+d.trial:d.clue;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle" aria-label={check?d.report:d.header+". "+detail+". "+d.note}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}}
      style={{cursor:"grab",touchAction:"none"}}>
      <text x="220" y="26">{d.header}</text>
      {fit?<Recovery d={d}/>:<Reflection d={d}/>}
      <text x="220" y="352">{d.note}</text>
      <text x="220" y="385">{check?result:fit?"Match the marked height":"Which outputs change?"}</text>
    </svg>
    {fit?<div>
      <button type="button" onClick={()=>change(3,values[3]%3+1)}>Next magnitude</button>
      <button type="button" onClick={()=>change(4,1-values[4])}>Reverse inner sign</button>
    </div>:<>
      <div>{["Original","Both graphs","Modulus only"].map((s,i)=>
        <button type="button" key={s} aria-pressed={d.mode===i} onClick={()=>change(last-1,i)}>{s}</button>)}</div>
      {d.sample&&<button type="button" onClick={()=>change(0,(values[0]+1)%5)}>Next rule</button>}
      {model==="amVBuilder"&&<button type="button" onClick={()=>change(0,5-values[0])}>Reverse gradient</button>}
      {model==="amFoldRoots"&&<div>
        <button type="button" onClick={()=>change(1,(values[1]+1)%4)}>Next vertex</button>
        <button type="button" onClick={()=>change(2,1-values[2])}>Reverse inner sign</button>
      </div>}
    </>}
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={mode===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    {mode>0&&<p>{d.explain}</p>}
    {check&&<p data-modulus-result>{d.report}</p>}
  </div>;
}
