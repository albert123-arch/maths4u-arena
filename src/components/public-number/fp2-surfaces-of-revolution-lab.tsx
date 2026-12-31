import type {ActivityProps} from "@/lib/public-activities";
import {display} from "@/lib/public-fp1-rational";
import {camera} from "@/lib/public-solid-view";
import {surfaceTrial,fp2SurfacesOfRevolutionLabs,onRing,type FP2SurfacesOfRevolutionModel} from "@/lib/public-fp2-surfaces-of-revolution-tools";
import {LessonFormula} from "../lesson-formula";
import {RailPlot,Modes,jade} from "./am-vector-plane";
import {TurnButtons} from "./p3-vector-scene";
import s from "./curve-plane.module.css";

type Surface=ReturnType<typeof surfaceTrial>;
function Wireframe({p,turn}:{p:Surface;turn:number}){
  const profile=Array.from({length:41},(_,n)=>p.point(n/40));
  const heights=profile.map(([h])=>h);
  const centre=(Math.min(...heights)+Math.max(...heights))/2;
  const size=Math.max(...profile.map(([h,r])=>Math.hypot(h-centre,r)));
  const view=camera(turn*30+15,p.axis==="y"?35+25*Math.sin(turn*Math.PI/6):24);
  function screen(h:number,r:number,t:number){
    const [x,y]=view(onRing(p.axis,[h-centre,r],t));
    return [(220+121*x/size).toFixed(2),(178-121*y/size).toFixed(2)].join(",");
  }
  const ring=(h:number,r:number)=>Array.from({length:48},(_,n)=>screen(h,r,Math.PI*n/24)).join(" ");
  const across=(angle:number)=>profile.map(([h,r])=>screen(h,r,angle)).join(" ");
  const end=size*1.13;
  const start=screen(p.h,0,0),tip=screen(p.h,p.r,0);
  return <g>
    <polyline className={s.guide} points={screen(centre-end,0,0)+" "+screen(centre+end,0,0)}/>
    {profile.map(([h,r],n)=>n%4===0&&<polygon key={n} points={ring(h,r)} stroke={jade}
      strokeWidth={n===0||n===40?2:1} opacity={n===0||n===40?1:.56} fill="none"/>)}
    {Array.from({length:24},(_,n)=>{
      const a=n*Math.PI/12,b=(n+1)*Math.PI/12;
      const strip=across(a)+" "+profile.map(([h,r])=>screen(h,r,b)).reverse().join(" ");
      return <g key={n}>
        <polygon points={strip} fill={jade} fillOpacity={.08+.05*Math.cos(a)}/>
        {n%2===0&&<polyline points={across(a)} fill="none" stroke={jade} opacity=".55"/>}
      </g>;
    })}
    <polyline data-profile className={s.line} points={across(0)}/>
    <polygon data-band points={ring(p.h,p.r)} className={s.span}/>
    <polyline data-radius points={start+" "+tip} className={s.span}/>
    {[start,tip].map((xy,n)=>{
      const [cx,cy]=xy.split(",");
      return <circle key={n} cx={cx} cy={cy} r="4.5" className={n?s.point:s.dot}/>;
    })}
  </g>;
}

export default function FP2SurfacesOfRevolutionLab({model,values,change}:ActivityProps<FP2SurfacesOfRevolutionModel>){
  const p=surfaceTrial(model,values),flag=fp2SurfacesOfRevolutionLabs[model].fields[2][0];
  return <RotatingSurface p={p} flag={flag} values={values} change={change}/>;
}

export function RotatingSurface({p,flag,values,change}:{
  p:Surface;flag:string;values:ActivityProps["values"];change:ActivityProps["change"];
}){
  const [turn,band,extended,view]=values;
  const axis=p.axis+"-axis",caption=axis+"   Radius "+display(p.r);
  return <div className={s.lab}>
    <p><LessonFormula tex={p.formula}/></p>
    <RailPlot title={p.title} desc={p.title+" around the "+axis+". "+p.guide+" "+caption+". "+p.report}
      lo={0} hi={12} probe={turn} move={v=>change(0,v)} caption={caption} formatTick={v=>v*30+"°"}>
      <Wireframe p={p} turn={turn}/>
    </RailPlot>
    <p>The thick curve generates the surface. The marked circle shows one band. {p.guide}</p>
    <TurnButtons turn={turn} change={v=>change(0,v)}/>
    <div>
      <button type="button" disabled={band===1} onClick={()=>change(1,band-1)}>Previous band</button>
      <button type="button" disabled={band===7} onClick={()=>change(1,band+1)}>Next band</button>
      <button type="button" aria-pressed={!!extended} onClick={()=>change(2,1-extended)}>{flag}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<><p><LessonFormula tex={p.measure}/></p><p>{p.hint}</p></>}
    {view===2&&<>
      <p data-proof-report>{p.report}</p>
      <table>
        <caption>Local measurements about the {axis}</caption>
        <thead><tr><th scope="col">Quantity</th><th scope="col">Value</th></tr></thead>
        <tbody>
          <tr><th scope="row">Axial coordinate</th><td>{display(p.h)}</td></tr>
          <tr><th scope="row">Radius</th><td>{display(p.r)}</td></tr>
          <tr><th scope="row">Area per unit arc</th><td>{display(p.rate)}</td></tr>
        </tbody>
      </table>
    </>}
  </div>;
}
