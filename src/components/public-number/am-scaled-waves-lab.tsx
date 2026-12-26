import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {waveNumber,waveRates,waveTrace} from "@/lib/public-am-amplitude-period-tools";
import {fractionCards,sketchCards,sketchTrial,snapBoundary,snapQuarter,snapSketchY,type AmScaledWavesModel} from "@/lib/public-am-scaled-waves-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof sketchTrial>;
function Plot({d,trialY}:{d:Data;trialY:number}){
  const X=(x:number)=>46+(x-d.left)*360/(d.right-d.left),Y=(y:number)=>180-12*y;
  const vline=(x:number)=>"M"+X(x)+" 72V288",hline=(y:number)=>"M46 "+Y(y)+"H406";
  function curve(wave:Data["wave"],l:number,h:number,dashed=false){
    if(h<=l)return null;
    const [points]=waveTrace(...wave,l,h,10);
    return <polyline className={dashed?s.other:s.line} data-trace={dashed?"guide":"active"}
      points={points.map(([x,y])=>X(x).toFixed(2)+","+Y(y).toFixed(2)).join(" ")}/>;
  }
  const complete=!d.sketch||d.mode===2;
  return <g>
    {[-9,-6,-3,0,3,6,9].map(y=><g key={y}>
      <path d={hline(y)} className={y?s.grid:s.axis}/>
      <text x="20" y={Y(y)+5}>{waveNumber(y)}</text>
    </g>)}
    {[0,1,2,3,4].map(n=>{
      const x=d.left+n*(d.right-d.left)/4;
      return <g key={n}>
        <path className={x===0?s.axis:s.grid} d={vline(x)}/>
        <text x={X(x)} y="311">{d.angle(x)}</text>
      </g>;
    })}
    <text x="424" y="186">x</text>
    {d.crop&&<g>
      <rect x={X(d.lo)} y="72" width={X(d.hi)-X(d.lo)} height="216" fill="var(--jade)" opacity=".10"/>
      <path className={s.guide} d={vline(d.lo)+vline(d.hi)}/>
      {[d.lo,d.hi].map(x=><circle key={x} r="6" cx={X(x)} cy="72" className={s.point} data-limit={x}/>)}
      {curve(d.wave,d.left,d.lo,true)}{curve(d.wave,d.hi,d.right,true)}
    </g>}
    {d.move&&curve(d.trial,d.lo,d.hi,true)}
    {d.fit?<>
      {curve(d.trial,d.lo,d.hi)}
      {curve(d.wave,d.lo,d.hi,true)}
    </>:<>
      {!d.crop&&<path className={s.guide} d={hline(d.c)}/>}
      {curve(d.wave,d.lo,complete?d.hi:Math.max(0,d.x-d.quarter))}
    </>}
    {d.move&&d.samples.map(p=><path key={p.x} className={s.span} d={"M"+X(p.x)+" "+Y(p.y-d.c)+"V"+Y(p.y)}/>)}
    {(!d.fit||d.mode===2)&&d.samples.map(p=>complete||p.x<d.x?
      <circle key={p.x} cx={X(p.x)} cy={Y(p.y)} r="5" className={s.partner} data-sample={waveNumber(p.y)}/>:null)}
    {(d.sketch||d.frac)&&<g>
      <path d={vline(d.x)} className={s.guide}/>
      <circle cx={X(d.x)} cy={Y(d.sketch?trialY:d.y)} r="8" stroke="var(--copper)" strokeWidth="3" fill="none" data-mark={d.index}/>
    </g>}
  </g>;
}

export default function AmScaledWavesLab({model,values,change}:ActivityProps<AmScaledWavesModel>){
  const d=sketchTrial(model,values),{mode,sketch,move,frac,crop,fit}=d;
  const [i,j,k]=values,movable=sketch||frac||crop;
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    if(sketch)change(2,snapSketchY(p.y));
    if(frac)change(1,snapQuarter(p.x));
    if(crop){
      const end=snapBoundary(p.x);
      change(end<=0?1:2,end);
    }
  }
  return <div className={s.lab}>
    <svg viewBox="0 0 440 402" textAnchor="middle" role="img" aria-label={d.header+". "+d.note+". "+(mode===2?d.report:d.prompt)}
      style={movable?{touchAction:"none",cursor:"grab"}:undefined}
      onPointerDown={movable?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={movable?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="32">{d.header}</text>
      <Plot d={d} trialY={k}/>
      <text x="220" y="347">{d.note}</text>
      <text x="220" y="384">{mode===2?d.summary:d.prompt}</text>
    </svg>
    <div>
      {move?<button type="button" onClick={()=>change(0,1-i)}>{i?"Use sine":"Use cosine"}</button>:
        <button type="button" onClick={()=>change(0,i%(frac?fractionCards:sketchCards).length+1)}>{fit?"Next target":"Next curve"}</button>}
      <button type="button" onClick={()=>change(values.length-2,Number(!d.rad))}>{d.rad?"Use degrees":"Use radians"}</button>
    </div>
    <div>
      {(sketch||frac)&&<button type="button" onClick={()=>change(1,(j+1)%5)}>Next point</button>}
      {crop&&<>
        <button type="button" disabled={k<=1} onClick={()=>change(2,k-1)}>Trim right</button>
        <button type="button" disabled={k>=6} onClick={()=>change(2,k+1)}>Extend right</button>
      </>}
      {fit&&<button type="button" onClick={()=>change(2,k%waveRates.length+1)}>Next multiplier</button>}
      {(move||fit)&&<button type="button" onClick={()=>change(1,j%5+1)}>Next height</button>}
      {move&&<button type="button" onClick={()=>change(2,0)}>Undo shift</button>}
    </div>
    <div>{["Explore","Explain","Check values"].map((l,i)=>
      <button type="button" key={l} aria-pressed={mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {mode>0&&d.reason.map((t,i)=><p key={i}><LessonFormula tex={t}/></p>)}
    {mode===2&&<>
      <p data-wave-result>{d.report}</p>
      <table>
        <caption>{crop?"Check endpoints and turns":fit?"Target coordinates":"One full cycle"}</caption>
        <thead><tr><th scope="col">x</th><th scope="col">y</th></tr></thead>
        <tbody>{d.samples.map(p=><tr key={p.x}><th scope="row">{d.angle(p.x)}</th>
          <td>{Number.isInteger(p.y)?"":"≈ "}{waveNumber(p.y)}</td></tr>)}</tbody>
      </table>
    </>}
  </div>;
}
