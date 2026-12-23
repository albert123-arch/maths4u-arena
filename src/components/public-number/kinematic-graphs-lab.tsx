import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {approxMotion,ramp,stages,travel,type KinematicModel} from "@/lib/public-kinematic-graphs-tools";
import s from "./curve-plane.module.css";

const makePoints=(xs:number[],ys:number[])=>xs.map((x,i)=>x+","+ys[i]).join(" ");
function Axes({name,top,max,duration,unit,small=false}:{name:string;top:number;max:number;duration:number;unit:string;small?:boolean}){
  const h=small?110:176;
  return <g>
    <text x="72" y={top-16}>{name}</text>
    <path className={s.axis} d={"M72 "+top+"v"+h+"H422"}/>
    {[0,.5,1].map(p=><g key={p}>
      <path className={s.grid} d={"M72 "+(top+h*(1-p))+"H422"}/>
      <text x="65" y={top+h*(1-p)+5} textAnchor="end">{max*p}</text>
      <text x={72+p*350} y={top+h+22} textAnchor={p===1?"end":"middle"}>{duration*p}{p===1?" "+unit:""}</text>
    </g>)}
  </g>;
}
export default function KinematicLab({model,values:v,change}:ActivityProps<KinematicModel>){
  const [a,b,c,d,e]=v;
  const toggle=(i:number,label:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{label}</button>;
  if(model==="kgSpeed"||model==="kgLink"){
    const linked=model==="kgLink",r=ramp(v),max=Math.max(1,a,b),height=linked?110:176;
    const x=(f:number)=>72+350*f,y=(speed:number)=>44+height*(1-speed/max);
    const progress=linked?e/100:1,part=r.at(r.duration*progress),y2=(m:number)=>344-110*m/Math.max(r.distance,1);
    const fractions=Array.from({length:51},(_,i)=>i/50),unit=d?"min":"s";
    return <div className={s.lab}>
      <svg viewBox={linked?"0 0 444 386":"0 0 444 266"} role="img" aria-label={"Speed "+a+" to "+b+" m/s over "+c+" "+unit+(linked?", linked distance at "+e+"%":"")}>
        <Axes name="Speed (m/s)" top={44} max={max} duration={c} unit={unit} small={linked}/>
        <polygon points={makePoints([72,72,x(progress),x(progress)],[y(0),y(a),y(part.speed),y(0)])} fill="var(--jade)" opacity=".24"/>
        <path className={s.line} d={"M72 "+y(a)+"L422 "+y(b)}/>
        {!linked&&!!e&&<>
          <rect x="72" y={y(Math.min(a,b))} width="350" height={height*Math.min(a,b)/max} fill="var(--copper)" opacity=".31"/>
          <path className={s.guide} d={"M72 "+y(Math.min(a,b))+"H422"}/>
        </>}
        {linked&&<>
          <Axes name="Distance travelled (m)" top={234} max={Math.max(1,r.distance)} duration={c} unit={unit} small/>
          <polyline className={s.line} points={makePoints(fractions.map(x),fractions.map(f=>y2(r.at(f*r.duration).distance)))}/>
          <path className={s.guide} d={"M"+x(progress)+" "+y(part.speed)+"V154 M"+x(progress)+" 234V344"}/>
          <circle className={s.point} cx={x(progress)} cy={y(part.speed)} r="6"/>
          <circle className={s.point} cx={x(progress)} cy={y2(part.distance)} r="6"/>
        </>}
      </svg>
      <p>{c} {unit} = {r.duration} seconds</p>
      {toggle(3,"Use minutes")}
      {linked?<>{[0,50,100].map(p=><button type="button" key={p} aria-pressed={e===p} onClick={()=>change(4,p)}>{p}%</button>)}</>:toggle(4,"Split the area")}
      {!linked&&!!e&&<p>Rectangle {Math.min(a,b)*r.duration} m · triangle {Math.abs(a-b)*r.duration/2} m</p>}
    </div>;
  }
  if(model==="kgStages"){
    const r=stages(v),xs=r.times.map(t=>72+350*t/r.times[3]),ys=[220,44,44,220];
    return <div className={s.lab}>
      <svg viewBox="0 0 444 263" role="img" aria-label={"Top speed "+a+" m/s, stage durations "+v.slice(1,4).join(", ")+" seconds"}>
        <Axes name="Speed (m/s)" top={44} max={a} duration={r.times[3]} unit="s"/>
        {r.areas.map((n,i)=><polygon key={i} points={makePoints([xs[i],xs[i],xs[i+1],xs[i+1]],[220,ys[i],ys[i+1],220])}
          fill={i===1?"var(--copper)":"var(--jade)"} fillOpacity=".27" stroke="currentColor"/>)}
        <polyline className={s.line} points={makePoints(xs,ys)}/>
      </svg>
      {toggle(4,"Show areas")}
      <table><caption>Stage endpoints</caption><thead><tr><th scope="col">Time (s)</th><th scope="col">m/s</th><th scope="col">Stage (m)</th></tr></thead>
        <tbody>{r.times.map((t,i)=><tr key={t}><th scope="row">{t}</th><td>{r.speeds[i]}</td><td>{!i?"–":e?r.areas[i-1]:"?"}</td></tr>)}</tbody>
      </table>
    </div>;
  }
  const height=model==="kgHeight",plot=model==="kgPlot",slope=model==="kgSlope",total=height?!!b:model==="kgTravel"&&!!c;
  const r=travel(height?5:a),p=r.read(height?a:b),values=total?r.distances:r.positions;
  const data=values.map((u,i)=>plot&&b===i?c:u),max=Math.max(...data,...values,plot?12:1);
  const x=(t:number)=>72+350*t/r.total,y=(n:number)=>220-176*n/max,unit=height?"s":"min";
  const label=(total?"Distance travelled":height?"Height":"Distance from base")+(height?" (m)":" (km)");
  const xs=r.times.map(x),ys=data.map(y),pos=total?p.distance:p.position;
  function move(ev:PointerEvent<SVGSVGElement>){
    const m=ev.currentTarget.getScreenCTM();
    if(!m||slope)return;
    const u=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(m.inverse());
    if(plot)change(2,Math.max(0,Math.min(60,Math.round((220-u.y)*max/176))));
    else change(height?0:1,Math.max(0,Math.min(r.total,Math.round((u.x-72)*r.total/350))));
  }
  return <div className={s.lab}>
    <p>{r.name} · {plot?"Set the point at "+r.times[b]+" min":slope?"Stage "+b:p.t+" "+unit+" · "+approxMotion(pos)+(height?" m":" km")}</p>
    <svg viewBox="0 0 444 269" role="img" aria-label={r.name+" · "+label+" at times "+r.times.join(", ")+" "+unit}
      style={slope?undefined:{touchAction:"none",cursor:"crosshair"}}
      onPointerDown={ev=>{if(!slope&&ev.isPrimary){ev.currentTarget.setPointerCapture(ev.pointerId);move(ev);}}}
      onPointerMove={ev=>{if(ev.currentTarget.hasPointerCapture(ev.pointerId))move(ev);}}>
      <Axes name={label} top={44} max={max} duration={r.total} unit={unit}/>
      <polyline className={s.line} points={makePoints(xs,ys)}/>
      {r.times.map((t,i)=><circle key={i} className={plot&&i===b?s.point:s.partner} cx={xs[i]} cy={ys[i]} r={plot&&i===b?7:5}/>)}
      {plot&&!!d&&<circle cx={xs[b]} cy={y(values[b])} r="11" stroke="currentColor" strokeWidth="2" fill="none"/>}
      {slope&&<><path className={s.span} d={"M"+xs[b-1]+" "+ys[b-1]+"L"+xs[b]+" "+ys[b]}/>
        {!!c&&<path className={s.guide} d={"M"+xs[b-1]+" "+ys[b-1]+"H"+xs[b]+"V"+ys[b]}/>}</>}
      {!plot&&!slope&&<>
        <path className={s.guide} d={"M72 "+y(pos)+"H"+x(p.t)+"V220"}/>
        <circle className={s.point} cx={x(p.t)} cy={y(pos)} r="7"/>
      </>}
    </svg>
    {plot?toggle(3,"Mark target"):slope?toggle(2,"Show rise and run"):height?toggle(1,"Total vertical distance"):toggle(2,"Distance travelled")}
    {slope&&!!c&&<p>Rise {r.legs[b-1].delta} km · run {r.legs[b-1].duration} min</p>}
    <table><caption>{plot?"Target journey":label}</caption>
      <thead><tr><th scope="col">{unit}</th><th scope="col">{height?"m":"km"}</th></tr></thead>
      <tbody>{r.times.map((t,i)=><tr key={t}><th scope="row">{t}</th><td>{values[i]}</td></tr>)}</tbody>
    </table>
  </div>;
}
