import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {cubicPieces} from "@/lib/public-am-cubic-graphs-tools";
import {waveTrace} from "@/lib/public-am-amplitude-period-tools";
import {modulusWaveTrial,cubicProbe,turnProbe,scaleProbe,type AmModulusWavesModel} from "@/lib/public-am-modulus-waves-tools";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof modulusWaveTrial>;
const paper="var(--page)",accent="var(--copper)";
function Plot({d}:{d:Trial}){
  const cubic=d.kind==="cubic",fold=d.fit||d.mode===2;
  const X=cubic?(x:number)=>226+x*72:(x:number)=>46+x;
  const ticks=cubic?[-2,-1,0,1,2]:[0,90,180,270,360];
  const top=cubic?Math.max(...[d.d,d.target].flatMap(u=>[-2.5,2.5,...u.turning].map(u.value))):Math.max(d.high,d.a);
  const step=Math.ceil(top/2),Y=(y:number)=>(fold?272:170)-y*(fold?100:50)/step;
  const levels=fold?[0,1,2]:[-2,-1,0,1,2];
  function path(absolute:boolean,target:boolean){
    if(d.kind==="cubic"){
      const pieces=cubicPieces(target?d.target:d.d,-2.5,2.5,absolute);
      return "M46 "+Y(pieces[0].start)+pieces.map(p=>{
        const w=(p.r-p.l)/3;
        return "C"+X(p.l+w)+" "+Y(p.left)+" "+X(p.r-w)+" "+Y(p.right)+" "+X(p.r)+" "+Y(p.end);
      }).join("");
    }
    const pts=target?waveTrace(d.family,d.height,d.rate,d.c,0,360,0):waveTrace(d.fn,d.a,d.b,d.c,0,360,0);
    return "M"+pts[0].map(([x,y])=>X(x)+" "+Y(absolute?Math.abs(y):y).toFixed(2)).join("L");
  }
  return <g>
    {levels.map(l=><g key={l}>
      <path d={"M46 "+Y(l*step)+"H406"} className={l?s.grid:s.axis}/>
      <text x="22" y={Y(l*step)+6}>{l*step}</text>
    </g>)}
    {ticks.map(t=><g key={t}>
      <path d={"M"+X(t)+" 65V275"} className={t?s.grid:s.axis}/>
      <text x={X(t)} y="301">{d.kind==="cubic"?t:d.angle(t)}</text>
    </g>)}
    <text x={X(0)} y="52">y</text><text x="424" y={Y(0)+5}>x</text>
    {d.mode!==0&&<path className={s.line} data-image d={path(true,false)}/>}
    {d.mode!==2&&<path className={s.other} data-signed d={path(false,false)}/>}
    {d.fit&&<path className={s.other} data-goal d={path(true,true)}/>}
    {d.zeros.map(x=><circle key={x} data-contact r="4" cx={X(x)} cy={Y(0)} fill={paper} stroke="currentColor" strokeWidth="2"/>)}
    {d.kind==="cubic"&&d.fit&&<>
      <circle cx={X(d.x)} cy={Y(d.mark)} r="9" fill="none" stroke={accent} strokeWidth="3"/>
      <circle cx={X(d.x)} cy={Y(Math.abs(d.y))} r="5" className={s.partner}/>
    </>}
    {!d.fit&&<>
      {d.mode===1&&d.y<0&&<path data-move className={s.guide} d={"M"+X(d.x)+" "+Y(d.y)+"V"+Y(-d.y)}/>}
      {d.mode!==2&&<circle cx={X(d.x)} cy={Y(d.y)} r="6" className={s.point}/>}
      {d.mode!==0&&<circle cx={X(d.x)} cy={Y(Math.abs(d.y))} r="6" className={s.partner}/>}
    </>}
    {d.fit&&<g data-scale={d.trial}>
      <text x="42" y="360">Scale</text>
      <path d="M106 354H346" className={s.axis}/>
      {[1,2,3].map(n=><g key={n}>
        <circle cx={106+120*(n-1)} cy="354" r="14" fill={paper} stroke={d.trial===n?accent:"currentColor"} strokeWidth={d.trial===n?5:1}/>
        <text x={106+120*(n-1)} y="360">{n}</text>
      </g>)}
    </g>}
  </g>;
}

export default function AmModulusWavesLab({model,values,change}:ActivityProps<AmModulusWavesModel>){
  const d=modulusWaveTrial(model,values),last=values.length-1,check=d.view===2;
  const cubic=d.kind==="cubic",fn=d.fit?1:0,rate=d.fit?3:2,rad=d.fit?last-1:last-2;
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()).x;
    if(d.fit)change(2,scaleProbe(x));
    else if(cubic)change(2,cubicProbe(x));
    else change(last-3,turnProbe(x));
  }
  const hint=d.fit?"Match the dashed graph":"What happens at each zero?";
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle"
      aria-label={check?d.report:d.header+". "+d.note+(d.fit?" "+d.detail:"")}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}}
      style={{cursor:"grab",touchAction:"none"}}>
      <text x="220" y="24">{d.header}</text>
      <Plot d={d}/>
      <text x="220" y={d.fit?327:344}>{d.note}</text>
      <text x="220" y="393">{check?d.result:hint}</text>
    </svg>
    {!d.fit&&<div>{["Original","Both graphs","Modulus only"].map((l,i)=>
      <button type="button" key={l} aria-pressed={d.mode===i} onClick={()=>change(last-1,i)}>{l}</button>)}</div>}
    {cubic?<div>
      <button type="button" onClick={()=>change(0,(values[0]+1)%4)}>Next cubic</button>
      <button type="button" onClick={()=>change(d.fit?3:1,1-values[d.fit?3:1])}>Reverse sign</button>
    </div>:<div>
      <button type="button" onClick={()=>change(fn,1-values[fn])}>{values[fn]?"Use sine":"Use cosine"}</button>
      {model!=="amShiftFold"&&<button type="button" onClick={()=>change(rate,values[rate]%3+1)}>Next multiplier</button>}
      <button type="button" onClick={()=>change(rad,1-values[rad])}>{values[rad]?"Degrees":"Radians"}</button>
      {d.fit&&<button type="button" onClick={()=>change(0,(values[0]+1)%6)}>Next target</button>}
      {model==="amShiftFold"&&<button type="button" onClick={()=>change(1,0)}>Clear shift</button>}
    </div>}
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={d.view===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    {d.view>0&&<p>{d.explain}</p>}
    {check&&<p data-wave-fold>{d.report}</p>}
  </div>;
}
