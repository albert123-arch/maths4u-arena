import type {ActivityProps} from "@/lib/public-activities";
import {contextRows,sideRule,stories,type ContextFunctionsModel} from "@/lib/public-s7-functions-tools";
import s from "./curve-plane.module.css";

const list=(n:number)=>Array.from({length:n},(_,i)=>i);
export default function ContextFunctionsLab({model,values:v,change}:ActivityProps<ContextFunctionsModel>){
  const [a,b,c,d]=v;
  if(model==="s7TracePoint"){
    const x=180+28*a,y=180-28*b;
    return <div className={s.lab}>
      <svg viewBox="0 0 360 360" role="img" aria-label={"Point at ("+a+", "+b+") on a unit grid"}>
        {list(11).map(i=><g key={i}>
          <path d={"M40 "+(40+28*i)+"h280M"+(40+28*i)+" 40v280"} className={i===5?s.axis:s.grid}/>
          <text x={40+28*i} y="343" textAnchor="middle">{i-5}</text>
          <text x="30" y={46+28*i} textAnchor="end">{5-i}</text>
        </g>)}
        <text x="333" y="185">x</text><text x="174" y="24">y</text>
        {!!c&&<path d={"M180 180H"+x+"V"+y} className={s.other}/>}
        <circle cx={x} cy={y} r="7" className={s.partner}/>
      </svg>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide path":"Trace moves"}</button>
      <button type="button" onClick={()=>change(0,-a)}>Reflect across y-axis</button>
    </div>;
  }
  if(model==="s7VariableStory"){
    const heights=stories[a-1],x=44+b*46,y=220-32*heights[b];
    return <div className={s.lab}>
      <svg viewBox="0 0 360 263" role="img" aria-label={"Inputs 0 to 6 give "+heights.join(", ")+". Selected input "+b}>
        {list(7).map(i=><g key={i}>
          <path d={"M44 "+(220-i*32)+"h276M"+(44+i*46)+" 220V28"} className={i?s.grid:s.axis}/>
          <text x={44+46*i} y="245" textAnchor="middle">{i}</text>
          <text x="30" y={226-i*32} textAnchor="end">{i}</text>
        </g>)}
        <polyline points={heights.map((h,i)=>(44+i*46)+","+(220-32*h)).join(" ")} className={s.line}/>
        {!!c&&<path d={"M"+x+" 220V"+y+"H44"} className={s.other}/>}
        <circle cx={x} cy={y} r="6" className={s.point}/>
      </svg>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide reading":"Trace reading"}</button>
      <button type="button" onClick={()=>change(0,a%4+1)}>Next story</button>
    </div>;
  }
  if(model==="s7SideRule"){
    const {other}=sideRule(v),scale=Math.min(284/other,158/a),w=scale*other,h=scale*a;
    return <div className={s.lab}>
      <p>Length · {c===0?b:c===1?"x + "+b:b+" × x"}</p>
      <svg viewBox="0 0 372 235" role="img" aria-label={"Width "+a+" and length "+other+(d?", all four edges traced":"")}>
        <g transform={"translate("+(202-w/2)+" "+(115-h/2)+")"}>
          <rect width={w} height={h} fill="var(--jade)" fillOpacity=".24" stroke="currentColor"/>
          {!!d&&<rect width={w} height={h} className={s.span} strokeDasharray="6 3"/>}
          <text x={w/2} y="-12" textAnchor="middle">{other}</text>
          <text x="-10" y={h/2+6} textAnchor="end">{a}</text>
          {!!d&&<><text x={w/2} y={h+25} textAnchor="middle">{other}</text><text x={w+6} y={h/2+6}>{a}</text></>}
        </g>
      </svg>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide trace":"Trace edges"}</button>
      <button type="button" onClick={()=>change(2,(c+1)%3)}>Switch rule</button>
    </div>;
  }
  const rows=contextRows(v),operation=c?"× "+b:b<0?"− "+(-b):"+ "+b;
  return <div className={s.lab}>
    <svg viewBox="0 0 360 96" role="img" aria-label={"Input "+a+", operation "+operation+(d?", output "+rows[1].output:", output covered")}>
      <path d="M78 48h40l-8 -7m8 7l-8 7M242 48h40l-8 -7m8 7l-8 7" className={s.axis}/>
      <rect x="121" y="16" width="118" height="64" rx="10" className={s.line}/>
      <text x="44" y="54" textAnchor="middle">{a}</text>
      <text x="180" y="54" textAnchor="middle">{operation}</text>
      <text x="318" y="54" textAnchor="middle">{d?rows[1].output:"?"}</text>
    </svg>
    <table><caption>Consecutive inputs</caption><thead><tr><th scope="col">Input x</th><th scope="col">Output y</th></tr></thead>
      <tbody>{rows.map(({input,output},i)=><tr key={input}><th scope="row">{input}</th><td>{i===1&&!d?"?":output}</td></tr>)}</tbody>
    </table>
    <button type="button" onClick={()=>change(3,1-d)}>{d?"Cover output":"Reveal output"}</button>
    <button type="button" onClick={()=>change(2,1-c)}>{c?"Use addition":"Use multiplication"}</button>
  </div>;
}
