import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {p1InequalitiesLabs,relations,signTrial,type P1InequalitiesModel} from "@/lib/public-p1-inequalities-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P1InequalitiesLab({model,values,change}:ActivityProps<P1InequalitiesModel>){
  const id=useId(),d=signTrial(model,values);
  const {x,f,roots,closed,discrete}=d;
  const X=(t:number)=>220+26*t;
  const scale=Math.max(Math.abs(f(d.h)),Math.abs(d.a)*1.4);
  const Y=(v:number)=>117-61*v/scale;
  const path="M38 "+Y(f(-7))+" Q220 "+Y(2*f(0)-(f(-7)+f(7))/2)+" 402 "+Y(f(7));
  const mark=(v:number,on:boolean)=><circle key={v} r="5.5" cx={X(v)} cy="252" stroke={copper} strokeWidth="2.5" fill={on?copper:paper}/>;
  return <div className={s.lab}>
    <p><strong>{d.expression} {d.relation} 0</strong></p>
    <RailPlot title={p1InequalitiesLabs[model].title} desc={d.expression+" "+d.relation+" 0. "+d.report}
      lo={-6} hi={6} probe={x} move={n=>change(0,n)} caption={"x = "+x+" · f(x) = "+f(x)}>
      <defs><clipPath id={id}><rect x="37" y="38" width="366" height="155"/></clipPath></defs>
      <path className={s.axis} d="M38 117H408l-7 -5m7 5l-7 5 M220 191V39l-5 7m5 -7l5 7"/>
      <text x="422" y="123">x</text><text x="244" y="51">y</text>
      <text x="22" y="68">+</text><text x="22" y="176">−</text>
      <g clipPath={"url(#"+id+")"}>
        <path d={path} className={s.line}/>
        <path d={"M"+X(x)+" 38V192"} className={s.other}/>
        <circle cx={X(x)} cy={Y(f(x))} r="5.5" className={s.point}/>
      </g>
      {roots.map(root=><g key={root}>
        <path className={s.guide} d={"M"+X(root)+" 117V252"} opacity=".6"/>
        <circle cx={X(root)} cy="117" r="4.5" fill={jade}/>
      </g>)}
      <path d="M38 252H402" className={s.axis} opacity=".65"/>
      {d.intervals.map(({l,r,sign,on})=><g key={l}>
        <text x={X((l+r)/2)} y="224">{sign}</text>
        {!discrete&&on&&<g strokeWidth="5" stroke={copper} fill="none">
          <path d={"M"+X(l)+" 252H"+X(r)}/>
          {l===-7&&<path d="M48 244L38 252L48 260"/>}
          {r===7&&<path d="M392 244L402 252L392 260"/>}
        </g>}
      </g>)}
      {discrete?d.integers.map(v=>mark(v,d.accepts(v))):roots.map(v=>mark(v,closed))}
      {[-6,-4,-2,0,2,4,6].map(v=><g key={v}>
        <path d={"M"+X(v)+" 264v7"} className={s.axis}/><text x={X(v)} y="295">{v}</text>
      </g>)}
      <path d={"M"+X(x)+" 242l-7 -10h14Z"} fill="currentColor"/>
    </RailPlot>
    <div>
      {relations.map((symbol,i)=><button type="button" key={i} aria-label={"Choose "+symbol}
        aria-pressed={d.op===i} onClick={()=>change(2,i)}>{symbol}</button>)}
    </div>
    <div>
      <button type="button" aria-pressed={!discrete} onClick={()=>change(3,0)}>Real line</button>
      <button type="button" aria-pressed={discrete} onClick={()=>change(3,1)}>Integers</button>
      <button type="button" onClick={()=>change(1,d.card%d.count+1)}>Next curve</button>
    </div>
    <p>{discrete?"Filled dots are solutions from "+d.lo+" to "+d.hi+".":"Keep highlighted intervals and filled points. Exclude open circles."}</p>
    <Modes view={d.view} choose={n=>change(4,n)}/>
    {d.view>0&&<>
      <p>{d.hint}</p>
      <p><LessonFormula tex={"D=("+d.b+")^2-4("+d.a+")("+d.c+")="+d.D}/></p>
      <p>{roots.length?"Zeros at "+d.labels.join(" and ")+".":"No real zero."}</p>
    </>}
    {d.view===2&&<p data-sign-report>{d.report}</p>}
  </div>;
}
