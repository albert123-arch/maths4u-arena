import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {challengeTrial,challengeSnap,type AmChallengingFunctionsModel} from "@/lib/public-am-challenging-functions-tools";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof challengeTrial>;
const jade="var(--jade)",copper="var(--copper)",paper="var(--page)";
function Radical({d}:{d:Extract<Trial,{kind:"curve"}>}){
  const X=(x:number)=>220+x*34,Y=(y:number)=>254-31*y;
  const parts=d.inside?[[d.left,d.right]]:[[-5,d.left],[d.right,5]];
  return <g>
    {[0,1,2,3,4,5,6].map(y=><g key={y}>
      <path className={y?s.grid:s.axis} d={"M50 "+Y(y)+"H390"}/><text x="25" y={Y(y)+6}>{y}</text>
    </g>)}
    {Array.from({length:11},(_,i)=>i-5).map(x=>
      <path className={x?s.grid:s.axis} key={x} d={"M"+X(x)+" 68V254"}/>)}
    <text x="220" y="53">y</text><text x="414" y="259">x</text>
    {parts.map(([a,b])=>{
      const path=Array.from({length:121},(_,i)=>{
        const x=a+(b-a)*(1-Math.cos(i*Math.PI/120))/2;
        return X(x).toFixed(2)+" "+Y(Math.sqrt(Math.max(0,d.rad(x)))).toFixed(2);
      }).join("L");
      return <path data-radical key={a} className={s.line} d={"M"+path}/>;
    })}
    {[d.left,d.right].map(x=><circle key={x} className={s.partner} r="6" cx={X(x)} cy={Y(0)}/>)}
    {d.y!==null&&<circle data-on-curve className={s.point} r="7" cx={X(d.x)} cy={Y(d.y)}/>}
  </g>;
}
function Diagram({d}:{d:Exclude<Trial,{kind:"curve"}>}){
  if(d.kind==="wave"){
    const X=(x:number)=>139+0.9*x,Y=(y:number)=>176-23*(y-1);
    return <g>
      <path className={s.grid} d="M58 176H382M139 119V233"/>
      {[0,1].map(n=><path key={n} className={n===Number(d.left)?s.line:s.other}
        d={"M"+Array.from({length:91},(_,i)=>{
          const t=180*n+2*i-90;
          return X(t)+" "+Y(d.f(t)).toFixed(2);
        }).join("L")}/>)}
      <path className={s.guide} d={"M58 "+Y(d.y)+"H382"}/>
      <circle r="6" className={s.partner} cx={X(d.original)} cy={Y(d.y)}/>
      <circle r="9" fill="none" stroke={copper} strokeWidth="3" cx={X(d.trial)} cy={Y(d.y)} data-angle={d.trial}/>
      <text x="220" y="256">{d.note}</text>
    </g>;
  }
  if(d.kind==="power"){
    const X=(x:number)=>220+(x-d.h)*70;
    return <g>
      <text x="220" y="162">Allowed returns</text>
      <path className={s.grid} d="M58 201H382"/>
      <path stroke={jade} strokeWidth="4" d={"M220 201h"+(d.left?-162:162)}/>
      {[-2,-1,0,1,2].map(t=><g key={t}>
        <path className={s.axis} d={"M"+X(d.h+t)+" 196v10"}/>
        <text x={X(d.h+t)} y="237">{d.h+t}</text>
      </g>)}
      {d.valid&&<>
        <circle r="6" className={s.partner} cx={X(d.original)} cy="201"/>
        <circle data-trial={d.permitted?"allowed":"excluded"} r="10" stroke={copper} strokeWidth="3" fill="none" cx={X(d.trial)} cy="201"/>
      </>}
    </g>;
  }
  return <g>
    <text x="220" y="154">{d.kind==="log"?"Check the logarithm input":"Inputs to avoid"}</text>
    {Array.from({length:d.hi-d.lo+1},(_,n)=>n+d.lo).map(x=>{
      const accepted=d.kind==="log"?x>d.k:!d.holes.includes(x);
      const t=50+(x-d.lo)*340/(d.hi-d.lo);
      return <g key={x} transform={"translate("+t+" 191)"}>
        <circle r="15" fill={paper} stroke={accepted?jade:copper} strokeWidth="2"/>
        <text y="6">{x}</text>
        {!accepted&&<path data-excluded d="M-12 12L12 -12" stroke={copper} strokeWidth="2.5"/>}
      </g>;
    })}
    <text x="220" y="246">{d.kind==="log"?"g takes inputs above "+d.k:d.detail}</text>
  </g>;
}
function Steps({d}:{d:Exclude<Trial,{kind:"curve"}>}){
  const values=d.values,step=324/(values.length-1),w=values.length===4?40:63;
  return <g>
    <text x="220" y="49">{d.second}</text>
    {values.map((v,i)=><g key={i} transform={"translate("+(58+step*i)+" 93)"}>
      <rect x={-w+6} y="-19" width={2*w-12} height="38" rx="8" stroke={i===0?jade:copper} strokeWidth="2" fill={paper}/>
      <text y="6" data-value>{v==="no value"?"×":v}</text>
      {i<values.length-1&&<>
        <text x={step/2} y="-10">{d.operations[i]}</text>
        <path className={s.axis} d={"M"+w+" 0H"+(step-w)+"l-8 -6m8 6l-8 6"}/>
      </>}
    </g>)}
    <Diagram d={d}/>
  </g>;
}

