import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {discriminantTrial,type P1DiscriminantModel} from "@/lib/public-p1-discriminant-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P1DiscriminantLab({model,values,change}:ActivityProps<P1DiscriminantModel>){
  const id=useId(),d=discriminantTrial(model,values);
  const {t,a,b,c,contact,parameter,curve,line,roots,test,excluded}=d;
  const turn=a?-b/(2*a):0;
  const width=parameter?8:Math.max(2,Math.ceil(Math.max(Math.abs(turn),...roots.map(Math.abs))+0.75));
  const scale=parameter?Array.from({length:17},(_,n)=>test(n-8)):
    [c,line(0),curve(turn),curve(turn+1),...roots.map(line)];
  const height=Math.ceil(Math.max(2,...scale.map(Math.abs))*1.18);
  const X=(x:number)=>231+168*x/width,Y=(y:number)=>169-109*y/height;
  const path=(f:(n:number)=>number)=>{
    const l=f(-width),r=f(width);
    return "M63 "+Y(l)+" Q231 "+Y(2*f(0)-(l+r)/2)+" 399 "+Y(r);
  };
  return <div className={s.lab}>
    {d.equation.split(",").map(eq=><p key={eq}><LessonFormula tex={eq}/></p>)}
    <RailPlot title={d.title} desc={d.title+". "+d.report} caption={"Parameter t = "+t}
      lo={-8} hi={8} probe={t} move={v=>change(0,v)}>
      <defs><clipPath id={id}><rect x="62" y="48" width="338" height="242"/></clipPath></defs>
      {[-width,-width/2,0,width/2,width].map(x=><g key={x}>
        <path d={"M"+X(x)+" 60V278"} className={s.grid}/><text x={X(x)} y="312">{x}</text>
      </g>)}
      {[-height,0,height].map(y=><g key={y}>
        <path d={"M63 "+Y(y)+"H399"} className={s.grid}/><text x="54" textAnchor="end" y={Y(y)+6}>{y}</text>
      </g>)}
      <path className={s.axis} d="M62 169H403l-7 -4m7 4l-7 4 M231 279V46l-5 7m5 -7l5 7"/>
      <text x="418" y="175">{parameter?"t":"x"}</text><text x="249" y="48">{parameter?"D":"y"}</text>
      {parameter?<g>
        <path className={s.line} d={path(test)}/>
        <path className={s.guide} d={"M"+X(t)+" 60V278"}/>
        {excluded.map(v=><circle key={v} cx={X(v)} cy={Y(test(v))} r={t===v?9:6} fill={paper} stroke={copper} strokeWidth="3"/>)}
        {d.D!==null&&<circle r="7" className={s.point} cx={X(t)} cy={Y(d.D)}/>}
      </g>:<g clipPath={"url(#"+id+")"}>
        <path className={s.line} d={path(curve)}/>
        {contact&&<path className={s.other} d={path(line)}/>}
        {roots.map(x=><circle key={x} r="6" cx={X(x)} cy={Y(line(x))} className={s.point}/>)}
        {d.D===0&&<circle r="10" cx={X(roots[0])} cy={Y(line(roots[0]))} fill="none" stroke={jade} strokeWidth="2"/>}
      </g>}
    </RailPlot>
    {parameter?<p>{d.D===null?"The squared term vanishes here. Check the equation.":"Above zero, on the axis or below zero?"}</p>:
      <p>y = {d.expression}{contact&&<> · y = {d.lineName}</>}</p>}
    <div>
      <button type="button" aria-pressed={!parameter} onClick={()=>change(2,0)}>{contact?"Curve and line":"Equation"}</button>
      <button type="button" aria-pressed={parameter} onClick={()=>change(2,1)}>D against t</button>
      <button type="button" onClick={()=>change(1,d.card%d.count+1)}>Next family</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p>{d.hint}</p>}
    {d.view===2&&<>
      {contact&&<p>Difference {d.current.expression}</p>}
      {d.D!==null&&<p><LessonFormula tex={"D=("+d.current.b+")^2-4("+a+")("+d.current.c+")"}/></p>}
      <p data-disc-report>{d.report}</p>
    </>}
  </div>;
}
