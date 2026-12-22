import type {ActivityProps} from "@/lib/public-activities";
import {offers,plotting,scales,tank,thermometer,trace,type ConversionsModel} from "@/lib/public-conversions-tools";
import s from "./conversions-lab.module.css";

type Point=[number,number];
type Setup={
  x:string;y:string;dx:number;dy:number;x0?:number;y0?:number;count?:number;
  line?:Point[];other?:Point[];point?:Point;path?:boolean;reverse?:boolean;
};
function Grid({x,y,dx,dy,x0=0,y0=0,count=10,line,other,point,path,reverse}:Setup){
  const X=(v:number)=>78+410*(v-x0)/(count*dx);
  const Y=(v:number)=>326-280*(v-y0)/(count*dy);
  const coords=(ps:Point[])=>ps.map(([a,b])=>X(a)+","+Y(b)).join(" ");
  const start=point&&[point[0],y0] as Point,end=point&&[x0,point[1]] as Point;
  const label=(v:number)=>String(Number(v.toFixed(3)));
  const segment=(p?:Point[])=>p?" from ("+p[0].join(", ")+") to ("+p[1].join(", ")+")":"";
  return <svg viewBox="0 0 520 410" role="img" aria-label={x+" horizontally, step "+dx+". "+y+" vertically, step "+dy+". "+count+" intervals per axis."+
    (line?" Solid line"+segment(line):"")+(other?" Dashed line"+segment(other):"")+
    (point?" Marker at "+point.join(", "):"")}>
    {Array.from({length:count+1},(_,i)=>{
      const a=x0+i*dx,b=y0+i*dy;
      return <g key={i}>
        <path className={a===0?s.zero:s.grid} d={"M"+X(a)+" 46V326"}/>
        <path className={b===0?s.zero:s.grid} d={"M78 "+Y(b)+"H488"}/>
        {i%2===0&&<><text x={X(a)} y="357">{label(a)}</text><text x="42" y={Y(b)+7}>{label(b)}</text></>}
      </g>;
    })}
    {y0<0&&(-y0)%dy!==0&&<path className={s.zero} d={"M78 "+Y(0)+"H488"}/>}
    <rect className={s.frame} x="78" y="46" width="410" height="280"/>
    <text x="283" y="29">{y}</text><text x="283" y="397">{x}</text>
    {other&&<polyline className={s.other} points={coords(other)}/>}
    {line&&<polyline className={s.line} points={coords(line)}/>}
    {point&&path&&start&&end&&<>
      <polyline className={s.path} points={coords([start,point,end])}/>
      <circle className={s.origin} cx={X(reverse?end[0]:start[0])} cy={Y(reverse?end[1]:start[1])} r="7"/>
    </>}
    {point&&<circle className={s.mark} cx={X(point[0])} cy={Y(point[1])} r="8"/>}
  </svg>;
}
export default function ConversionsLab({model,values,change}:ActivityProps<ConversionsModel>){
  const [a,b,c,d,e]=values;
  const toggle=(i:number,off:string,on:string)=><button type="button" aria-pressed={!!values[i]} onClick={()=>change(i,1-values[i])}>{values[i]?on:off}</button>;
  const step=(i:number,delta:number,disabled:boolean,label:string)=><button type="button" disabled={disabled} onClick={()=>change(i,values[i]+delta)}>{label}</button>;
  if(model==="cvTrace"){
    const p=trace(values);
    return <div className={s.lab}>
      <label>Scale pair <select value={a} onChange={ev=>change(0,Number(ev.target.value))}>
        {scales.map((r,i)=><option key={r.x} value={i+1}>{r.x} ↔ {r.y}</option>)}
      </select></label>
      <p>Start at {c?p.b+" "+p.y:p.a+" "+p.x}</p>
      <Grid {...p} line={[[0,0],[10*p.dx,10*p.dy]]} point={[p.a,p.b]} path={!!d} reverse={!!c}/>
      {toggle(2,"Read backwards","Read forwards")}{toggle(3,"Trace","Hide path")}
    </div>;
  }
  if(model==="cvExchange"){
    const {blue,gold}=offers(values);
    return <div className={s.lab}>
      <p>Solid · {b?"T":"S"}{c?"   Dashed · "+(b?"S":"T"):""} · input {a} A</p>
      <Grid x="Currency A" y="Currency B" dx={4} dy={6} line={[[0,0],[40,b?60:50]]} other={c?[[0,0],[40,b?50:60]]:undefined} point={[a,b?gold:blue]} path/>
      {toggle(1,"Select T","Select S")}{toggle(2,"Compare rates","One rate")}
    </div>;
  }
  if(model==="cvHeat"){
    const p=thermometer(values);
    return <div className={s.lab}>
      <p>Start at {b?p.f+" °F":p.c+" °C"}</p>
      <Grid x="Celsius (°C)" y="Fahrenheit (°F)" x0={-20} y0={-4} dx={10} dy={18} line={[[-20,-4],[80,176]]} point={[p.c,p.f]} reverse={!!b} path={!!c}/>
      {step(0,-1,a===-4,"−5 °C")}{step(0,1,a===16,"+5 °C")}{toggle(1,"Start in °F","Start in °C")}{toggle(2,"Trace","Hide path")}
    </div>;
  }
  if(model==="cvBuild"){
    const {visible,limit}=plotting(values);
    return <div className={s.lab}>
      <table><caption>Uniform cable</caption><tbody>
        <tr><th scope="row">m</th>{[0,4,8,16,20].map(n=><td key={n}>{n}</td>)}</tr>
        <tr><th scope="row">kg</th>{[0,6,12,24,30].map(n=><td key={n}>{n}</td>)}</tr>
      </tbody></table>
      <Grid x="Length (m)" y="Mass (kg)" dx={a} dy={b} point={visible?[c,d]:undefined} line={e?[[0,0],[limit,1.5*limit]]:undefined}/>
      <p>Point ({c}, {d}){!visible&&" · outside the grid"}</p>
      {step(3,-1,d===0,"−1 kg")}{step(3,1,d===30,"+1 kg")}{toggle(4,"Show line","Hide line")}
    </div>;
  }
  const {valid,litres}=tank(values);
  return <div className={s.lab}>
    <p>Gauge · {a} cm{b?" · dashed rule continues outside calibration":""}</p>
    <Grid x="Gauge (cm)" y="Volume (L)" dx={1} dy={3} y0={-6} count={12} line={[[2,0],[10,24]]} other={b?[[0,-6],[12,30]]:undefined} point={valid?[a,litres!]:b?[a,3*(a-2)]:undefined} path={valid}/>
    {step(0,-1,a===0,"−1 cm")}{step(0,1,a===12,"+1 cm")}{toggle(1,"Extend rule","Hide extension")}
  </div>;
}
