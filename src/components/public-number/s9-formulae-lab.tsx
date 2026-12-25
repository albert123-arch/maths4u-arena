import type {ActivityProps} from "@/lib/public-activities";
import {inverseChain9,sheet9,outlineArea9,cubeStack9,shiftedFace9,type Reverse9Model} from "@/lib/public-s9-formulae-tools";
import {polar9} from "@/lib/public-s9-constructions-tools";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

export default function Reverse9Lab({model,values:v,change}:ActivityProps<Reverse9Model>){
  const last=v.length-1,open=!!v[last],check=<button type="button" aria-pressed={open} onClick={()=>change(last,1-v[last])}>Check result</button>;
  if(model==="s9BuildCubes"){
    const {blocks,unit,mesh,report}=cubeStack9(v);
    const scale=134/((v[0]-1)*unit+v[1]);
    return <div className={s.lab}>
      <TurnStage turn={v[3]} rotate={n=>change(3,n)} label={"Cube with "+v[0]+" blocks per edge, each "+v[1]+" cm wide"}>
        {blocks.map(({i,shift})=><g key={i}>
          {shiftedFace9(mesh,shift,v[3],scale).map((p,j)=><polygon key={j} points={p} stroke="var(--page)" strokeWidth="1.5" fill={i===0?"var(--copper)":"var(--jade)"} style={{filter:"brightness("+(1-j*.16)+")"}}/>)}
        </g>)}
      </TurnStage>
      <p>{v[0]} per edge · {v[1]} cm each</p>
      <button type="button" onClick={()=>change(2,v[2]?0:45)}>{v[2]?"Join blocks":"Separate blocks"}</button>
      {check}
      {open&&<p>{report}</p>}
    </div>;
  }
  if(model==="s9FormulaOutline"){
    const [kind,a,b,h,lines]=v,{label,report}=outlineArea9(v);
    const unit=kind===1?Math.min(340/Math.max(a,b),200/h):Math.min(340/(a+2*b),200/(2*b));
    const A=unit*a/2,B=unit*b/2,H=unit*h/2;
    const ring=Array.from({length:6},(_,j)=>polar9([0,0],124,60*j));
    return <div className={s.lab}>
      <p>{label}</p>
      <svg role="img" aria-label={label} viewBox="0 0 400 254">
        <g transform="translate(200 127)">
          {kind===1?<><polygon points={[[-A,H],[A,H],[B,-H],[-B,-H]].join(" ")} className={s.line}/>
            {!!lines&&<><path d={"M0 "+(-H)+"V"+H+"m0 -7h7v7"} className={s.guide}/>
              <path d={"M"+(-(A+B)/2)+" 0h"+(A+B)} className={s.span}/></>}</>:kind===2?<><path d={"M"+(-A)+" "+(-2*B)+"h"+2*A+"a"+2*B+" "+2*B+" 0 0 1 0 "+4*B+"h"+(-2*A)+"a"+2*B+" "+2*B+" 0 0 1 0 "+(-4*B)+"Z"} className={s.line}/>
            {!!lines&&[-A,A].map(x=><path key={x} d={"M"+x+" "+(-2*B)+"v"+4*B} className={s.guide}/>)}</>:<>
            <polygon points={ring.join(" ")} className={s.line}/>
            {lines===1&&<>{ring.map((p,j)=><path key={j} d={"M0 0L"+p} className={s.guide}/>)}
              <path d={"M0 0V"+ring[1][1]} className={s.span}/></>}
            {lines===2&&<path d={"M"+ring[1]+"L"+ring[5]+"M"+ring[2]+"L"+ring[4]} className={s.other}/>}
          </>}
        </g>
      </svg>
      <button type="button" onClick={()=>change(0,kind%3+1)}>Next outline</button>
      <button type="button" aria-pressed={!!lines} onClick={()=>change(4,lines?0:1)}>Show divisions</button>
      {kind===3&&<button type="button" aria-pressed={lines===2} onClick={()=>change(4,lines===2?1:2)}>Switch proof</button>}
      {check}
      {open&&<p>{report} · up to 4 decimal places</p>}
    </div>;
  }
  if(model==="s9SheetScore"){
    const {t,score,report}=sheet9(v);
    const parts=["Score","Mass (g)","Thickness (mm)"],values=[Number(score.toFixed(4)),v[0],t];
    const labels=parts.map((s,i)=>s+" · "+(!open&&i+1===v[2]?"?":values[i]));
    return <div className={s.lab}>
      <p>S = m / t²</p>
      <svg role="img" viewBox="0 0 390 202" aria-label={labels.join(". ")}>
        {labels.map((label,i)=><g key={i} transform={"translate(0 "+(i*66+8)+")"}>
          <rect x="63" width="264" height="50" rx="8" className={i+1===v[2]?s.other:s.line}/>
          <text x="195" y="32" textAnchor="middle">{label}</text>
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(2,v[2]%3+1)}>Change subject</button>
      {check}
      {open&&<p>{report}</p>}
    </div>;
  }
  const [x,a,b,k,back]=v,{power,product,y,report}=inverseChain9(v);
  const op=back?[(b>=0?"− ":"+ ")+Math.abs(b),"÷ "+a,["Identity","Square root and signs","Cube root"][k-1]]:
    [["Power 1","Square","Cube"][k-1],"× "+a,(b<0?"− ":"+ ")+Math.abs(b)];
  const values=back?[y,product,power,k===2&&x?"±"+Math.abs(x):x]:[x,power,product,y];
  return <div className={s.lab}>
    <p>y = {a}x<sup>{k}</sup> {b<0?"−":"+"} {Math.abs(b)}</p>
    <svg role="img" viewBox="0 0 374 259" aria-label={"Start "+values[0]+" then "+op.join(", ")}>
      {values.map((n,i)=><g key={i} transform={"translate(0 "+(i*69+6)+")"}>
        <rect x="25" width="100" height="38" rx="6" className={i===3?s.span:s.line}/>
        <text x="75" y="25" textAnchor="middle">{!i||open?n:"?"}</text>
        {i<3&&<><path d="M75 38v28m-5 -5 5 5 5 -5" className={s.axis}/>
          <text x="136" y="57">{op[i]}</text></>}
      </g>)}
    </svg>
    <button type="button" aria-pressed={!!back} onClick={()=>change(4,1-v[4])}>Reverse arrows</button>
    {check}
    {open&&<p>{report}</p>}
  </div>;
}
