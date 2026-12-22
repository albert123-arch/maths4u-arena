import {useRef,type PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {byEye,data,readOff,samples,trace,type BivariateModel} from "@/lib/public-bivariate-data-tools";
import s from "./bivariate-data-lab.module.css";

const X=(x:number)=>52+x*34,Y=(y:number)=>310-14*y;
const ticks=Array.from({length:11},(_,i)=>i);
type Props=ActivityProps<BivariateModel>;
function Cross({x,y,marked=false}:{x:number;y:number;marked?:boolean}){
  return <path className={marked?s.selected:s.cross} transform={"translate("+X(x)+" "+Y(y)+")"} d="M-5 -5L5 5M-5 5L5 -5"/>;
}
export default function BivariateLab({model,values:v,change}:Props){
  const [id,b,c,d,input,guide]=v,set=data(id),plot=model==="bvPlot",fit=model==="bvFit",read=model==="bvRead";
  const active=useRef<number|null>(null);
  const visible=plot?(input?set.points.filter((_,i)=>i!==b-1):[]):model==="bvTrace"?trace(v).rows:set.points;
  const compare=fit&&!!d,offsets=fit?byEye(v).offsets:[],focus=read&&guide?readOff(v):null;
  const pt=focus?.point;
  const inView=pt&&pt[0]>=0&&pt[0]<=10&&pt[1]>=0&&pt[1]<=20;
  function move(e:PointerEvent<SVGSVGElement>){
    if(!fit||active.current===null)return;
    const svg=e.currentTarget,m=svg.getScreenCTM();
    if(!m)return;
    const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
    change(active.current,(310-p.matrixTransform(m.inverse()).y)/14);
  }
  const flag=v.length-1,label=plot?"Other points":fit?"Compare sides":read?"Show guides":"Mark first and last";
  const description=visible.map(p=>"("+p.join(", ")+")").join(", ");
  return <div className={s.lab}>
    <p><b>{set.name}</b> · {id}/{samples.length}<br/>x · {set.x} &nbsp; y · {set.y}</p>
    {plot&&<p>Row {b} · ({set.points[b-1].join(", ")})<br/>Your cross · ({c}, {d})</p>}
    <svg viewBox="0 0 434 356" role="img" aria-label={set.name+". Horizontal axis "+set.x+", vertical axis "+set.y+". "+
      (plot?"Your point ("+c+", "+d+"). ":"")+(fit||read?"Line from (0, "+b+") to (10, "+c+"). ":"")+"Data: "+(description||"hidden")}
      onPointerMove={move} onLostPointerCapture={()=>{active.current=null;}}>
      {ticks.map(i=><g key={i}>
        <path className={s.grid} d={"M"+X(i)+" "+Y(0)+"V"+Y(20)+"M"+X(0)+" "+Y(i*2)+"H"+X(10)}/>
        {i<10&&<path className={s.half} d={"M"+X(0)+" "+Y(i*2+1)+"H"+X(10)}/>}
        <text x={X(i)} y="336">{i}</text><text x="29" y={Y(2*i)+6}>{2*i}</text>
      </g>)}
      <path d="M52 30V310H392" className={s.axes}/>
      <text x="416" y="317">x</text><text x="52" y="20">y</text>
      {(fit||read)&&<path className={s.line} d={"M52 "+Y(b)+"L392 "+Y(c)}/>}
      {visible.map(([x,y],i)=><g key={i}>
        {compare&&offsets[i]!==0&&<line x1={X(x)} y1={Y(y)} x2={X(x)} y2={Y(y-offsets[i])} className={s.gap}/>}
        <Cross x={x} y={y}/>
        {model==="bvTrace"&&!!c&&(!i||i===visible.length-1)&&<circle className={s.ring} cx={X(x)} cy={Y(y)} r="10"/>}
      </g>)}
      {plot&&<><path d={"M52 "+Y(d)+"H"+X(c)+"V310"} className={s.guide}/><Cross x={c} y={d} marked/></>}
      {inView&&<><path d={"M52 "+Y(pt[1])+"H"+X(pt[0])+"V310"} className={s.guide}/>
        <circle className={s.ring} cx={X(pt[0])} cy={Y(pt[1])} r="8"/></>}
      {fit&&[b,c].map((y,i)=><g key={i} transform={"translate("+X(i*10)+" "+Y(y)+")"}>
        <circle r="8" className={s.handle}/>
        <circle r="26" fill="transparent" style={{cursor:"ns-resize",touchAction:"none"}} onPointerDown={e=>{
          if(!e.isPrimary||e.button!==0)return;
          active.current=i+1;e.currentTarget.setPointerCapture(e.pointerId);
        }}/>
      </g>)}
    </svg>
    {read&&<><button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Start from y</button><p>Read from {d?"y":"x"} = {input}</p></>}
    <button type="button" aria-pressed={!!v[flag]} onClick={()=>change(flag,1-v[flag])}>{label}</button>
    {focus&&<p aria-live="polite">{focus.message}{pt&&!inView?" · beyond the grid":""}</p>}
    {compare&&<p>Vertical gaps show how far each cross is from the line.</p>}
    <details>
      <summary>Paired observations</summary>
      <table>
        <caption>{set.name}</caption>
        <thead><tr><th scope="col">Row</th><th scope="col">{set.x}</th><th scope="col">{set.y}</th></tr></thead>
        <tbody>{set.points.map(([x,y],i)=><tr key={i}>
          <th scope="row">{plot?<button type="button" aria-label={"Plot row "+(i+1)} aria-pressed={i===b-1} onClick={()=>change(1,i+1)}>{i+1}</button>:i+1}</th>
          <td>{x}</td><td>{y}</td>
        </tr>)}</tbody>
      </table>
    </details>
  </div>;
}
