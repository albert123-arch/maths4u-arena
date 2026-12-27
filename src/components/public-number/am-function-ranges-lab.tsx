import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {rangeTrial,probeFromPoint,visiblePieces,type AmFunctionRangesModel,type Band} from "@/lib/public-am-function-ranges-tools";
import s from "./curve-plane.module.css";

const ink="currentColor",paper="var(--page)",jade="var(--jade)",copper="var(--copper)";
function cap(x:number,y:number,included:boolean,colour:string){
  return <circle cx={x} cy={y} r="5" stroke={colour} strokeWidth="2.5" fill={included?colour:paper} data-cap={included?"in":"out"}/>;
}
function Strip({band:b,limit,L,to,vertical=false}:{band:Band,limit:number,L:number,to:(a:number)=>number,vertical?:boolean}){
  const a=to(Math.max(-limit,b.lo)),z=to(Math.min(limit,b.hi)),colour=vertical?copper:jade;
  const point=(t:number,closed:boolean)=>vertical?cap(L,t,closed,colour):cap(t,L,closed,colour);
  const tip=(t:number,d:number)=><path d={vertical?"M"+(L-6)+" "+(t+9*d)+"L"+L+" "+t+"l6 "+9*d:
    "M"+(t-9*d)+" "+(L-6)+"L"+t+" "+L+"l"+(-9*d)+" 6"} fill="none" stroke={colour} strokeWidth="3"/>;
  return <g data-strip={vertical?"range":"domain"}>
    <path d={vertical?"M"+L+" "+a+"V"+z:"M"+a+" "+L+"H"+z} stroke={colour} strokeWidth="4"/>
    {Number.isFinite(b.lo)?point(a,b.left):tip(a,-1)}
    {b.lo!==b.hi&&(Number.isFinite(b.hi)?point(z,b.right):tip(z,1))}
    {b.gap!==undefined&&point(to(b.gap),false)}
  </g>;
}

export default function AmFunctionRangesLab({model,values,change}:ActivityProps<AmFunctionRangesModel>){
  const d=rangeTrial(model,values),last=values.length-1,mode=values[last],check=mode===2;
  const X=(x:number)=>213+160*x/d.limit,Y=(y:number)=>167-105*y/d.height;
  const left=d.domain.lo,right=d.domain.hi;
  const ends=d.turn?d.n:0;
  const ticks=d.bounded?[-2,-1,0,1,2]:[-6,-3,0,3,6];
  const step=Math.ceil(d.height/3);
  const heights=Array.from({length:7},(_,i)=>(i-3)*step).filter(t=>Math.abs(t)<=d.height);
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    change(last-1,probeFromPoint(d,p.x,p.y));
  }
  const probe=d.gap?"M53 "+Y(d.probe)+"H373":"M"+X(d.probe)+" 62V272";
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle" aria-label={d.header+". "+d.note+(check?". "+d.report:"")}
      style={{cursor:"grab",touchAction:"none"}}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}}>
      <text x="220" y="25">{d.header}</text>
      {heights.map(y=><g key={y}>
        <path className={y?s.grid:s.axis} d={"M53 "+Y(y)+"H373"}/>
        <text x="26" y={Y(y)+6}>{y}</text>
      </g>)}
      {ticks.map(x=><g key={x}>
        <path className={x?s.grid:s.axis} d={"M"+X(x)+" 62V272"}/>
        <text x={X(x)} y="318">{x}</text>
      </g>)}
      <text x="231" y="54">y</text><text x="388" y="172">x</text>
      <Strip band={d.domain} limit={d.limit} L={294} to={X}/>
      <Strip band={d.range} limit={d.height} L={412} to={Y} vertical/>
      {d.gap&&<path className={s.guide} opacity=".6" d={"M"+X(d.h)+" 62V272M53 "+Y(d.k)+"H373"}/>}
      {d.double&&d.k===1&&[-d.h,d.h].map(t=><path key={t} d={"M"+X(t)+" 62V272"} className={s.guide} opacity=".6"/>)}
      {visiblePieces(d).map((line,i)=><polyline key={i} data-branch points={line.map(([x,y])=>X(x)+","+Y(y)).join(" ")} className={s.line}/>)}
      <path className={s.other} d={probe}/>
      {d.bounded&&<>
        {cap(X(left),Y(d.f(left)),d.domain.left,ink)}
        {cap(X(right),Y(d.f(right)),d.domain.right,ink)}
      </>}
      {d.root&&cap(X(d.h),Y(d.k),true,ink)}
      {d.double&&d.k===0&&<>{cap(X(-d.h),Y(0),true,ink)}{cap(X(d.h),Y(0),true,ink)}</>}
      {d.x!==null&&d.y!==null&&<g data-output>
        <path className={s.guide} opacity=".6" d={"M"+X(d.x)+" 294V"+Y(d.y)+"H412"}/>
        <circle cx={X(d.x)} cy={Y(d.y)} r="6" className={s.point}/>
      </g>}
      <text x="220" y="353">{d.note}</text>
      <text x="220" y="386">{check?d.inputs+" · "+d.outputs:"Compare the two strips"}</text>
    </svg>
    <div>
      {d.bounded&&<>
        <button type="button" onClick={()=>change(d.turn?3:2,d.turn?ends^1:1-d.m)}>{d.domain.left?"Open":"Close"} left end</button>
        <button type="button" onClick={()=>change(3,d.turn?ends^2:1-d.n)}>{d.domain.right?"Open":"Close"} right end</button>
      </>}
      {d.linear&&<button type="button" onClick={()=>change(0,d.h?-d.h:1)}>{d.h?"Reverse slope":"Use slope 1"}</button>}
      {d.turn&&<button type="button" onClick={()=>change(2,1-d.m)}>Flip the curve</button>}
      {d.root&&<>
        <button type="button" onClick={()=>change(2,1-d.m)}>Reflect horizontally</button>
        <button type="button" onClick={()=>change(3,1-d.n)}>{d.n?"Add the root":"Subtract the root"}</button>
      </>}
      {d.gap&&<>
        <button type="button" onClick={()=>change(3,d.k)}>Test missing height</button>
        <button type="button" onClick={()=>change(2,(d.m+1)%4)}>Next numerator</button>
      </>}
      {d.double&&<button type="button" onClick={()=>change(1,1-d.k)}>{d.k?"Show semicircle":"Divide by the root"}</button>}
    </div>
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={mode===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    {mode>0&&<p>{d.explain}</p>}
    {check&&<p data-range-result>{d.report}</p>}
  </div>;
}
