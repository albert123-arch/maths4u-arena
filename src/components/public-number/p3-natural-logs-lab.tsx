import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {naturalLogsTrial,p3NaturalLogsLabs,type P3NaturalLogsModel} from "@/lib/public-p3-natural-logs-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3NaturalLogsLab({model,values,change}:ActivityProps<P3NaturalLogsModel>){
  const id=useId(),t=naturalLogsTrial(model,values),{probe,k,view,x,y,clock,inverse,log,exp,rate}=t;
  const fields=p3NaturalLogsLabs[model].fields,[[,lo,hi]]=fields;
  function next(i:number){
    const [,min,max,inc]=fields[i];
    change(i,values[i]===max?min:values[i]+inc);
  }
  const minX=clock?0:rate?-1:inverse?-2:-3,maxX=clock?10:rate?1:inverse?4:3;
  const bottom=inverse?-2:log?-4:0,top=inverse?4:log?4:clock?Math.ceil(Math.max(t.curve(10)!,t.t,t.target)/10)*10:
    Math.max(5,Math.ceil(y??0));
  const X=(x:number)=>inverse?111+(x+2)*36:76+(x-minX)*304/(maxX-minX);
  const Y=(y:number)=>269-(y-bottom)*216/(top-bottom);
  const pt=(x:number,y:number)=>X(x)+" "+Y(y);
  const curve=(f:(x:number)=>string,l:number,r:number)=>Array.from({length:181},(_,i)=>(i?"L":"M")+f(l+(r-l)*i/180)).join("");
  const line=log?curve(v=>pt((Math.exp(v)-t.b)/t.m,v),bottom,Math.log(10)):
    curve(z=>pt(z,t.curve(z)!),minX,maxX);
  const other=inverse?curve(z=>pt(Math.exp(z),z),-2,Math.log(4)):
    rate?curve(z=>pt(z,Math.exp(-t.slope*z)),-1,1):"M"+pt(minX,t.target)+"L"+pt(maxX,t.target);
  const xTicks=inverse?[-2,0,2,4]:clock?[0,2,4,6,8,10]:rate?[-1,-.5,0,.5,1]:[-3,-2,-1,0,1,2,3];
  const yTicks=inverse?[-2,0,2,4]:log?[-4,-2,0,2,4]:[0,top/2,top];
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={probe} move={v=>change(0,v)}>
      <defs><clipPath id={id}><rect x={X(minX)-1} y="52" width={X(maxX)-X(minX)+2} height="218"/></clipPath></defs>
      {xTicks.map(z=><g key={z}>
        <path className={z?s.grid:s.axis} d={"M"+X(z)+" 53V269"}/>
        <text x={X(z)} y="291">{z}</text>
      </g>)}
      {yTicks.map(v=><g key={v}>
        <path className={v?s.grid:s.axis} d={"M"+X(minX)+" "+Y(v)+"H"+X(maxX)}/>
        <text x={X(minX)-12} textAnchor="end" y={Y(v)+6}>{v}</text>
      </g>)}
      <text x={X(maxX)+22} y={Y(0)+6}>{clock?"t":"x"}</text>
      <text x={X(0)} y="44">{clock?"Q":"y"}</text>
      <g clipPath={"url(#"+id+")"}>
        {inverse&&<path className={s.guide} d={"M"+pt(-2,-2)+"L"+pt(4,4)}/>}
        {log&&<path className={s.guide} d={"M"+X(t.edge)+" 53V269"}/>}
        <path className={s.line} d={line}/>
        <path className={s.other} d={other}/>
        {inverse&&<path className={s.guide} d={"M"+pt(x,y!)+"L"+pt(y!,x)}/>}
        {!inverse&&<path className={s.guide} d={"M"+X(x)+" 53V269"}/>}
      </g>
      {(clock||exp||log)&&<circle cx={X(t.crossing)} cy={Y(t.target)} r="6" fill={t.op%2?paper:jade} stroke={jade} strokeWidth="3"/>}
      {y!==null&&<circle data-probe-height={t.read} cx={X(x)} cy={Y(y)} r={inverse&&k?5:7} className={s.partner}/>}
      {inverse&&<circle data-mirror={k} cx={X(y!)} cy={Y(x)} r={k?7:5} className={s.point}/>}
      {rate&&<circle cx={X(x)} cy={Y(Math.exp(-t.slope*x))} r="4" fill={copper}/>}
      <text x="220" y="320">{inverse?(k?"Log input · ":"Exponential output · ")+t.read:
        clock?"Q = "+t.read+" · target "+t.target:rate?"Height = "+t.read:
        !t.valid?t.read:"Height "+t.read+" · "+(t.accepted?"True":"False")}</text>
    </RailPlot>
    <p>{inverse?"The solid exponential and dashed logarithm are reflections across y = x. The larger dot marks the starting point.":
      rate?"The solid graph uses k and the dashed graph uses −k. Compare the two heights at the probe.":
      "Compare the solid curve with the dashed target. A hollow crossing excludes equality."}</p>
    <div>
      <button type="button" onClick={()=>next(1)}>{inverse?"Swap start":clock||rate?"Next rate":"Next example"}</button>
      {fields.length===4&&<button type="button" onClick={()=>next(2)}>{clock?"Next amount":"Change rule"}</button>}
    </div>
    <Modes view={view} choose={v=>change(fields.length-1,v)}/>
    {view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {view===2&&<>
      <p data-natural-report>{t.report}</p>
      <p>Readings show up to four decimal places. Use the exact expression for an endpoint.</p>
    </>}
  </div>;
}