export default function AmChallengingFunctionsLab({model,values,change}:ActivityProps<AmChallengingFunctionsModel>){
  const d=challengeTrial(model,values),last=values.length-1,check=d.view===2;
  const input=d.kind==="curve"||d.kind==="wave"?3:d.kind==="power"&&!d.reverse?3:d.kind==="cycle"?2:4;
  const X=(x:number)=>50+(x-d.lo)*340/(d.hi-d.lo);
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()).x;
    change(input,challengeSnap(x,d.lo,d.hi));
  }
  const power=d.header.match(/^(.*)\^\((.*)\)(.*)$/);
  const note=d.kind==="wave"?d.values.join(" → "):d.note;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle" aria-label={check?d.report:d.header+". "+note}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}}
      style={{touchAction:"none",cursor:"grab"}}>
      <text x="220" y="25">{power?<>{power[1]}<tspan dy="-7" fontSize="14">{power[2]}</tspan><tspan dy="7">{power[3]}</tspan></>:d.header}</text>
      {d.kind==="curve"?<Radical d={d}/>:<Steps d={d}/>}
      <path className={s.axis} d="M50 282H390"/>
      {Array.from({length:d.hi-d.lo+1},(_,n)=>n+d.lo).map(t=><g key={t}>
        <path className={s.axis} d={"M"+X(t)+" 276v12"}/>
        <text x={X(t)} y="315">{d.kind==="power"&&d.reverse?["0","½","1","2","4","16"][t]:t}</text>
      </g>)}
      <circle className={s.partner} data-control={d.probe} r="8" cx={X(d.probe)} cy="282"/>
      <text x="220" y="350">{note}</text>
      <text x="220" y="386">{check?d.detail:d.kind==="curve"?"Where is the root real?":"Check the whole domain"}</text>
    </svg>
    <div>
      {d.kind==="curve"?<button type="button" onClick={()=>change(2,1-values[2])}>Reverse difference</button>:
        d.kind==="cycle"?<button type="button" onClick={()=>change(1,(values[1]+1)%6)}>Next chain</button>:
          <button type="button" onClick={()=>change(last-1,1-values[last-1])}>Swap order</button>}
      {d.kind==="log"&&<button type="button" onClick={()=>change(3,values[3]===1?-1:values[3]+1)}>Next final shift</button>}
      {(d.kind==="power"||d.kind==="wave")&&<button type="button" onClick={()=>change(2,1-values[2])}>Other return</button>}
      {d.kind==="wave"&&<button type="button" onClick={()=>change(4,1-values[4])}>{values[4]?"Degrees":"Radians"}</button>}
    </div>
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={d.view===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    {d.view>0&&<p>{d.explain}</p>}
    {check&&<p data-challenge>{d.report}</p>}
  </div>;
}
