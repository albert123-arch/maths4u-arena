import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {angleIn,inverseTrial,projectRatio,reciprocals,regular,snapProjection,snapRadians,switchRatio,type AmReciprocalTrigModel} from "@/lib/public-am-reciprocal-trig-tools";
import {turnArc,toDegrees} from "@/lib/public-am-radians-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Props=ActivityProps<AmReciprocalTrigModel>;
const jade="var(--jade)",copper="var(--copper)";
type Drawing={header:string;note:string;summary:string;prompt:string;report:string;reason:string[];picture:React.ReactNode};

function cards([i,p,q]:number[],check:boolean):Drawing{
  const d=switchRatio(i,p,q),other=[...regular,...reciprocals][d.mate];
  const fraction=(x:number,a:number,b:number,colour:string)=><g transform={"translate("+x+" 165)"}>
    <rect x="-59" y="-78" width="118" height="156" rx="10" stroke={colour} strokeWidth="2" fill={colour} fillOpacity=".07"/>
    <text y="-18" style={{fontSize:28}}>{a}</text>
    <path d="M-33 0H33" stroke={colour} strokeWidth="3"/>
    <text y="40" style={{fontSize:28}}>{b}</text>
  </g>;
  return {...d,note:p===0?"Check the zero first":"Keep the sign when you flip",prompt:"Does the second ratio exist?",
    picture:<g data-given={d.from}>
      <text x="112" y="71">{[...regular,...reciprocals][i]} θ</text>
      <text x="328" y="71">{other} θ</text>
      {fraction(112,p,q,jade)}
      <path d="M185 165H254l-11 -8m11 8l-11 8" className={s.span}/>
      {check&&p!==0&&d.valid?fraction(328,p<0?-q:q,Math.abs(p),copper):
        <text x="328" y="174" data-exclusion={check?d.to:undefined}>{check?d.to:"?"}</text>}
      <text x="220" y="285">{check?d.valid?p?"Product = 1":"Division by zero":"Outside the range":"Test the starting value"}</text>
    </g>};
}

function projection([a,axis]:number[],check:boolean):Drawing{
  const d=projectRatio(a,axis);
  const r=118/Math.max(1,Math.abs(d.k??1)),x=d.x*r,y=-d.y*r;
  const tx=d.u===null?null:d.u*r,ty=d.v===null?null:-d.v*r;
  const length=140,dx=d.x*length,dy=-d.y*length;
  return {...d,note:check?d.note:"Follow the line through O",prompt:"Which ray reaches the tangent?",
    picture:<g transform="translate(220 180)">
      <path d="M-146 0H146M0 -140V140" className={s.axis} style={{opacity:.4}}/>
      <circle r={r} className={s.grid} style={{opacity:.8,strokeWidth:2}}/>
      <line x1={d.vertical?r:-145} x2={d.vertical?r:145} y1={d.vertical?-136:-r} y2={d.vertical?136:-r} className={s.span}/>
      <line x1={-dx} x2={dx} y1={-dy} y2={dy} className={s.guide}/>
      {tx!==null&&ty!==null&&<g data-intersection={(d.k??0)<0?"back":"front"}>
        <line x1={0} y1={0} x2={tx} y2={ty} className={s.other}/>
        <circle cx={tx} cy={ty} r="11" fill="none" stroke={copper} strokeWidth="3"/>
      </g>}
      <line x1={0} y1={0} x2={x} y2={y} className={s.line}/>
      <circle r="4" className={s.dot}/>
      <circle r="6" cx={x} cy={y} className={s.partner} data-direction={a}/>
      <text x="163" y="6">x</text><text x="-21" y="-126">y</text>
    </g>};
}

