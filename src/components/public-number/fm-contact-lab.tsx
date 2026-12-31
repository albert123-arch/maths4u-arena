import {useEffect,useId,useState} from "react";
import type {Activity,ActivityProps} from "@/lib/public-activities";
import {contactScene,radius,type Contact} from "@/lib/public-fm-contact";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Pair=readonly [number,number];
function Trace({a,b,colour,after}:{a:Pair;b:Pair;colour:string;after:boolean}){
  const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
  if(length<1e-6)return null;
  return <g transform={"translate("+a.join(" ")+") rotate("+Math.atan2(dy,dx)*180/Math.PI+")"} fill={colour} stroke={colour}>
    <path d={"M0 0H"+length} strokeWidth="3" strokeDasharray={after?"7 4":undefined}/>
    {length>17&&<path d="M-6 -5L5 0L-6 5Z" transform={"translate("+length*0.57+" 0)"}/>}
  </g>;
}

export function FMContactLab({trial:d,activity,values,change}:{
  trial:Contact;activity:Activity;values:number[];change:ActivityProps["change"];
}){
  const [oblique,setOblique]=useState(false),[start,setStart]=useState<number|null>(null);
  const [playhead,setPlayhead]=useState(0),id=useId();
  useEffect(()=>{
    if(start===null)return;
    let animation=0;
    function tick(time:number){
      if(start===null)return;
      const n=Math.max(0,(time-start)/200);
      if(n>=16){setStart(null);change(0,16);return}
      setPlayhead(n);
      animation=requestAnimationFrame(tick);
    }
    animation=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(animation);
  },[start,change]);
  const frame=start===null?values[0]:playhead,view=values[3];
  const move=(n:number)=>{setStart(null);change(0,n)};
  const run=()=>{
    if(start!==null){move(Math.round(frame));return}
    const n=frame===16?0:frame;
    setPlayhead(n);setStart(performance.now()-n*200);
  };
  const {project,scale,wall,axis}=contactScene(d,oblique),r=radius*scale;
  // Draw the farther sphere first after applying the same table rotation as the camera.
  const depth=(p:readonly number[])=>p[0]*Math.sin(Math.PI/12)+p[1]*Math.cos(Math.PI/12);
  const order=d.bodies.map((body,i)=>({body,i}));
  if(oblique)order.sort((a,b)=>depth(a.body.at(frame))-depth(b.body.at(frame)));
  const time=(frame-8)/16;
  const caption=frame===8?"Contact · t = 0":Math.abs(time).toFixed(3)+" s "+(time<0?"before":"after")+" impact";
  const title=d.B?"Smooth spheres · plan axes":"Smooth wall · plan axes";
  return <div className={s.lab}>
    <p><LessonFormula tex={d.formula}/></p>
    <RailPlot title={oblique?(d.B?"Smooth spheres · 3D":"Smooth wall · 3D"):title} desc={caption+". "+d.guide+" "+d.report} lo={0} hi={16} probe={frame}
      move={move} caption={caption} formatTick={n=>n?"+0.5 s":"−0.5 s"}>
      <text x="220" y="49">{oblique?"Axes shown in plan view":"Tangent → · Normal ↓"}</text>
      <g data-projection={oblique?"3d":"plan"}>
        {!d.B&&<polygon data-wall="" points={wall.map(p=>project(p).join(",")).join(" ")}
          fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth={oblique?2:5}/>}
        <path d={"M"+project(axis[0])+"L"+project(axis[1])} className={s.guide}/>
        {order.map(({body,i})=>{
          const point=body.at(frame),[x,y]=project(point),[sx,sy]=project([point[0],point[1],0]);
          const a=project(body.at(0)),contact=project(body.at(8)),b=project(body.at(16));
          const colour=i?copper:jade,key=id+"-ball-"+i;
          return <g key={i}>
            <defs><radialGradient id={key} cx="32%" cy="25%" r="76%">
              <stop stopColor={paper}/><stop offset="0.55" stopColor={colour}/><stop offset="1" stopColor={colour}/>
            </radialGradient></defs>
            <Trace a={a} b={contact} colour={colour} after={false}/>
            <Trace a={contact} b={b} colour={colour} after/>
            {oblique&&<ellipse cx={sx} cy={sy} rx={r} ry={r*0.55} fill="currentColor" opacity=".18"/>}
            <circle data-body={i?"B":"A"} cx={x} cy={y} r={r} fill={oblique?"url(#"+key+")":colour}
              stroke={paper} strokeWidth="1.5"/>
            {i===1&&<circle cx={x} cy={y} r={r*0.37} fill="none" stroke={paper} strokeWidth="2"/>}
          </g>;
        })}
      </g>
      <text x="220" y="291">{d.B?"A plain · B ringed":"Smooth fixed wall"}</text>
      <text x="220" y="317">Solid in · Dashed out</text>
    </RailPlot>
    <p>Components are (tangent, normal) in plan view. {d.guide}</p>
    <div>
      <button type="button" onClick={run}>{start===null?"Run impact":"Pause"}</button>
      <button type="button" onClick={()=>move(0)}>Before</button>
      <button type="button" onClick={()=>move(8)}>Contact</button>
      <button type="button" onClick={()=>move(16)}>After</button>
      <button type="button" aria-pressed={oblique} onClick={()=>setOblique(v=>!v)}>3D view</button>
    </div>
    <div>{[1,2].map(i=><button type="button" key={i} aria-pressed={!!values[i]}
      onClick={()=>{setStart(null);change(i,1-values[i]);}}>{activity.fields[i][0]}</button>)}</div>
    <Modes view={view} choose={n=>change(3,n)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p data-contact-report="">{d.report}</p>
      <table>
        <caption>Contact data to 3 d.p. where needed</caption>
        <thead><tr><th scope="col">Quantity</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
        <tbody>{d.rows.map(([label,u,v])=><tr key={label}><th scope="row">{label}</th><td>{u}</td><td>{v}</td></tr>)}</tbody>
      </table>
    </>}
  </div>;
}
