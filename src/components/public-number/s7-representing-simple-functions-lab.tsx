import type {ActivityProps} from "@/lib/public-activities";
import {arrowSets,compareOffers,runStages,undoStages,type SimpleFunctionsModel} from "@/lib/public-s7-representing-simple-functions-tools";
import s from "./curve-plane.module.css";

const add=(x:number)=>x<0?"− "+(-x):"+ "+x;
export default function SimpleFunctionsLab({model,values:v,change}:ActivityProps<SimpleFunctionsModel>){
  const [a,b,c,d,e,f]=v;
  if(model==="s7ArrowSets"){
    const rows=arrowSets[a-1];
    return <div className={s.lab}>
      <svg viewBox="0 0 358 246" role="img" aria-label={rows.map((r,i)=>(i+1)+" goes to "+(r.map(j=>3*(j+1)).join(" and ")||"nothing")).join(". ")}>
        <text x="58" y="20" textAnchor="middle">Input</text>
        <text x="300" y="20" textAnchor="middle">Output</text>
        {rows.map((r,i)=><g key={i} transform={"translate(0 "+(54+i*52)+")"}>
          <circle cx="58" r="20" className={b===i+1?s.span:s.axis}/>
          <text x="58" y="6" textAnchor="middle">{i+1}</text>
          <circle cx="300" r="20" className={s.axis}/>
          <text x="300" y="6" textAnchor="middle">{(i+1)*3}</text>
          {r.map(j=><g key={j} opacity={!c||i===b-1?1:.15}>
            <path d={"M80 0L254 "+52*(j-i)+"h22l-9 -7m9 7-9 7"} className={i===b-1?s.span:s.line}/>
          </g>)}
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(1,b%4+1)}>Next input</button>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Show all":"Trace arrows"}</button>
    </div>;
  }
  if(model==="s7RunStages"){
    const row=runStages(v),data=e?undoStages(row[3],b,c,d):row;
    const ops=e?[add(-d),"÷ "+c,add(-b)]:[add(b),"× "+c,add(d)];
    const labels=data.map((x,i)=>i&&!f?"?":String(x));
    return <div className={s.lab}>
      <p>{e?"Output back to input":"Input to output"}</p>
      <svg viewBox="0 0 384 123" role="img" aria-label={labels.map((x,i)=>x+" "+(ops[i]||"")).join(", ")}>
        {labels.map((x,i)=><g key={i} transform={"translate("+(6+i*103)+" 50)"}>
          <rect width="63" height="52" rx="6" className={i===3?s.span:s.axis}/>
          <text x="31" y="32" textAnchor="middle">{x}</text>
          {i<3&&<><path d="M65 26h34l-8 -6m8 6-8 6" className={s.line}/><text x="83" y="-14" textAnchor="middle">{ops[i]}</text></>}
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(4,1-e)}>{e?"Run forwards":"Work backwards"}</button>
      <button type="button" onClick={()=>change(5,1-f)}>{f?"Hide steps":"Show steps"}</button>
    </div>;
  }
  const {a:left,other}=compareOffers(v),scale=246/Math.max(1,left,other);
  return <div className={s.lab}>
    <p>A · {b} × {a} &nbsp; B · {a} + {c}</p>
    <svg viewBox="0 0 376 141" role="img" aria-label={d?"A gives "+left+". B gives "+other:"Bars comparing "+b+" times "+a+" with "+a+" plus "+c}>
      {[left,other].map((value,i)=><g key={i} transform={"translate(40 "+(16+i*62)+")"}>
        <text x="-25" y="26">{i?"B":"A"}</text>
        <rect width={value*scale} height="38" fill={i?"var(--jade)":"var(--copper)"}/>
        <text x={value*scale+12} y="26">{d?value:"?"}</text>
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide values":"Show values"}</button>
    <button type="button" disabled={a===40} onClick={()=>change(0,a+1)}>Increase input</button>
  </div>;
}
