import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {mirrorTrial,mirrorDrag,mirrorGrid,type AmInverseGraphsModel} from "@/lib/public-am-inverse-graphs-tools";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof mirrorTrial>;
const jade="var(--jade)",copper="var(--copper)",paper="var(--page)";
function Grid({d}:{d:Trial}){
  const unit=264/(d.hi-d.lo),X=(x:number)=>88+(x-d.lo)*unit,Y=(y:number)=>316-(y-d.lo)*unit;
  const ticks=Array.from({length:d.hi-d.lo+1},(_,i)=>i+d.lo);
  const graph=d.kind==="graph",check=d.view===2;
  const dot=(x:number,y:number,open:boolean,colour:string,r=5)=>
    <circle r={r} cx={X(x)} cy={Y(y)} fill={open?paper:colour} data-end={open?"open":"closed"} stroke={colour} strokeWidth="2"/>;
  const curve=(g:Extract<Trial,{kind:"graph"}>,back:boolean)=>{
    const xy=(t:number)=>{
      const [a,b]=g.point(t);
      return back?[X(b),Y(a)]:[X(a),Y(b)];
    };
    const n=g.wave?180:g.arc?80:1;
    const path="M"+Array.from({length:n+1},(_,i)=>xy(g.from+(g.to-g.from)*i/n).map(x=>x.toFixed(2)).join(" ")).join("L");
    const colour=back?copper:jade;
    function end(t:number,open:boolean){
      const [a,b]=g.point(t);
      return dot(back?b:a,back?a:b,open,colour);
    }
    return <g data-curve={back?"inverse":"original"}>
      <path className={back?s.other:s.line} d={path}/>
      {(g.wave||g.arc||g.segment)&&<>{end(g.from,g.openStart)}{end(g.to,g.openEnd)}</>}
      {!g.excluded&&<circle r="6" className={back?s.point:s.partner} cx={X(back?g.y:g.x)} cy={Y(back?g.x:g.y)}/>}
    </g>;
  };
  const link="M"+X(d.x)+" "+Y(d.y)+"L"+X(d.y)+" "+Y(d.x);
  return <g>
    {ticks.map(t=><g key={t}>
      <path className={t?s.grid:s.axis} d={"M88 "+Y(t)+"H352M"+X(t)+" 52V316"}/>
      {(unit>=32||t%2===0)&&<>
        <text x={X(t)} y="337">{t}</text><text x="62" y={Y(t)+6}>{t}</text>
      </>}
    </g>)}
    <text x="380" y={Y(0)+6}>x</text><text x={X(0)} y="46">y</text>
    <path d="M88 316L352 52" className={s.guide} data-diagonal opacity=".65"/>
    {graph?<>
      {d.plot===1&&<path d={link} className={s.guide} opacity=".65" data-connector/>}
      {d.plot!==2&&curve(d,false)}
      {d.plot!==0&&curve(d,true)}
      {check&&d.fixed!==null&&<circle data-fixed cx={X(d.fixed)} cy={Y(d.fixed)} r="9" fill="none" stroke="currentColor" strokeWidth="2"/>}
    </>:<>
      <circle cx={X(d.x)} cy={Y(d.y)} r="7" className={s.partner}/>
      {check&&<>
        <path d={link} className={s.guide}/>
        {dot(d.y,d.x,false,copper,5)}
        <circle data-midpoint cx={X(d.mid)} cy={Y(d.mid)} r="4" className={s.dot}/>
      </>}
      <circle data-trial={d.hit?"hit":"miss"} cx={X(d.u)} cy={Y(d.w)} r="10" fill="none" stroke={copper} strokeWidth="3"/>
    </>}
  </g>;
}
export default function AmInverseGraphsLab({model,values,change}:ActivityProps<AmInverseGraphsModel>){
  const d=mirrorTrial(model,values),last=values.length-1,check=d.view===2,point=d.kind==="point";
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    change(point?2:last-2,mirrorDrag(d,p.x,p.y));
  }
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle" aria-label={check?d.report:d.header+". "+d.note}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}}
      style={{touchAction:"none",cursor:"grab"}}>
      <text x="220" y="19">{d.header}</text>
      <Grid d={d}/>
      <text x="220" y="363">{d.note}</text>
      <text x="220" y="393">{check?d.detail:"Mirror line y = x"}</text>
    </svg>
    {point?<div>
      {["Left","Right","Down","Up"].map((l,i)=><button key={l} type="button"
        onClick={()=>change(2,mirrorGrid(d.u+[-1,1,0,0][i],d.w+[0,0,-1,1][i]))}>{l}</button>)}
    </div>:<>
      <div>{["Original","Both graphs","Inverse"].map((l,n)=>
        <button type="button" key={l} aria-pressed={d.plot===n} onClick={()=>change(last-1,n)}>{l}</button>)}</div>
      <div>
        {d.arc?<button type="button" onClick={()=>change(2,1-values[2])}>Other branch</button>:
          <button type="button" onClick={()=>change(0,(values[0]+1)%4)}>{d.wave?"Next interval":d.segment?"Next segment":"Next slope"}</button>}
        {d.segment&&<button type="button" onClick={()=>change(1,(values[1]+1)%4)}>Next endpoints</button>}
      </div>
    </>}
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={d.view===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    {d.view>0&&<p>{d.explain}</p>}
    {check&&<p data-mirror>{d.report}</p>}
  </div>;
}
