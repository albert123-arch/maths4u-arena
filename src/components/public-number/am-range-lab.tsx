import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {rangeData,sketchData,stopData,type AmRangeModel} from "@/lib/public-am-range-tools";
import s from "./curve-plane.module.css";

export default function AmRangeLab({model,values,change}:ActivityProps<AmRangeModel>){
  const id=useId();
  const dial=model==="amStops"?stopData(values):null;
  const data=dial??(model==="amRange"?rangeData(values):sketchData(values));
  const {h,k,f,equation}=data;
  const span="domain" in data?data:null;
  const stops=values[6]?dial:null;
  const marks="roots" in data&&values[4]?data:null;
  const top=span?Math.max(Math.abs(span.low),Math.abs(span.high),Math.abs(k)):Math.max(Math.abs(f(0)),Math.abs(k));
  const extent=Math.max(6,2*Math.ceil((top+1)/2));
  const X=(x:number)=>220+28*x,Y=(y:number)=>136-110*y/extent;
  const narrow=span&&Y(span.low)-Y(span.high)<18;
  // Each distinct dial reading needs its own mark, even at the smallest separation.
  const tick=stops?Math.min(6,...stops.outputs.slice(1).map((y,i)=>(Y(stops.outputs[i])-Y(y))/2)):0;
  const rows=stops?.inputs??(span?[span.left,...(span.left<h&&h<span.right?[h]:[]),span.right]:[]);
  function path(l:number,r:number){
    const mid=(l+r)/2,control=2*f(mid)-(f(l)+f(r))/2;
    return "M"+X(l)+" "+Y(f(l))+" Q"+X(mid)+" "+Y(control)+" "+X(r)+" "+Y(f(r));
  }
  const dot=(cx:number,cy:number,open:boolean)=><circle cx={cx} cy={cy} r="5" stroke="var(--copper)"
    strokeWidth="2.8" fill={open?"var(--page)":"var(--copper)"}/>;
  return <div className={s.lab}>
    <p><strong>{equation}</strong></p>
    <svg viewBox="0 0 460 277" role="img" aria-label={equation+". "+(span||marks?data.report:"Turning point at ("+h+", "+k+").")}>
      <defs><clipPath id={id}><rect x="50" y="15" width="340" height="236"/></clipPath></defs>
      {[-6,-4,-2,0,2,4,6].map(x=><g key={x}>
        <path className={s.grid} d={"M"+X(x)+" 26v220"}/>
        <text x={X(x)} y="268" textAnchor="middle">{x}</text>
      </g>)}
      {[-extent,-extent/2,0,extent/2,extent].map(y=><g key={y}>
        <path className={s.grid} d={"M52 "+Y(y)+"h336"}/>
        <text x="43" y={Y(y)+5} textAnchor="end">{y}</text>
      </g>)}
      <path className={s.axis} d="M52 136h342l-6 -5m6 5l-6 5 M220 246V13l-5 7m5 -7l5 7"/>
      <text x="398" y="142">x</text><text x="231" y="19">y</text>
      <g clipPath={"url(#"+id+")"}>
        <path className={s.guide} opacity=".45" d={"M"+X(h)+" 26v220"}/>
        {span&&<path className={s.guide} opacity=".45" d={path(-6,6)}/>}
        {!stops&&<path className={s.line} d={path(span?.left??-6,span?.right??6)}/>}
      </g>
      {!stops&&(!span||span.left<h&&h<span.right)&&<circle cx={X(h)} cy={Y(k)} className={s.point} r="6"/>}
      {marks&&<>
        {marks.roots.map(x=><circle key={x} cx={X(x)} cy={Y(0)} className={s.partner} r="6"/>)}
        <circle cx={X(0)} cy={Y(f(0))} className={s.partner} r="6"/>
      </>}
      {stops&&<>
        <text x="434" y="19" textAnchor="middle">y</text>
        <path className={s.grid} d="M434 26v220"/>
        {stops.inputs.map(x=><circle key={x} cx={X(x)} cy={Y(f(x))} className={s.partner} r="6"/>)}
        {stops.outputs.map(y=><rect key={y} data-reading={y} x="427" y={Y(y)-tick/2} width="14" height={tick} rx="1" fill="var(--copper)"/>)}
      </>}
      {span&&!stops&&<>
        <text x="434" y="19" textAnchor="middle">y</text>
        <path className={s.grid} d="M434 26v220"/>
        {!narrow&&<path className={s.span} d={"M434 "+Y(span.low)+"V"+Y(span.high)}/>}
        {dot(X(span.left),Y(f(span.left)),span.openLeft)}
        {dot(X(span.right),Y(f(span.right)),span.openRight)}
        {narrow?<><path className={s.guide} d={"M388 "+Y(span.low)+"L434 206 M388 "+Y(span.high)+"L434 66"}/>
          <path className={s.span} d="M434 206V66"/>{dot(434,206,span.openLow)}{dot(434,66,span.openHigh)}</>:
          <>{dot(434,Y(span.low),span.openLow)}{dot(434,Y(span.high),span.openHigh)}</>}
      </>}
    </svg>
    {span?<><p>{stops?"Integer inputs only":"Domain "+span.domain+(narrow?" · enlarged height bar":" · hollow means excluded")}</p>
      <div>
        {model==="amStops"?<button type="button" onClick={()=>change(6,1-values[6])}>{stops?"All real inputs":"Integer inputs"}</button>:<>
        <button type="button" onClick={()=>change(6,span.openLeft?0:1)}>{span.openLeft?"Include":"Exclude"} left end</button>
        <button type="button" onClick={()=>change(7,span.openRight?0:1)}>{span.openRight?"Include":"Exclude"} right end</button>
        </>}
      </div>
      <table><caption>{stops?"Dial readings":"Heights to check"}</caption><thead><tr><th scope="col">Input</th><th scope="col">Height</th><th scope="col">Input allowed?</th></tr></thead>
        <tbody>{rows.map(x=>
          <tr key={x}><th scope="row">{x}</th><td>{f(x)}</td><td>{(x===span.left&&span.openLeft)||(x===span.right&&span.openRight)?"No":"Yes"}</td></tr>)}</tbody>
      </table></>:<>
      <button type="button" onClick={()=>change(4,marks?0:1)}>{marks?"Hide":"Show"} intercepts</button>
      <button type="button" onClick={()=>change(3,1-values[3])}>Turn over</button>
      {marks&&<p>{marks.intercepts}. At x = 0 the height is {f(0)}.</p>}
    </>}
  </div>;
}
