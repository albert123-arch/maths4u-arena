import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {implicitTrial,p3ImplicitLabs,type CurvePoint,type P3ImplicitModel} from "@/lib/public-p3-implicit-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export function ContactPlot({param,ranges,extent,point,tangent,normal,second,arrow=false}:{
  param:(v:number)=>CurvePoint;ranges:CurvePoint[];extent:number;point:CurvePoint;tangent:CurvePoint;
  normal:boolean;second?:CurvePoint;arrow?:boolean;
}){
  const id=useId(),[x,y]=point,[a,b]=tangent,length=Math.hypot(a,b);
  const X=(p:number)=>220+115*p/extent,Y=(q:number)=>164-115*q/extent;
  const coord=([p,q]:CurvePoint)=>X(p)+" "+Y(q);
  const line=(a:number,b:number)=>{
    const k=4*extent/length;
    return "M"+coord([x-k*a,y-k*b])+"L"+coord([x+k*a,y+k*b]);
  };
  const draw=([l,r]:CurvePoint)=>Array.from({length:241},(_,i)=>(i?"L":"M")+coord(param(l+(r-l)*i/240))).join("");
  return <g>
    <defs><clipPath id={id}><rect x="104" y="48" width="232" height="232"/></clipPath></defs>
    {[-extent,-extent/2,0,extent/2,extent].map(v=><g key={v}>
      <path className={v?s.grid:s.axis} d={"M105 "+Y(v)+"H335M"+X(v)+" 49V279"}/>
      <text x={X(v)} y="302">{v}</text>
      <text x="91" textAnchor="end" y={Y(v)+6}>{v}</text>
    </g>)}
    <text x="360" y="170">x</text><text x="239" y="43">y</text>
    <g clipPath={"url(#"+id+")"}>
      {ranges.map((p,i)=><path key={i} className={s.line} d={draw(p)}/>)}
      {length>1e-9&&<>
        <path data-tangent className={s.other} d={line(a,b)}/>
        {normal&&<path data-normal className={s.guide} d={line(-b,a)}/>}
        {arrow&&<path d="M0 0H37M27 -6L37 0L27 6" className={s.span}
          transform={"translate("+coord(point)+") rotate("+(-Math.atan2(b,a)*180/Math.PI)+")"}/>}
      </>}
    </g>
    {second&&<circle cx={X(second[0])} cy={Y(second[1])} r="5" className={s.point}/>}
    <circle cx={X(x)} cy={Y(y)} r="6" className={s.partner}/>
  </g>;
}

export default function P3ImplicitLab({model,values,change}:ActivityProps<P3ImplicitModel>){
  const t=implicitTrial(model,values),fields=p3ImplicitLabs[model].fields,[[,lo,hi]]=fields;
  const next=(i:number)=>change(i,values[i]===fields[i][2]?fields[i][1]:values[i]+1);
  const ranges:CurvePoint[]=t.product?[[-5,-.4],[.4,5]]:t.exp?[[-6,2.2]]:t.axes?[[-3,3]]:[[0,24]];
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={t.probe} move={v=>change(0,v)}>
      <ContactPlot param={t.param} ranges={ranges} extent={t.exp?6:t.mixed?3:t.axes?4:5}
        point={[t.x,t.y]} tangent={[t.B,-t.A]} normal={!!t.normal} second={t.circle?[t.x,-t.y]:undefined}/>
      <text x="220" y="325">{t.label}</text>
    </RailPlot>
    <p>The coloured dashes show the tangent. {t.normal?"Short dashes show the normal.":t.circle?"The second dot is the reflected point.":"Move the point to compare directions."}</p>
    <div>
      <button type="button" onClick={()=>next(1)}>{t.circle?"Next radius":t.axes?"Swap axes":t.exp?"Shift curve":"Switch sign"}</button>
      <button type="button" onClick={()=>next(2)}>Toggle normal</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p>
      <p><LessonFormula tex={"A+By'=0"}/></p></>}
    {t.view===2&&<p data-implicit-report>{t.report} Readings use up to four decimal places.</p>}
  </div>;
}
