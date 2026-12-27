import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {substitutionTrial,tableTrial,shiftTrial,preimageTrial,notationTrial,notationProbe,notationHeight,tableInputs,fRow,gRow,type AmFunctionNotationModel} from "@/lib/public-am-function-notation-tools";
import s from "./curve-plane.module.css";

const copper="var(--copper)",jade="var(--jade)",paper="var(--page)";
function Scale({x,size=4}:{x:number,size?:number}){
  const k=size===2?80:size===3?54:42;
  return <g>
    <path d="M52 280H388" className={s.axis}/>
    {Array.from({length:size*2+1},(_,i)=>i-size).map(t=><g key={t}>
      <circle cx={220+k*t} cy="280" r={x===t?8:4} fill={t===x?copper:jade}/>
      <text x={220+k*t} y="310">{t}</text>
    </g>)}
  </g>;
}
function Boxes({first,next,open}:{first:string,next:string,open:boolean}){
  return <g>
    {[first,open?next:"?"].map((line,i)=><g key={i} transform={"translate(220 "+(117+99*i)+")"}>
      <rect x="-163" y="-27" width="326" height="54" rx="9" fill={paper} stroke={i?copper:jade} strokeWidth="3"/>
      <text y="6">{line}</text>
    </g>)}
    <path className={s.axis} d="M220 150V181M212 173L220 181L228 173"/>
  </g>;
}
function ReadTable({d,check}:{d:ReturnType<typeof tableTrial>,check:boolean}){
  const labels=[d.x,d.middle,d.result];
  return <g>
    <text x="220" y="67">Follow {d.first} first</text>
    {labels.slice(0,d.i>=2?3:2).map((v,i)=><g key={i} transform={"translate("+(d.i>=2?70+150*i:145+150*i)+" 157)"}>
      <circle r="37" fill={paper} stroke={i===1?copper:jade} strokeWidth="3"/>
      <text y="6">{i===0||check||d.i>=2&&i===1?v:"?"}</text>
      {i<(d.i>=2?2:1)&&<><text x="75" y="-18">{i?d.word[0]:d.first}</text><path className={s.axis} d="M46 0H104M94 -7L104 0L94 7"/></>}
    </g>)}
    <text x="220" y="242">Input column</text><Scale x={d.x} size={2}/>
  </g>;
}
function Contributions({d}:{d:ReturnType<typeof shiftTrial>}){
  const scale=119/Math.max(5,Math.abs(d.p),Math.abs(d.q));
  return <g>
    <text x="220" y="95">Coefficients after collecting</text>
    <path className={s.axis} d="M242 108V226"/>
    {[1,d.p,d.q].map((v,i)=><g key={i} transform={"translate(0 "+(129+38*i)+")"}>
      <text x="56" y="5">{["x²","x","Constant"][i]}</text>
      <rect x={242+Math.min(0,v*scale)} y="-10" width={Math.abs(v)*scale} height="20" fill={v<0?copper:jade}/>
      <text x="395" y="5">{v}</text>
    </g>)}
    <text x="220" y="253">Shift inside the brackets</text>
    <Scale x={d.h} size={3}/>
  </g>;
}
function Expansion({d}:{d:ReturnType<typeof shiftTrial>}){
  const rows=[[1,2*d.m*d.h,d.h**2],[0,d.m*d.b,d.b*d.h],[0,0,d.c]];
  return <table data-expansion>
    <caption>Contributions before collecting</caption>
    <thead><tr>{["Term","x²","x","Constant"].map(t=><th scope="col" key={t}>{t}</th>)}</tr></thead>
    <tbody>{rows.map((row,i)=><tr key={i}>
      <th scope="row">{["Square","Linear","Constant"][i]}</th>
      {row.map((v,j)=><td key={j}>{v}</td>)}
    </tr>)}</tbody>
  </table>;
}
function Heights({d}:{d:ReturnType<typeof preimageTrial>}){
  const X=(x:number)=>220+(x-d.h)*21,Y=(y:number)=>211-27*y;
  const edge=d.abs?5.4-d.k:Math.sqrt(5.4-d.k);
  const graph=Array.from({length:121},(_,i)=>{
    const t=(i-60)*edge/60;
    return X(d.h+t)+","+Y(d.k+(d.abs?Math.abs(t):t*t));
  });
  return <g>
    {[-2,0,2,4,5].map(y=><g key={y}>
      <text x="28" y={Y(y)+6}>{y}</text>
      <path d={"M52 "+Y(y)+"H388"} className={y?s.grid:s.axis}/>
    </g>)}
    {[-6,-3,0,3,6].map(t=><g key={t}>
      <path d={"M"+X(d.h+t)+" 62V270"} className={s.grid}/>
      <text x={X(d.h+t)} y="299">{d.h+t}</text>
    </g>)}
    <path d={"M"+X(0)+" 62V270"} className={s.axis}/>
    <text x="408" y="216">x</text><text x={X(0)+18} y="60">y</text>
    <polyline points={graph.join(" ")} className={s.line}/>
    <path d={"M52 "+Y(d.target)+"H388"} className={s.other}/>
    {d.solutions.map(x=><g key={x}>
      <path className={s.guide} d={"M"+X(x)+" "+Y(d.target)+"V269"}/>
      <circle data-input-point cx={X(x)} cy={Y(d.target)} r="6" className={s.point}/>
    </g>)}
  </g>;
}
export default function AmFunctionNotationLab({model,values,change}:ActivityProps<AmFunctionNotationModel>){
  const last=values.length-1,mode=values[last],check=mode===2;
  const table=model==="amFunctionTable",shift=model==="amArgumentShift",scan=model==="amPreimageScan";
  const d=table?tableTrial(values):shift?shiftTrial(values):scan?preimageTrial(values):model==="amNotationCompare"?notationTrial(values):substitutionTrial(values);
  const flow="middle" in d;
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    if(scan)change(3,notationHeight(y));
    else if(shift)change(2,Math.max(-3,Math.min(3,Math.round((x-220)/54))));
    else change(table?0:1,notationProbe(x,table));
  }
  const label=flow?d.header:d.note;
  const hint=scan?"How many inputs?":shift?"Add each column":table?"Read the next column":"Predict the result";
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle" aria-label={check?d.report:d.header+". "+(flow?"Follow "+d.first+" first":label)+". "+hint}
      style={{cursor:"grab",touchAction:"none"}}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}}>
      <text x="220" y="25">{d.header}</text>
      {!flow&&!scan&&<text x="220" y="60">{label}</text>}
      {flow?<ReadTable d={d} check={check}/>:"solutions" in d?<Heights d={d}/>:"argument" in d?<Contributions d={d}/>:<>
        <Boxes first={"filled" in d?d.filled:d.first} next={"step" in d?d.step:d.next} open={mode>0}/>
        <Scale x={d.x}/>
      </>}
      <text x="220" y="348">{flow?d.i>=2?d.note:"Find the "+d.first+" row":scan?label:"Check the brackets"}</text>
      <text x="220" y="382">{check?flow?"Output "+d.result:d.final:hint}</text>
    </svg>
    {"argument" in d&&<Expansion d={d}/>}
    {flow&&<table data-lookup>
      <caption>Function values</caption>
      <thead><tr><th scope="col">x</th>{tableInputs.map(x=><th scope="col" key={x}>{x}</th>)}</tr></thead>
      <tbody>{[fRow,gRow].map((row,i)=><tr key={i}>
        <th scope="row">{i?"g(x)":"f(x)"}</th>
        {row.map((y,j)=>{
          const active=d.first===(i?"g":"f")&&d.x===tableInputs[j];
          return <td key={j} style={active?{outline:"2px solid "+copper,outlineOffset:-2}:undefined}>{y}</td>;
        })}
      </tr>)}</tbody>
    </table>}
    <div>
      {table?<button type="button" onClick={()=>change(1,(values[1]+1)%5)}>Next operation</button>:shift?
        <button type="button" onClick={()=>change(3,1-values[3])}>{values[3]?"Use positive x":"Negate x"}</button>:scan?
        <button type="button" onClick={()=>change(2,1-values[2])}>{values[2]?"Use square":"Use absolute value"}</button>:<>
          <button type="button" onClick={()=>change(0,(values[0]+1)%(model==="amNotationCompare"?4:5))}>Next rule</button>
          {model==="amNotationCompare"&&<button type="button" onClick={()=>change(2,(values[2]+1)%4)}>Next notation</button>}
        </>}
    </div>
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={mode===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    {mode>0&&<p>{d.explain}</p>}
    {check&&<p data-notation-result>{d.report}</p>}
  </div>;
}
