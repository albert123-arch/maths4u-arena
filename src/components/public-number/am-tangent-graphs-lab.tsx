import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {tangentGraphTrial,tangentRates,tanGraphCards,branchHeight,gapStep,windowEnd,type AmTangentGraphsModel} from "@/lib/public-am-tangent-graphs-tools";
import {waveNumber,waveTrace} from "@/lib/public-am-amplitude-period-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof tangentGraphTrial>;
function Branches({d,trial}:{d:Data;trial:number}){
  const X=(x:number)=>46+360*(x-d.left)/(d.right-d.left),Y=(y:number)=>180-11*y;
  const vline=(x:number)=>"M"+X(x)+" 81V279",hline=(y:number)=>"M46 "+Y(y)+"H406";
  const ticks=(d.crop||d.branch?[0,.25,.5,.75,1]:[0,.5,1]).map(t=>d.left+t*(d.right-d.left));
  const plot=(a:number,c:number,base=false)=>waveTrace(2,a,d.b,c,d.lo,d.hi,9).map((piece,i)=>
    <polyline key={i} data-branch={base?"base":"wave"} className={base?s.guide:s.line}
      points={piece.map(([x,y])=>X(x).toFixed(2)+","+Y(y).toFixed(2)).join(" ")}/>);
  const shown=!d.branch||d.mode===2;
  return <g>
    {[-9,-6,-3,0,3,6,9].map(y=><g key={y}>
      <path d={hline(y)} className={y?s.grid:s.axis}/>
      <text x="19" y={Y(y)+6}>{waveNumber(y)}</text>
    </g>)}
    {ticks.map(x=><g key={x}>
      <path className={x===0?s.axis:s.grid} d={vline(x)}/>
      <text x={X(x)} y="309" data-axis-mark={x}>{d.axis(x)}</text>
    </g>)}
    <text x="424" y="186">x</text>
    {d.crop&&<g>
      <rect x={X(d.lo)} y="81" width={X(d.hi)-X(d.lo)} height="198" fill="var(--jade)" opacity=".12"/>
      {[d.lo,d.hi].map(x=><g key={x} data-boundary={x}>
        <path d={vline(x)} className={s.grid}/>
        <path d={"M"+(X(x)-7)+" 291l7 -10 7 10Z"} fill="var(--copper)"/>
      </g>)}
    </g>}
    {d.poles.map((x,i)=><g key={x}>
      <path className={s.other} d={vline(x)}/>
      <text x={X(x)} y="65" data-asymptote={x}>{d.labels[i]}</text>
    </g>)}
    {d.scale&&plot(1,0,true)}
    {shown&&plot(d.a,d.c)}
    {d.slice&&<path className={s.span} d={hline(d.level)} data-level={d.level}/>}
    {shown&&!d.slice&&d.marks.map(p=>p.y!==null&&
      <circle key={p.n} cx={X(p.x)} cy={Y(p.y)} r="4.5" className={s.partner} data-landmark={p.n}/>)}
    {d.slice&&d.mode===2&&d.hits.map(p=>
      <circle key={p.n} cx={X(p.x)} cy={Y(d.level)} r="6.5" className={s.point} data-hit={p.x}/>)}
    {d.gaps&&<g data-probe={d.at.x}>
      {d.at.y===null?<path d={"M"+(X(d.at.x)-7)+" 78h14l-7 10Z"} fill="var(--copper)"/>:<>
        <path d={vline(d.at.x)} className={s.guide}/>
        <circle cx={X(d.at.x)} cy={Y(d.at.y)} r="7" className={s.point}/>
      </>}
    </g>}
    {d.branch&&<g>
      <path d={vline(d.at.x)} className={s.guide}/>
      <circle cx={X(d.at.x)} cy={Y(trial)} r="8" stroke="var(--copper)" strokeWidth="3" fill="none" data-trial={trial}/>
    </g>}
  </g>;
}

export default function AmTangentGraphsLab({model,values,change}:ActivityProps<AmTangentGraphsModel>){
  const d=tangentGraphTrial(model,values),{mode,gaps,branch,scale,crop,slice}=d;
  const [i,j,k]=values,movable=gaps||branch||crop;
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    if(gaps)change(2,gapStep(p.x));
    if(branch)change(2,branchHeight(p.y));
    if(crop){
      const end=windowEnd(p.x);
      change(end<=0?1:2,end);
    }
  }
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle"
      aria-label={d.header+". "+d.note+". "+(d.labels.length?"Asymptotes at "+d.labels.join(", ")+". ":"")+(mode===2?d.report:d.prompt)}
      style={movable?{touchAction:"none",cursor:"grab"}:undefined}
      onPointerDown={movable?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={movable?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="28">{d.header}</text>
      <Branches d={d} trial={k}/>
      <text x="220" y="347">{d.note}</text>
      <text x="220" y="384">{mode===2?d.summary:d.prompt}</text>
    </svg>
    <div>
      {gaps||scale?<button type="button" onClick={()=>change(scale?1:0,(scale?j:i)%tangentRates.length+1)}>Next multiplier</button>:
        <button type="button" onClick={()=>change(0,i%tanGraphCards.length+1)}>Next curve</button>}
      <button type="button" onClick={()=>change(values.length-2,Number(!d.rad))}>{d.rad?"Use degrees":"Use radians"}</button>
    </div>
    <div>
      {(gaps||slice)&&<button type="button" onClick={()=>change(1,(j+1)%(gaps?2:3))}>Next interval</button>}
      {branch&&<button type="button" onClick={()=>change(1,j===1?-1:j+1)}>Next point</button>}
      {scale&&<>
        <button type="button" onClick={()=>change(0,i%4+1)}>Next height</button>
        <button type="button" disabled={k===-3} onClick={()=>change(2,k-1)}>Move down</button>
        <button type="button" disabled={k===3} onClick={()=>change(2,k+1)}>Move up</button>
      </>}
      {crop&&<>
        <button type="button" disabled={k===1} onClick={()=>change(2,k-1)}>Trim right</button>
        <button type="button" disabled={k===6} onClick={()=>change(2,k+1)}>Extend right</button>
      </>}
      {slice&&<button type="button" onClick={()=>change(2,k===1?-1:k+1)}>Next level</button>}
    </div>
    <div>{["Explore","Explain","Check values"].map((l,i)=>
      <button key={l} type="button" aria-pressed={mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {mode===2&&<>
      <p data-branch-result>{d.report}</p>
      <table>
        <caption>Landmarks and excluded inputs</caption>
        <thead><tr><th scope="col">x</th><th scope="col">y</th></tr></thead>
        <tbody>{d.marks.map(p=><tr key={p.n}><th scope="row">{d.axis(p.x)}</th>
          <td>{p.y===null?"Asymptote":waveNumber(p.y)}</td></tr>)}</tbody>
      </table>
    </>}
  </div>;
}
