import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {mixedTrial,mixedProbe,mixedTicks,type AmMixedTrigModel} from "@/lib/public-am-mixed-trig-tools";
import {toRadians} from "@/lib/public-am-radians-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof mixedTrial>;
const jade="var(--jade)",copper="var(--copper)";
const cross=(x:number,y:number)=><path data-blocked transform={"translate("+x+" "+y+")"} d="M-6 -6L6 6M-6 6L6 -6" stroke={copper} strokeWidth="3"/>;
const marker=(x:number,y:number)=><circle cx={x} cy={y} r="6.5" className={s.partner} data-mixed-root/>;
function RatioPlot({d}:{d:Trial}){
  const X=(t:number)=>220+80*t,F=(t:number)=>d.a*t*t+d.b*t+d.c;
  const min=Math.min(-1,F(-d.b/(2*d.a))),max=Math.max(1,F(-2),F(2));
  const Y=(y:number)=>261-163*(y-min)/(max-min);
  const t=d.position;
  return <g>
    <rect x="140" y="82" width="160" height="194" fill={jade} opacity=".15"/>
    <path d={"M49 "+Y(0)+"H391M220 82V276"} className={s.axis}/>
    <text x="409" y={Y(0)+5}>t</text>
    <text x="27" y="100">P(t)</text>
    {[-2,-1,0,1,2].map(x=><g key={x}>
      <path d={"M"+X(x)+" 82V276"} className={s.grid}/>
      <text x={X(x)} y="301">{x}</text>
    </g>)}
    <polyline className={s.line} points={Array.from({length:129},(_,i)=>X(i/32-2)+","+Y(F(i/32-2))).join(" ")}/>
    <path d={"M"+X(t)+" 81V276"} className={s.guide}/>
    <circle cx={X(t)} cy={Y(F(t))} r="4.5" className={s.point}/>
    {d.kept.map(x=><g key={x}>{marker(X(x),Y(0))}</g>)}
    {d.rejected.map(x=><g key={x}>{cross(X(x),Y(0))}</g>)}
  </g>;
}

function Cuts({d}:{d:Trial}){
  const X=(x:number)=>52+x/d.end*336;
  const pairs=Array.from({length:241},(_,n)=>d.getPair(d.h+d.k*d.end*n/240));
  const values=pairs.flat(),lo=Math.min(-.5,...values),hi=Math.max(.5,...values);
  const Y=(y:number)=>262-164*(y-lo)/(hi-lo);
  const at=(x:number)=>Y(d.getPair(d.k*x+d.h)[0]),probe=X(d.position);
  const excluded=!d.right&&Math.abs(pairs[240][0]-pairs[240][1])<1e-8;
  return <g>
    <path d={"M52 "+Y(0)+"H388M52 86V276"} className={s.axis}/>
    {mixedTicks(lo,hi).map(y=><text key={y} x="24" y={Y(y)+6}>{y}</text>)}
    {([0,1] as const).map(i=><polyline key={i} className={i?s.other:s.line}
      points={pairs.map((v,n)=>X(d.end*n/240)+","+Y(v[i])).join(" ")}/>)}
    <path d={"M"+probe+" 86V276"} className={s.guide}/>
    {d.getPair(d.k*d.position+d.h).map((t,i)=><circle key={i} cx={probe} cy={Y(t)} r="4" fill={i?copper:jade}/>)}
    {d.roots.map(x=><circle key={x} data-mixed-root cx={X(x)} cy={at(x)} r="6" className={s.dot}/>)}
    {excluded&&<circle data-open cx={X(d.end)} cy={at(d.end)} r="6" fill="var(--page)" stroke={copper} strokeWidth="2"/>}
    {[0,d.end/2,d.end].map(x=><text key={x} x={X(x)} y="302">{d.angle(x)}</text>)}
    <text x="413" y={Y(0)+6}>x</text>
  </g>;
}

