import type {ActivityProps} from "@/lib/public-activities";
import {system,report,type IntersectionsModel} from "@/lib/public-curve-intersections-tools";
import {reading} from "@/lib/public-reciprocal-tools";
import {CurvePlane,ticks,tracePath} from "./curve-plane";
import s from "./curve-plane.module.css";

export default function IntersectionsLab({model,values:v,change}:ActivityProps<IntersectionsModel>){
  const {hyper,points,curve,line,x:t,rule,linear}=system(model,v),show=!!v[4];
  const xs=ticks(Math.min(-3,t-0.5,...points.map(p=>p.x-1)),Math.max(4,t+0.5,...points.map(p=>p.x+1)));
  const heights=[-3,4,v[2],...points.map(p=>p.y)];
  const ys=ticks(Math.min(...heights)-1,Math.max(...heights)+1);
  const title="y = "+rule+" and y = "+linear,u=curve(t),w=line(t);
  const caption=u===null?"Curve excludes this input":Math.abs(u-w)<1e-9?"Both heights agree":"Different heights";
  const visible=(n:number)=>n>=ys[0]&&n<=ys.at(-1)!;
  return <div className={s.lab}>
    <p>{title}</p>
    <CurvePlane xs={xs} ys={ys} label={title+". Probe at "+t+". "+caption+(show?". "+report(model,v):"")}>
      {({x,y,lo,hi})=><>
        {(hyper?[[lo,-0.02],[0.02,hi]]:[[lo,hi]]).map(([l,r])=>
          <path key={l} className={s.line} d={tracePath(l,r,x,y,n=>curve(n)!)}/>)}
        <line x1={x(lo)} x2={x(hi)} y1={y(line(lo))} y2={y(line(hi))} className={s.other}/>
        <path d={"M"+x(t)+" 26V296"} className={s.guide}/>
        {u!==null&&<circle cx={x(t)} cy={y(u)} r="7" className={s.partner}/>}
        <circle cx={x(t)} cy={y(w)} r="5" className={s.point}/>
        {show&&points.map(p=><g key={p.x}>
          <path d={"M"+x(p.x)+" "+y(0)+"V"+y(p.y)+"H"+x(0)} className={s.guide}/>
          <circle cx={x(p.x)} cy={y(p.y)} r="7" className={s.dot}/>
        </g>)}
      </>}
    </CurvePlane>
    <button type="button" onClick={()=>change(3,Number((t-0.1).toFixed(1)))} disabled={t<=-12}>Back 0.1</button>
    <button type="button" onClick={()=>change(3,Number((t+0.1).toFixed(1)))} disabled={t>=12}>Forward 0.1</button>
    <button type="button" onClick={()=>change(4,1-v[4])} aria-pressed={show}>Mark meetings</button>
    {show&&<p aria-live="polite">{report(model,v)}</p>}
    <table>
      <caption aria-live="polite">{caption}</caption>
      <thead><tr><th scope="col">x</th><th scope="col">Curve y</th><th scope="col">Line y</th></tr></thead>
      <tbody><tr><th scope="row">{t}</th><td>{u===null?"No value":reading(u)}</td><td>{reading(w)}</td></tr></tbody>
    </table>
    {(!visible(w)||u!==null&&!visible(u))&&<p>Some probe heights are outside the window.</p>}
  </div>;
}
