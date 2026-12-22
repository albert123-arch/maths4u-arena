import type {ActivityProps} from "@/lib/public-activities";
import {approx,rad} from "@/lib/public-right-triangle-ratios-tools";
import {curves,hits,period,poles,trigNames,trigValue,type TrigGraphsModel} from "@/lib/public-trig-graphs-tools";
import s from "./trig-graphs-lab.module.css";

type Props=ActivityProps<TrigGraphsModel>;
function Radius({angle,fn,show}:{angle:number;fn:number;show:boolean}){
  const x=83*Math.cos(angle*rad),y=-83*Math.sin(angle*rad);
  return <svg className={s.circle} viewBox="0 0 340 216" role="img" aria-label={"Unit radius at "+angle+" degrees measured anticlockwise from the positive horizontal."}>
    <g transform="translate(170 108)">
      <circle className={s.axis} r="83"/>
      <path className={s.grid} d="M-110 0H110M0 -99V99"/>
      <text x="147" y="7">cos</text><text x="24" y="-88">sin</text>
      {show&&<>
        <path className={s.dash} d={"M"+x+" 0V"+y+"H0"}/>
        {fn!==2&&<path className={s.level} d={"M0 0L"+(fn?x:0)+" "+(fn?0:y)}/>}
      </>}
      <path className={s.curve} d={"M0 0L"+x+" "+y}/>
      <circle className={s.hit} cx={x} cy={y} r="6"/>
    </g>
  </svg>;
}
const xAxis=(x:number)=>60+1.06*x;
const ticks=[0,90,180,270,360];
function Plot({fn,k,levels,at,marks,show}:{fn:number;k:number;levels:number[];at:number|null;marks:number[];show:boolean}){
  const limit=fn===2?3.45:Math.max(1.35,...levels.map(n=>Math.abs(n)+.35));
  const yAxis=(y:number)=>137-116*y/limit;
  const yMarks=limit>=3?[-3,-2,-1,0,1,2,3]:limit>=2?[-2,-1,0,1,2]:[-1,0,1];
  const value=at===null?null:trigValue(fn,k*at);
  const branches=curves(fn,k,limit),gaps=poles(fn,k);
  const name=trigNames[fn]+"("+(k===1?"":k)+"x)";
  return <>
    <svg viewBox="0 0 480 302" role="img" aria-label={"Graph of "+name+" for x from 0 to 360 degrees."+(gaps.length?" Asymptotes at "+gaps.join(", ")+" degrees.":"")+(levels.length?" Horizontal levels "+levels.join(" and ")+".":"")}>
      {ticks.map(x=><g key={x}>
        <path className={s.grid} d={"M"+xAxis(x)+" 17V257"}/>
        <text x={xAxis(x)} y="286">{x}°</text>
      </g>)}
      {yMarks.map(y=><g key={y}><path className={s.grid} d={"M60 "+yAxis(y)+"H442"}/>
        <text x="29" y={yAxis(y)+7}>{y}</text></g>)}
      <path className={s.axis} d="M60 17V257M60 137H442"/>
      {gaps.map(a=><path className={s.pole} key={a} d={"M"+xAxis(a)+" 18V257"}/>)}
      {branches.map((points,i)=><polyline key={i} className={s.curve} points={points.map(([x,y])=>xAxis(x).toFixed(2)+","+yAxis(y).toFixed(2)).join(" ")}/>)}
      {levels.map((y,i)=><path className={i?s.dash:s.level} key={i} d={"M60 "+yAxis(y)+"H442"}/>)}
      {at!==null&&<path className={s.cursor} d={"M"+xAxis(at)+" 15V259"}/>}
      {show&&marks.map(x=>{
        const y=trigValue(fn,k*x);
        if(y===null||Math.abs(y)>limit)return null;
        return <g key={x}>
          <path className={s.guide} d={"M"+xAxis(x)+" "+yAxis(y)+"V258"}/>
          <circle className={s.hit} cx={xAxis(x)} cy={yAxis(y)} r="6"/>
        </g>;
      })}
    </svg>
    {at!==null&&<p aria-live="polite">x = {at}°{value===null?" · no value":Math.abs(value)>limit?" · outside the vertical scale":""}</p>}
    {gaps.length>0&&<p>Vertical dashes · no value at {gaps.map(x=>x+"°").join(", ")}</p>}
    {levels.length>0&&show&&<p aria-live="polite">{marks.length?"Intersections at "+marks.map(x=>approx(x)+"°").join(", "):"No intersections"}</p>}
  </>;
}
export default function TrigGraphsLab({model,values:v,change}:Props){
  const [fn,b,c]=v,periodMode=model==="tgPeriod",sweep=model==="tgSweep",pair=model==="tgPair";
  const k=periodMode?b:1,at=sweep?b:periodMode?c:null,levels=pair?[b,c]:model==="tgCut"?[b]:[];
  const index=v.length-1,show=!!v[index],step=period(fn,k);
  const marks=at===null?hits(fn,levels):periodMode&&show?
    Array.from({length:Math.floor(360/step)+1},(_,i)=>at%step+i*step).filter(x=>x<=360):[at];
  return <div className={s.lab}>
    <div role="group" aria-label="Function">
      {trigNames.map((name,i)=><button type="button" key={i} aria-pressed={fn===i} onClick={()=>change(0,i)}>{name}</button>)}
    </div>
    <p>y = {trigNames[fn]} {k===1?"x":"("+k+"x)"}{levels.length?" · y = "+levels.join(" and y = "):""}</p>
    {sweep&&<Radius angle={b} fn={fn} show={show}/>}
    <Plot fn={fn} k={k} at={at} levels={levels} marks={marks} show={show||at!==null}/>
    <button type="button" aria-pressed={show} onClick={()=>change(index,1-v[index])}>
      {sweep?"Draw projections":periodMode?"Mark repeats":"Mark solutions"}
    </button>
    {at!==null&&ticks.map(x=><button type="button" key={x} aria-pressed={at===x} onClick={()=>change(sweep?1:2,x)}>{x}°</button>)}
    {periodMode&&<p>Matching phases repeat the whole curve, including its direction of travel.</p>}
  </div>;
}
