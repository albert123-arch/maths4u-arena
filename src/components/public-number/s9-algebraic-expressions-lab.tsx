import type {ActivityProps} from "@/lib/public-activities";
import {wordRoute9,mount9,solidWords9,type ModelWords9Model} from "@/lib/public-s9-algebraic-expressions-tools";
import {SolidTurn} from "./solid-turn";
import s from "./curve-plane.module.css";

export default function ModelWords9Lab({model,values:v,change}:ActivityProps<ModelWords9Model>){
  const i=v.length-1,open=!!v[i];
  const check=<button type="button" aria-pressed={open} onClick={()=>change(i,1-v[i])}>Check values</button>;
  if(model==="s9AlgebraSolid"){
    const {name,mesh,report}=solidWords9(v);
    const dims=v[0]===2?"End 2x by x with triangular roof of height x · prism length 3x":"Edge x";
    return <div className={s.lab}>
      <p>{name} · {dims} · x = {v[1]} cm</p>
      <SolidTurn mesh={mesh} label={name+" · "+dims} turn={v[2]} tilt={v[3]} rotate={n=>change(2,n)}/>
      <button type="button" onClick={()=>change(0,v[0]%3+1)}>Next solid</button>
      {check}
      {open&&<p>{report}</p>}
    </div>;
  }
  if(model==="s9DisplayMount"){
    const {w,h,W,H,report}=mount9(v),scale=Math.min(328/W,200/H);
    return <div className={s.lab}>
      <p>Photo {w} × {h} cm · side margins {v[2]} cm · top and bottom {v[3]} cm</p>
      <svg role="img" viewBox="0 0 408 270" aria-label={"Photo "+w+" by "+h+" on a card "+W+" by "+H}>
        <rect x={204-W*scale/2} y={131-H*scale/2} width={W*scale} height={H*scale} className={s.span} style={{fill:"var(--copper)",fillOpacity:.18}}/>
        <rect x={204-w*scale/2} y={131-h*scale/2} width={w*scale} height={h*scale} className={s.line} style={{fill:"var(--page)"}}/>
        {!!v[4]&&<line x1={204-w*scale/2} x2={204+w*scale/2} y1={131+h*scale/2} y2={131-h*scale/2} className={s.guide}/>}
        <text x="204" y={157+H*scale/2} textAnchor="middle">{W} cm</text>
        <text x={198-W*scale/2} y="136" textAnchor="end">{H}</text>
      </svg>
      <button type="button" aria-pressed={!!v[4]} onClick={()=>change(4,1-v[4])}>Photo diagonal</button>
      {check}
      {open&&<p>{report}</p>}
    </div>;
  }
  const {operation,input,possible,changed,report}=wordRoute9(v);
  const line="× "+v[1]+(v[2]<0?" − ":" + ")+Math.abs(v[2]);
  const blocks=v[4]?[operation,line]:[line,operation];
  return <div className={s.lab}>
    <svg viewBox="0 0 398 188" role="img" aria-label={"Start at "+v[0]+" then "+blocks.join(" then ")}>
      <text x="199" y="23" textAnchor="middle">x = {v[0]}</text>
      <path d="M199 30v12m0 46v40m-6 -6l6 6 6 -6" className={s.axis}/>
      {blocks.map((name,j)=><g key={j} transform={"translate(0 "+(42+j*88)+")"}>
        <rect x="110" width="178" height="46" rx="9" className={j?s.span:s.line}/>
        <text x="199" y="29" textAnchor="middle">{name}</text>
      </g>)}
      {open&&<text x="214" y="114">{v[4]?(possible?changed:"No real value"):input}</text>}
    </svg>
    <button type="button" onClick={()=>change(4,1-v[4])}>Reverse order</button>
    {check}
    {open&&<p>{report}</p>}
  </div>;
}