function Directions({d}:{d:Trial}){
  const X=(x:number)=>220+95*Math.cos(toRadians(x)),Y=(x:number)=>182-95*Math.sin(toRadians(x));
  return <g>
    <path d="M92 182H348M220 79V286" className={s.axis}/>
    <circle cx="220" cy="182" r="95" className={s.line}/>
    <path d={"M220 182L"+X(d.position)+" "+Y(d.position)} className={s.other}/>
    <circle cx={X(d.position)} cy={Y(d.position)} r="4" fill="currentColor"/>
    {d.forbidden.filter(x=>x<360).map(t=><g key={t}>{cross(X(t),Y(t))}</g>)}
    {d.roots.filter(x=>x<360).map(t=><g key={t}>{marker(X(t),Y(t))}</g>)}
    <text x="374" y="187">{d.angle(0)}</text><text x="62" y="187">{d.angle(180)}</text>
    <text x="220" y="308">One point per direction</text>
  </g>;
}

function Filter({d}:{d:Trial}){
  const X=(x:number)=>52+x*336/360;
  const inputs=d.division?[...d.roots,...d.forbidden]:d.roots;
  return <g>
    <text x="220" y="102">After clearing the denominator</text>
    <text x="220" y="201">In the original equation</text>
    <path d="M52 137H388M52 243H388" className={s.axis}/>
    {inputs.map(x=><g key={x}>
      <path d={"M"+X(x)+" 137V243"} className={s.grid}/>
      <circle data-candidate cx={X(x)} cy="137" r="5" fill="currentColor"/>
    </g>)}
    <path d={"M"+X(d.position)+" 215V273"} className={s.guide}/>
    {d.forbidden.map(x=><g key={x}>{cross(X(x),243)}</g>)}
    {d.roots.map(x=><g key={x}>{marker(X(x),243)}</g>)}
    {[0,90,180,270,360].map(x=><text key={x} x={X(x)} y="300">{d.angle(x)}</text>)}
  </g>;
}
export default function AmMixedTrigLab({model,values,change}:ActivityProps<AmMixedTrigModel>){
  const d=mixedTrial(model,values),last=values.length-1,mode=values[last];
  const card=d.mix?0:1,count=d.mix?6:d.holes?4:d.partner?8:9;
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    if(d.partner){
      if(Math.hypot(x-220,y-182)>10)change(last-2,Math.round(((Math.atan2(182-y,x-220)+2*Math.PI)%(2*Math.PI))*12/Math.PI));
    }else change(last-2,mixedProbe(x,d.plane));
  }
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle" aria-label={d.header+". "+d.note+". "+d.bounds+". "+d.probeLabel+(mode===2?". "+d.report:"")}
      style={{cursor:"grab",touchAction:"none"}}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}}>
      <text x="220" y="26">{d.header}</text>
      <text x="220" y="58">{d.note+" · "+d.bounds}</text>
      {d.plane?<RatioPlot d={d}/>:d.partner?<Directions d={d}/>:d.holes?<Filter d={d}/>:<Cuts d={d}/>}
      <text x="220" y="344">{d.probeLabel}</text>
      <text x="220" y="384">{mode===2?d.size:d.plane?"Which roots can be ratios?":d.holes?"Which candidates survive?":"Count distinct inputs"}</text>
    </svg>
    <div>
      <button type="button" onClick={()=>change(card,(values[card]+1)%count)}>Next equation</button>
      {d.mix?<button type="button" onClick={()=>change(1,values[1]%3+1)}>Next multiplier</button>:
        <button type="button" onClick={()=>change(0,(values[0]+1)%(d.holes?3:2))}>{d.holes?"Next denominator":"Switch ratio"}</button>}
      <button type="button" onClick={()=>change(last-3,Number(!d.right))}>{d.right?"Exclude":"Include"} right end</button>
      <button type="button" onClick={()=>change(last-1,Number(!d.rad))}>{d.rad?"Use degrees":"Use radians"}</button>
    </div>
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={mode===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    {mode>0&&<>
      <p><LessonFormula tex={d.rule}/></p>
      <p>{d.explain}</p>
      {!d.plane&&!d.mix&&<p>{d.formula}</p>}
    </>}
    {mode===2&&<p data-mixed-result>{d.report}</p>}
  </div>;
}
