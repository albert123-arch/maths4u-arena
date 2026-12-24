import type {ActivityProps} from "@/lib/public-activities";
import {interval,readings,steady,vessel,type GraphStoriesModel} from "@/lib/public-s7-interpreting-graphs-tools";
import {camera} from "@/lib/public-solid-view";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

function Plot({row,a,b,trace,vertical,horizontal}:{row:number[];a:number;b:number;trace:boolean;vertical:string;horizontal:string}){
  const {lo,hi}=interval(row,a,b),bottom=Math.min(0,...row),top=Math.max(1,...row);
  const step=Math.max(1,Math.ceil((top-bottom)/6)),base=Math.floor(bottom/step)*step,n=Math.ceil((top-base)/step);
  const X=(i:number)=>52+i*282/(row.length-1),Y=(y:number)=>234-(y-base)*182/(step*n);
  const dots=row.map((y,i)=>X(i)+","+Y(y));
  return <svg viewBox="0 0 370 303" role="img" aria-label={vertical+" against "+horizontal+". Readings from zero in unit steps "+row.join(", ")+". Selected "+a+" and "+b}>
    <text x="52" y="28">{vertical}</text>
    {Array.from({length:n+1},(_,j)=>base+step*j).map(y=><g key={y}>
      <path d={"M52 "+Y(y)+"H334"} className={y?s.grid:s.axis}/>
      <text x="42" y={Y(y)+6} textAnchor="end">{y}</text>
    </g>)}
    {row.map((_,i)=><g key={i}>
      <path d={"M"+X(i)+" 52V234"} className={i?s.grid:s.axis}/>
      {(row.length<10||i%2===0)&&<text x={X(i)} y="258" textAnchor="middle">{i}</text>}
    </g>)}
    <text x="193" y="288" textAnchor="middle">{horizontal}</text>
    <polyline points={dots.join(" ")} className={s.line}/>
    {trace&&<><polyline points={dots.slice(lo,hi+1).join(" ")} className={s.span}/>
      <path d={"M"+X(lo)+" "+Y(row[lo])+"H"+X(hi)+"V"+Y(row[hi])} className={s.guide}/></>}
    {[...new Set([a,b])].map(i=><g key={i}>
      <path d={"M"+X(i)+" 234V"+Y(row[i])+"H52"} className={s.guide}/>
      <circle cx={X(i)} cy={Y(row[i])} r="6" className={s.point}/>
    </g>)}
  </svg>;
}

function Chambers({v,change}:Pick<ActivityProps<GraphStoriesModel>,"change">&{v:number[]}){
  const [lower,upper,t,turn]=v,{row,depth,full}=vessel(v);
  const position=camera(turn,18);
  const ring=(w:number,h:number)=>[[-w,-1],[w,-1],[w,1],[-w,1]].map(([x,z])=>{
    const [u,y]=position([x,h-3,z]);
    return (260+35*u)+","+(132-35*y);
  });
  const layer=(w:number,base:number)=>{
    const low=ring(w,base),high=ring(w,base+3),water=ring(w,Math.min(base+3,depth));
    return <g key={base}>
      {depth>base&&low.map((p,i)=>{const j=(i+1)%4;return <polygon key={i} points={[p,low[j],water[j],water[i]].join(" ")} fill="var(--jade)" fillOpacity=".27"/>;})}
      {depth>base&&depth<=base+3&&<polygon points={water.join(" ")} fill="var(--jade)" stroke="var(--copper)" strokeWidth="3"/>}
      {[low,high].map((r,i)=><polygon key={i} points={r.join(" ")} className={s.axis}/>)}
      {low.map((p,i)=><polyline key={i} points={p+" "+high[i]} className={s.axis}/>)}
    </g>;
  };
  return <div className={s.lab}>
    <TurnStage turn={turn} rotate={n=>change(3,n)} label={"Tank with floor areas "+4*lower+" and "+4*upper+" square centimetres. Depth "+depth+" cm"}>
      {layer(lower,0)}{layer(upper,3)}
    </TurnStage>
    <p>Lower {4*lower} cm² · Upper {4*upper} cm²{t>full?" · overflowing":""}</p>
    <Plot row={row} a={t} b={t} trace={false} vertical="Depth (cm)" horizontal="Time (s)"/>
    <button type="button" onClick={()=>change(2,0)}>Empty tank</button>
    <button type="button" disabled={t===12} onClick={()=>change(2,t+1)}>Add one second</button>
  </div>;
}

export default function GraphStoriesLab({model,values:v,change}:ActivityProps<GraphStoriesModel>){
  if(model==="s7FillingTank")return <Chambers v={v} change={change}/>;
  const fixed=model==="s7SteadyTrace",[a,b,c,d]=v,row=fixed?steady(v):readings[a-1];
  return <div className={s.lab}>
    <Plot row={row} a={fixed?0:b} b={c} trace={!!d} vertical="Reading" horizontal="Input or time"/>
    <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide change":"Trace change"}</button>
    <button type="button" disabled={c===6} onClick={()=>change(2,c+1)}>Next step</button>
    {!fixed&&<button type="button" onClick={()=>change(0,a%6+1)}>Next story</button>}
  </div>;
}
