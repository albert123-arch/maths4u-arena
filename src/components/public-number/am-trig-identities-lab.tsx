import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {angleFromDrag,positiveTurn} from "@/lib/public-am-unit-circle-tools";
import {waveAngle,waveNumber} from "@/lib/public-am-amplitude-period-tools";
import {balanceTrial,divideTrial,reduceTrial,crossingTrial,snapSquareLevel,type AmTrigIdentitiesModel} from "@/lib/public-am-trig-identities-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

const jade="var(--jade)",copper="var(--copper)";
function Balance({d}:{d:ReturnType<typeof balanceTrial>}){
  const x=103*d.x,y=-103*d.y;
  return <g>
    <g transform="translate(220 159)">
      <circle r="103" className={s.grid} style={{opacity:.7,strokeWidth:2}}/>
      <path d="M-122 0H122M0 -122V122" className={s.axis}/>
      <path d={"M0 0H"+x} className={s.line}/>
      <path d={"M"+x+" 0V"+y} className={s.span}/>
      <path d={"M0 0L"+x+" "+y} className={s.guide}/>
      <circle r="7" cx={x} cy={y} className={s.point} data-angle={d.a}/>
      <text x="136" y="5">x</text><text x="16" y="-110">y</text>
    </g>
    <rect x="62" y="292" width={316*d.cos2} height="12" rx="2" fill={jade} data-square="cos"/>
    <rect x={62+316*d.cos2} y="292" width={316*d.sin2} height="12" rx="2" fill={copper} data-square="sin"/>
    <circle cx="83" cy="321" r="6" fill={jade}/><text x="115" y="327">cos²</text>
    <circle cx="306" cy="321" r="6" fill={copper}/><text x="337" y="327">sin²</text>
  </g>;
}
function Divide({d}:{d:ReturnType<typeof divideTrial>}){
  const x=198*d.x/d.r,y=-198*d.y/d.r;
  const vertical=d.div==="sin";
  return <g transform="translate(116 272)" data-divisor={d.base}>
    <path d="M0 0H229M0 0V-218" className={s.grid}/>
    {d.x!==0&&d.y!==0&&<path d={"M0 0L"+x+" "+y} className={s.guide}/>}
    <path d={"M0 0H"+x} stroke={vertical?jade:copper} strokeWidth="5"/>
    <path d={"M"+x+" 0V"+y} stroke={vertical?copper:jade} strokeWidth="5"/>
    {x&&y?<path className={s.axis} d={"M"+(x-12)+" 0v-12h12"}/>:null}
    <circle r="5" className={s.dot}/><circle cx={x} cy={y} r="6" className={s.point}/>
    <text x={x/2} y="26">x = {d.x}</text><text x={x+44} y={y/2+5}>y = {d.y}</text>
    {Boolean(x&&y)&&<text x={x/2-31} y={y/2-14}>r = {d.r}</text>}
  </g>;
}
function Reduce({d,check}:{d:ReturnType<typeof reduceTrial>;check:boolean}){
  return <g data-keep={d.chosen}>
    {[d.input,d.rule,check?d.summary:"Collect the terms"].map((l,i)=><g key={i} transform={"translate(220 "+(91+97*i)+")"}>
      <rect x="-177" y="-28" width="354" height="56" rx="9" stroke={i===1?copper:jade} strokeWidth="2" fill={i===1?copper:jade} fillOpacity=".08"/>
      <text y="6">{l}</text>
      {i<2&&<path d="M0 33V62l-6 -7m6 7l6 -7" className={s.axis}/>}
    </g>)}
  </g>;
}

