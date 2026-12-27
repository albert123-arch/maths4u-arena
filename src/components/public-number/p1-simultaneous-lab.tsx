import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {pairTrial,type P1SimultaneousModel} from "@/lib/public-p1-simultaneous-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P1SimultaneousLab({model,values,change}:ActivityProps<P1SimultaneousModel>){
  const id=useId(),d=pairTrial(model,values);
  const {plot,k,side,circle,kind,a,b,c,points}=d;
  const reach=circle?Math.max(Math.abs(a),Math.abs(b))+Math.sqrt(c):d.par?Math.abs(d.quad(-b/(2*a))):4;
  const edge=Math.ceil(Math.max(4,Math.abs(k),reach,...points.flatMap(p=>[Math.abs(p.x),Math.abs(p.y)]))+0.5);
  const vertex=-d.B/(2*d.A);
  const width=plot?Math.ceil(Math.max(Math.abs(vertex)+1,2,...points.map(p=>Math.abs(p.z)))+0.75):edge;
  const height=plot?Math.ceil(Math.max(1,Math.abs(d.gap(vertex)),Math.abs(d.C))*1.25):edge;
  const unit=126/edge;
  const X=(v:number)=>220+126*v/width,Y=(v:number)=>168-126*v/height;
  const place=(z:number,w:number)=>!plot&&side?X(w)+" "+Y(z):X(z)+" "+Y(w);
  const f=plot?d.gap:d.quad;
  const path="M"+place(-width,f(-width))+" Q"+place(0,2*f(0)-(f(-width)+f(width))/2)+" "+place(width,f(width));
  function branch(sign:number){
    // Sample each branch separately so the path never joins across the asymptote x = 0.
    return Array.from({length:101},(_,i)=>{
      const x=sign*edge*(.001+.999*(i/100)**2);
      return (i?"L":"M")+place(x,(c-a*x*x)/(b*x));
    }).join("");
  }
  const title=plot?"After substitution":"Two equations";
  return <div className={s.lab}>
    <p><LessonFormula tex={d.lineText}/></p>
    <p><LessonFormula tex={d.curveText}/></p>
    <RailPlot title={title} desc={title+". "+d.report} caption={"Line constant k = "+k}
      lo={-6} hi={6} probe={k} move={v=>change(0,v)}>
      <defs><clipPath id={id}><rect x="93" y="41" width="254" height="254"/></clipPath></defs>
      {[-1,-.5,0,.5,1].map(t=><g key={t}>
        <path d={"M"+X(t*width)+" 42V294 M94 "+Y(t*height)+"H346"} className={s.grid}/>
        <text x={X(t*width)} y="317">{t*width}</text>
        <text x="84" y={Y(t*height)+5} textAnchor="end">{t*height}</text>
      </g>)}
      <path className={s.axis} d="M94 168H353l-6 -4m6 4l-6 4 M220 294V37l-4 6m4 -6l4 6"/>
      <text x="369" y="174">{plot?d.independent:"x"}</text><text x="245" y="46">{plot?"f":"y"}</text>
      <g clipPath={"url(#"+id+")"}>
        {plot||d.par?<path className={s.line} d={path}/>:
          circle?<circle className={s.line} cx={X(a)} cy={Y(b)} r={unit*Math.sqrt(c)}/>:
          kind==="ellipse"?<ellipse className={s.line} cx="220" cy="168" rx={unit*Math.sqrt(2*c)}
            ry={unit*Math.sqrt(2*c/3)} transform="rotate(45 220 168)"/>:
          <path className={s.line} d={branch(-1)+branch(1)}/>}
        {!plot&&<path className={s.other} d={"M"+place(-edge,d.line(-edge))+" L"+place(edge,d.line(edge))}/>}
        {points.map(({x,y,z})=><g key={z}>
          {!plot&&d.view>0&&<path className={s.guide} d={"M220 "+Y(y)+"H"+X(x)+"V168"}/>}
          <circle data-meeting cx={X(plot?z:x)} cy={Y(plot?0:y)} r={points.length===1?7:5.5} className={s.point}/>
        </g>)}
      </g>
    </RailPlot>
    <div>
      <button type="button" aria-pressed={!plot} onClick={()=>change(2,0)}>Both equations</button>
      <button type="button" aria-pressed={!!plot} onClick={()=>change(2,1)}>After substitution</button>
      <button type="button" onClick={()=>change(1,d.card%d.count+1)}>Next system</button>
    </div>
    {plot===1&&<p><LessonFormula tex={"f("+d.independent+")="+d.reduced.slice(0,-2)}/></p>}
    <Modes view={d.view} choose={v=>change(3,v)}/>
    {d.view>0&&<p>{d.hint}</p>}
    {d.view===2&&<>
      <p data-pair-report>{d.report}</p>
      {points.map(p=><p key={p.z}><LessonFormula tex={"(x,y)="+p.tex}/></p>)}
    </>}
  </div>;
}
