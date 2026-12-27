import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {proofTrial,proofAngle,proofReasons,type AmTrigProofsModel} from "@/lib/public-am-trig-proofs-tools";
import {waveNumber} from "@/lib/public-am-amplitude-period-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof proofTrial>;
const jade="var(--jade)",copper="var(--copper)";
const X=(x:number)=>52+x*336/360;
function Bars({d}:{d:Trial}){
  if(!d.sides)return <text x="220" y="156">A divisor is zero here.</text>;
  const fractions=d.model==="amJoinFractions";
  const values=!fractions?d.sides:d.card===0?[d.s/d.c,d.c/d.s]:
    d.card===1?[(1+d.c)/d.s,d.s/(1+d.c)]:d.card===2?[(1-d.s)/d.c,d.c/(1-d.s)]:[1/(1+d.s),1/(1-d.s)];
  const unit=98/Math.max(1,...values.map(Math.abs));
  return <g>
    <path className={s.axis} d="M216 78V207"/>
    {values.map((v,i)=><g key={i} transform={"translate(0 "+(110+i*64)+")"}>
      <text x="57" y="6">{(fractions?["Term 1","Term 2"]:["Left","Right"])[i]}</text>
      <rect x={216+Math.min(0,v*unit)} y="-12" width={unit*Math.abs(v)} height="24" fill={i?copper:jade}/>
      <text x="375" y="6">{waveNumber(v)}</text>
    </g>)}
  </g>;
}
function Circle({d}:{d:Trial}){
  return <g>
    <g transform="translate(220 144)">
      <path d="M-86 0H86M0 -73V73" className={s.axis}/>
      <circle r="65" className={s.grid}/>
      <path d={"M0 0L"+65*d.c+" "+(-65*d.s)} className={s.guide}/>
      <path d={"M0 0H"+65*d.c} className={s.line}/>
      <path d={"M"+65*d.c+" 0V"+(-65*d.s)} stroke={copper} strokeWidth="4"/>
      <circle cx={65*d.c} cy={-65*d.s} r="6" className={s.dot}/>
    </g>
    <text x="66" y="136">cos x</text><text x="66" y="163">{waveNumber(d.c)}</text>
    <text x="374" y="136">sin x</text><text x="374" y="163">{waveNumber(d.s)}</text>
  </g>;
}
function Missing({d}:{d:Trial}){
  const y=(x:number)=>d.card===0?1-Math.cos(x*Math.PI/180):d.card===1?1+Math.sin(x*Math.PI/180):1;
  const Y=(a:number)=>207-58*a;
  const pieces:number[][]=[];
  for(let i=0;i<=360;i++){
    if(d.blocked.includes(i))continue;
    if(!i||d.blocked.includes(i-1))pieces.push([]);
    pieces.at(-1)!.push(i);
  }
  return <g>
    {[0,1,2].map(v=><g key={v}>
      <text x="25" y={Y(v)+6}>{v}</text><path className={s.grid} d={"M52 "+Y(v)+"H388"}/>
    </g>)}
    {pieces.map(line=><polyline key={line[0]} className={s.line} points={line.map(x=>X(x)+","+Y(y(x))).join(" ")}/>)}
    {d.blocked.map(x=><circle key={x} cx={X(x)} cy={Y(y(x))} r="6" strokeWidth="3" stroke={copper} fill="var(--page)" data-hole/>)}
    {d.valid&&<circle cx={X(d.x)} cy={Y(y(d.x))} r="6" className={s.point}/>}
    <path d={"M"+X(d.x)+" "+(Y(y(d.x))+10)+"V237"} className={s.guide}/>
  </g>;
}
function Steps({d}:{d:Trial}){
  return <g>
    <path d="M70 125H370" className={s.grid}/>
    {[1,2,3,4].map((line,i)=><g key={line}>
      <circle cx={70+100*i} cy="125" r="23" stroke={i===2?copper:jade} opacity={i>d.line ? .35 : 1} strokeWidth="3" fill="var(--page)"/>
      <text x={70+100*i} y="131">{line}</text>
    </g>)}
    <text x="220" y="193">Explain the change from line 2 to 3</text>
  </g>;
}
export default function AmTrigProofsLab({model,values,change}:ActivityProps<AmTrigProofsModel>){
  const d=proofTrial(model,values),last=values.length-1,mode=values[last],check=mode===2;
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    change(1,proofAngle(point.x));
  }
  return <div className={s.lab}>
    <p><LessonFormula tex={"s=\\sin x,\\quad c=\\cos x"}/></p>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle" aria-label={d.proof.title+". "+d.proof.domain+". "+d.reading+". "+d.values}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}}
      style={{cursor:"grab",touchAction:"none"}}>
      <text x="220" y="25">{d.proof.title}</text>
      <text x="220" y="54">{d.proof.domain}</text>
      {d.review?<Steps d={d}/>:model==="amProofChain"?<Circle d={d}/>:model==="amConjugatePath"?<Missing d={d}/>:<Bars d={d}/>}
      <path d="M52 250H388" className={s.axis}/>
      {[0,90,180,270,360].map(x=><g key={x}>
        <path className={s.axis} d={"M"+X(x)+" 244V256"}/>
        <text x={X(x)} y="284">{x}°</text>
      </g>)}
      {d.blocked.map(x=><path key={x} transform={"translate("+X(x)+" 250)"} d="M-8 -8L8 8M-8 8L8 -8" stroke={copper} strokeWidth="3"/>)}
      <path d={"M"+X(d.x)+" 239l-7 -11h14Z"} fill="currentColor"/>
      <text x="220" y="322">{d.x+"° · "+d.reading}</text>
      <text x="220" y="354">{d.values}</text>
      <text x="220" y="386">{check?d.answer:"Does this test settle the claim?"}</text>
    </svg>
    <div>
      <button type="button" onClick={()=>change(0,(d.card+1)%4)}>Next proof</button>
      <button type="button" onClick={()=>change(2,values[2]%4+1)}>{d.line===3?"First line":"Next line"}</button>
      <button type="button" onClick={()=>change(2,4)}>Show all lines</button>
    </div>
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={mode===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    <table data-proof-table style={{fontSize:".9em"}}>
      <caption>{d.model==="amClaimCheck"?"Testing the proposed equality":"From the left side to the right"}</caption>
      <thead><tr><th scope="col">Statement</th><th scope="col">Reason</th></tr></thead>
      <tbody>{d.lines.map(([tex,reason],n)=><tr key={n}>
        <th scope="row">{d.review&&<small>{n+1}. </small>}<LessonFormula tex={tex}/></th>
        <td>{d.review&&n===2&&!check?"Choose below":mode||n===0?reason:"Explain this step"}</td>
      </tr>)}</tbody>
    </table>
    {d.review&&<>
      <p>Choose the reason for line 3.</p>
      <div>{proofReasons.map((t,i)=><button type="button" key={t} onClick={()=>change(3,i)} aria-pressed={d.choice===t}>{t}</button>)}</div>
    </>}
    {check&&<p data-proof-result>{d.report}</p>}
  </div>;
}