function Crossings({d,check}:{d:ReturnType<typeof crossingTrial>;check:boolean}){
  const X=(x:number)=>52+348*x/d.hi,Y=(y:number)=>d.factor?181-53*y:269-180*y;
  const line=(i:number)=>Array.from({length:241},(_,n)=>{
    const x=n*d.hi/240;
    return X(x).toFixed(2)+","+Y(d.at(x)[i]).toFixed(2);
  }).join(" ");
  return <g>
    {(d.factor?[-2,-1,0,1,2]:[0,.25,.5,.75,1]).map(y=><g key={y}>
      <path d={"M52 "+Y(y)+"H400"} className={y?s.grid:s.axis}/>
      <text x="24" y={Y(y)+5}>{waveNumber(y)}</text>
    </g>)}
    {[0,1,2,3,4].map(n=>{
      const a=d.hi*n/4;
      return <g key={n}>
        <path className={n?s.grid:s.axis} d={"M"+X(a)+" 69V293"}/>
        <text x={X(a)} y="318">{waveAngle(a,d.rad)}</text>
      </g>;
    })}
    <polyline points={line(0)} className={s.line}/>
    <polyline points={line(1)} className={s.other} data-level={d.level}/>
    {check&&d.retained.map(a=><circle key={a} r="6" cx={X(a)} cy={Y(d.at(a)[0])} className={s.point} data-solution={a}/>)}
    {d.lost.map(a=><path key={a} d="M-7 -7L7 7M7 -7L-7 7" transform={"translate("+X(a)+" "+Y(0)+")"} className={s.span} data-lost={a}/>)}
    {!d.closed&&Array.from(new Set(d.at(d.hi).map(n=>Math.round(n)))).map(y=>
      <circle key={y} r="5" cx={X(d.hi)} cy={Y(y)} fill="var(--page)" stroke="currentColor" strokeWidth="2" data-open={y}/>)}
  </g>;
}

export default function AmTrigIdentitiesLab({model,values,change}:ActivityProps<AmTrigIdentitiesModel>){
  const [i,j,k,h]=values,mode=values.at(-1)!,check=mode===2;
  const balance=model==="amSquareBalance",divide=model==="amDivideSquares",reduce=model==="amTrigReduction";
  const factor=model==="amZeroFactor",level=model==="amSquareIntersections";
  const d=balance?balanceTrial(i):divide?divideTrial(i,j,k):reduce?reduceTrial(i,j,k,h):crossingTrial(model,values);
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    if(balance&&Math.hypot(p.x-220,p.y-159)>12)change(0,angleFromDrag(p.x-220,159-p.y));
    if(level)change(1,snapSquareLevel(p.y));
  }
  const movable=balance||level;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle" aria-label={d.header+". "+d.note+". "+(check?d.report:d.prompt)}
      style={movable?{cursor:"grab",touchAction:"none"}:undefined}
      onPointerDown={movable?e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}:undefined}
      onPointerMove={movable?e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}:undefined}>
      <text x="220" y="25">{d.header}</text>
      {"sin2" in d?<Balance d={d}/>:"base" in d?<Divide d={d}/>:"chosen" in d?<Reduce d={d} check={check}/>:<Crossings d={d} check={check}/>}
      <text x="220" y="354">{d.note}</text>
      <text x="220" y="387">{check?d.summary:d.prompt}</text>
    </svg>
    {balance&&<div>
      <button type="button" onClick={()=>change(0,positiveTurn(-i))}>Reflect in x-axis</button>
      <button type="button" onClick={()=>change(0,positiveTurn(180-i))}>Reflect in y-axis</button>
    </div>}
    {divide&&<div>
      <button type="button" onClick={()=>change(0,i%5+1)}>Next triangle</button>
      <button type="button" onClick={()=>change(1,1-j)}>Swap legs</button>
      <button type="button" onClick={()=>change(2,1-k)}>{k?"Divide by cos²":"Divide by sin²"}</button>
    </div>}
    {reduce&&<div>
      <button type="button" onClick={()=>change(0,(i+1)%3)}>Next identity</button>
      <button type="button" onClick={()=>change(3,1-h)}>Keep the other ratio</button>
    </div>}
    {(level||factor)&&<div>
      <button type="button" onClick={()=>change(0,1-i)}>{i?"Use sine":"Use cosine"}</button>
      <button type="button" onClick={()=>change(values.length-2,1-values.at(-2)!)}>{values.at(-2)?"Use degrees":"Use radians"}</button>
      {level?<button type="button" onClick={()=>change(2,(k+1)%3)}>Next interval</button>:<>
        <button type="button" onClick={()=>change(2,1-k)}>{k?"Exclude right end":"Include right end"}</button>
        <button type="button" onClick={()=>change(3,1-h)}>{h?"Restore factor":"Try division"}</button>
      </>}
    </div>}
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={mode===n} onClick={()=>change(values.length-1,n)}>{l}</button>)}</div>
    {mode>0&&d.reason.map((t,n)=><p key={n}><LessonFormula tex={t}/></p>)}
    {check&&<p data-identity-result>{d.report}</p>}
  </div>;
}