function calculator(model:"amInverseKeys"|"amRadianDial"|"amSignedQuadrants",values:number[],check:boolean):Drawing{
  const d=inverseTrial(model,values);
  const arm=(a:number,kind:string)=><g transform={"rotate("+(-toDegrees(a))+")"} data-ray={kind}>
    <line x1="0" y1="0" x2="109" y2="0" className={kind==="trial"?s.span:s.line}/>
    {kind==="trial"?<circle cx="109" cy="0" r="5" className={s.point}/>:<circle cx="109" cy="0" r="9" fill="none" stroke={jade} strokeWidth="3"/>}
  </g>;
  const reading=d.response===null?"No real result":toDegrees(d.response).toFixed(4)+"°";
  const prompt=d.signed?"Does the sign match?":d.key?"Which key is correct?":"Match to the nearest 0.01 rad";
  return {...d,prompt,picture:<g>
    {d.key&&<g>
      <rect x="92" y="55" width="256" height="73" rx="6" fill={jade} fillOpacity=".11" stroke={jade}/>
      <text x="220" y="84">{d.note}</text>
      <text x="220" y="111" data-screen={reading}>{reading}</text>
    </g>}
    <g transform={d.signed?"translate(220 180)":d.key?"translate(154 282)":"translate(154 248)"}>
      {d.signed?<g>
        <circle r="109" className={s.grid} style={{opacity:.65,strokeWidth:2}}/>
        <path d="M-137 0H137M0 -137V137" className={s.axis}/>
        {check&&d.possibilities.map(n=>{
          const t=angleIn(d.alpha,n);
          return <circle key={n} cx={109*Math.cos(t)} cy={-109*Math.sin(t)} r="12" fill="none" stroke={jade} strokeWidth="3" data-match={n}/>;
        })}
        <path transform={"scale("+(Math.cos(d.theta)<0?-1:1)+" "+(Math.sin(d.theta)<0?-1:1)+")"} className={s.span} d={turnArc(toDegrees(d.alpha),42)}/>
        {arm(d.theta,"trial")}
        {["I","II","III","IV"].map((l,n)=><text key={l} x={[115,-115,-115,115][n]} y={n<2?-94:103}>{l}</text>)}
      </g>:<g>
        <path className={s.axis} d="M0 -125V0H125"/>
        <path className={s.guide} d={turnArc(90,109)}/>
        {d.dial&&<g>
          {Array.from({length:16},(_,i)=><path key={i} d={i%5?"M103 0H109":"M96 0H109"} transform={"rotate("+(-toDegrees(i/10))+")"} className={s.axis}/>)}
          <text x="109" y="26">0</text><text x="-34" y="-107">π/2</text>
          <text x="93" y="-93">π/4</text>
          <text x="66" y="59" data-trial={values[2]}>{d.trial.toFixed(2)} rad · {toDegrees(d.trial).toFixed(1)}°</text>
        </g>}
        {arm(d.alpha,"target")}
        {d.dial?arm(d.trial,"trial"):d.response!==null&&arm(d.response,"trial")}
      </g>}
      <circle r="4" className={s.dot}/>
    </g>
  </g>,note:d.key?"Target ring · calculator point":d.dial?"Target ring · trial point":d.note};
}

export default function AmReciprocalTrigLab({model,values,change}:Props){
  const mode=values.at(-1)!,check=mode===2,pair=model==="amReciprocalPairs",line=model==="amTangentProjection";
  const dial=model==="amRadianDial",key=model==="amInverseKeys",signed=model==="amSignedQuadrants";
  const d=pair?cards(values,check):line?projection(values,check):calculator(model,values,check);
  const [i,j,h]=values,dragging=line||dial;
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    const x=p.x-(line?220:154),y=(line?180:248)-p.y;
    if(Math.hypot(x,y)<15||(dial&&x<=0&&y<=0))return;
    if(line)change(0,snapProjection(x,y));
    if(dial)change(2,snapRadians(x,y));
  }
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle" aria-label={d.header+". "+d.note+". "+(check?d.report:d.prompt)}
      style={dragging?{touchAction:"none",cursor:"grab"}:undefined}
      onPointerDown={dragging?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={dragging?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="26">{d.header}</text>
      {d.picture}
      <text x="220" y="348">{d.note}</text>
      <text x="220" y="385">{check?d.summary:d.prompt}</text>
    </svg>
    {pair?<div>
      <button type="button" onClick={()=>change(0,(i+3)%6)}>Change partner</button>
      <button type="button" onClick={()=>change(1,-j)}>Change sign</button>
    </div>:line?<div>
      <button type="button" onClick={()=>change(0,(i+90)%360)}>Quarter turn</button>
      <button type="button" onClick={()=>change(1,1-j)}>{j?"Use x = 1":"Use y = 1"}</button>
    </div>:<div>
      {reciprocals.map((t,n)=><button type="button" key={t} aria-pressed={i===n} onClick={()=>change(0,n)}>{t}</button>)}
      <button type="button" onClick={()=>change(1,j%16+1)}>Next card</button>
    </div>}
    {key&&<div>{regular.map((t,n)=><button key={t} type="button" aria-pressed={h===n} onClick={()=>change(2,n)}>{t}⁻¹</button>)}</div>}
    {dial&&<div>
      <button type="button" disabled={!h} onClick={()=>change(2,h-1)}>−0.01 rad</button>
      <button type="button" disabled={h===157} onClick={()=>change(2,h+1)}>+0.01 rad</button>
    </div>}
    {signed&&<div>
      <button type="button" onClick={()=>change(2,1-h)}>Change sign</button>
      <button type="button" onClick={()=>change(3,values[3]%4+1)}>Next quadrant</button>
    </div>}
    <div>{["Explore","Explain","Check values"].map((l,i)=>
      <button type="button" key={l} aria-pressed={mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {check&&<p data-reciprocal-result>{d.report}</p>}
  </div>;
}
