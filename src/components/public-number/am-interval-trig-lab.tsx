import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {tangentCuts,waveAngle,waveTrace} from "@/lib/public-am-amplitude-period-tools";
import {intervalTrial,snapCut,type AmIntervalTrigModel} from "@/lib/public-am-interval-trig-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof intervalTrial>;
function Partners({d}:{d:Trial}){
  const y=172-109*d.level;
  return <g>
    <path d="M69 172H371M220 46V297" className={s.axis}/>
    <circle cx="220" cy="172" r="109" className={s.line}/>
    <path d={"M61 "+y+"H379"} className={s.other}/>
    <text x="398" y="177">0{d.rad?"":"°"}</text>
    {d.roots.map(a=>{
      const x=220+109*Math.cos(a*Math.PI/180);
      return <g key={a} data-contact>
        <path d={"M220 172L"+x+" "+y} className={s.guide}/>
        <circle cx={x} cy={y} r="7" className={s.point}/>
      </g>;
    })}
    <text x="220" y="320">Vertical coordinate · sin x</text>
  </g>;
}

function CutPlot({d}:{d:Trial}){
  if(d.impossible)return <g>
    <text x="220" y="106">Can 1 divided by a number be 0?</text>
    <path d="M119 181H321" className={s.line}/>
    <text x="220" y="164">1</text>
    <text x="220" y="213">{d.fn===0?"sin x":"cos x"}</text>
    <text x="220" y="271">The divisor must be non-zero.</text>
  </g>;
  const {lower:a,upper:b,fn,level}=d;
  const max=fn===2||Math.abs(level)>1?2.5:1.25;
  const X=(t:number)=>48+(t-a)*344/(b-a),Y=(y:number)=>176-110*y/max;
  const ticks=[a,(a+b)/2,b],cuts=fn===2?tangentCuts(1,a,b):[];
  return <g>
    {[-1,0,1].map(y=><g key={y}>
      <path d={"M48 "+Y(y)+"H392"} className={y?s.grid:s.axis}/>
      <text x="23" y={Y(y)+6}>{y}</text>
    </g>)}
    {ticks.map((t,i)=><g key={i}>
      <path d={"M"+X(t)+" 62V290"} className={t?s.grid:s.axis}/>
      <text x={X(t)} y="313">{waveAngle(t,d.rad)}</text>
    </g>)}
    {cuts.map(t=><path key={t} d={"M"+X(t)+" 62V290"} className={s.guide} data-pole/>)}
    {waveTrace(fn,1,1,0,a,b,max).map((line,i)=>
      <polyline key={i} points={line.map(([t,y])=>X(t)+","+Y(y)).join(" ")} className={s.line}/>)}
    <path d={"M48 "+Y(level)+"H392"} className={s.other}/>
    <text x="419" y="185">{d.transform?"u":"x"}</text>
    {d.closed.map(t=>d.roots.includes(t)?
      <circle key={t} cx={X(t)} cy={Y(level)} r="6" className={s.point} data-contact/>:
      <circle key={t} cx={X(t)} cy={Y(level)} r="6" fill="var(--page)" stroke="var(--copper)" strokeWidth="3" data-rejected/>)}
  </g>;
}
export default function AmIntervalTrigLab({model,values,change}:ActivityProps<AmIntervalTrigModel>){
  const d=intervalTrial(model,values),last=values.length-1,mode=values[last],check=mode===2;
  const [i,j,k,h]=values,movable=!d.reciprocal;
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    change(d.transform?1:0,snapCut(point.y,d.tan,d.circle));
  }
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle" aria-label={d.header+". "+d.note+". "+(check?d.report:d.prompt)}
      style={movable?{cursor:"grab",touchAction:"none"}:undefined}
      onPointerDown={movable?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={movable?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="28">{d.header}</text>
      {d.circle?<Partners d={d}/>:<CutPlot d={d}/>}
      <text x="220" y="352">{d.note}</text>
      <text x="220" y="386">{check?d.count:d.prompt}</text>
    </svg>
    <div>
      {d.circle&&<button type="button" onClick={()=>change(0,i===6?5:6)}>Compare 0.5 and 0.6</button>}
      {(d.cos||d.tan)&&<button type="button" onClick={()=>change(1,(j+1)%5)}>Next domain</button>}
      {d.cos&&<button type="button" onClick={()=>change(2,k^1)}>{d.left?"Exclude":"Include"} left end</button>}
      {(d.cos||d.tan||d.transform)&&<button type="button" onClick={()=>change(d.transform?4:2,d.cos?k^2:Number(!d.right))}>{d.right?"Exclude":"Include"} right end</button>}
      {d.reciprocal&&<>
        <button type="button" onClick={()=>change(0,(i+1)%3)}>Next function</button>
        <button type="button" onClick={()=>change(1,j===3?6:3)}>{j===3?"Set target to 2":"Set target to zero"}</button>
      </>}
      {d.transform&&<>
        <button type="button" onClick={()=>change(2,5-k)}>Use multiplier {5-k}</button>
        <button type="button" onClick={()=>change(3,h===1?-1:h+1)}>Next shift</button>
      </>}
      <button type="button" onClick={()=>change(last-1,Number(!d.rad))}>{d.rad?"Use degrees":"Use radians"}</button>
    </div>
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={mode===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    {mode>0&&<>
      <p><LessonFormula tex={d.reason}/></p>
      <p>{d.explain}</p>
    </>}
    {check&&<p data-interval-result>{d.report}</p>}
  </div>;
}
