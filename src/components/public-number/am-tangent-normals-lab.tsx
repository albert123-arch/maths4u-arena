import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {contactTrial,type AmTangentNormalsModel} from "@/lib/public-am-tangent-normals-tools";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const short=(n:number)=>decimal(Number(n.toFixed(2)));
type Trial=ReturnType<typeof contactTrial>;

// The view follows P. Equal units keep the two directions perpendicular on screen.
function ContactPlot({d}:{d:Trial}){
  const id=useId(),unit=d.zoom?96:48,step=48/unit;
  const x=220,y=167,X=(t:number)=>x+(t-d.a)*unit,Y=(t:number)=>y-(t-d.b)*unit;
  const line=(u:number,v:number)=>"M"+(x-200*u)+" "+(y-200*v)+"L"+(x+200*u)+" "+(y+200*v);
  const {dx,dy}=d,showT=d.line!==2,showN=d.line!==0;
  let path="",pen=false,prior=d.a-3*step;
  for(let i=0;i<=288;i++){
    const t=d.a+(i-144)*step/48,f=d.curve.value(t);
    if(!Number.isFinite(f)){pen=false;prior=t;continue;}
    if(d.gap!==null&&prior<d.gap&&d.gap<=t)pen=false;
    path+=(pen?"L":"M")+X(t).toFixed(2)+" "+Math.max(-400,Math.min(750,Y(f))).toFixed(2);
    pen=true;prior=t;
  }
  const notch="M"+(x+15*dx)+" "+(y+15*dy)+"l"+(-15*dy)+" "+15*dx+"l"+(-15*dx)+" "+(-15*dy);
  return <g data-contact>
    <defs><clipPath id={id}><rect x="76" y="47" width="288" height="240"/></clipPath></defs>
    <path d="M76 47H364V287H76Z" className={s.grid}/>
    {[-2,-1,0,1,2].map(t=><path key={t} d={"M"+(x+t*48)+" 47V287M76 "+(y-48*t)+"H364"} className={s.grid}/>)}
    <text x="55" y="47">y</text>
    <text x="391" y="310">x</text>
    {[-2,0,2].map(t=><g key={t}>
      <text x={x+48*t} y="310">{short(d.a+t*step)}</text>
      <text x="68" y={y-48*t+6} textAnchor="end">{short(d.b+t*step)}</text>
    </g>)}
    <g clipPath={"url(#"+id+")"}>
      <path d={"M"+X(0)+" 47V287M76 "+Y(0)+"H364"} className={s.grid} style={{opacity:.55}}/>
      <path data-curve className={s.line} d={path}/>
      {showT&&<path data-tangent className={s.axis} d={line(dx,dy)}/>}
      {showN&&<path data-normal className={s.other} d={line(-dy,dx)}/>}
      {d.target!==null&&<path data-target d={line(1,-d.target)} className={s.line}
        style={{strokeDasharray:"2 6",stroke:d.match?"var(--copper)":"var(--jade)"}}/>}
      {showT&&showN&&<path data-right-angle d={notch} className={s.axis}/>}
      <circle cx={x} cy={y} r="5" className={s.point}/>
    </g>
  </g>;
}
export default function AmTangentNormalsLab({model,values:v,change}:ActivityProps<AmTangentNormalsModel>){
  const d=contactTrial(model,v);
  return <div className={s.lab}>
    <p><LessonFormula tex={"y="+d.curve.tex}/></p>
    <RailPlot title={d.title} desc={d.title+" · x = "+d.input+" · "+(d.view===2?d.report:d.guide)}
      lo={-d.span} hi={d.span} probe={d.k} move={k=>change(0,k)}
      caption={"P ("+d.input+", "+short(d.b)+") · equal scales"}>
      <ContactPlot d={d}/>
    </RailPlot>
    <p>{d.guide}</p>
    <div>
      <button type="button" onClick={()=>change(v.length-3,(d.line+1)%3)}>
        {["Show both","Normal only","Tangent only"][d.line]}
      </button>
      <button type="button" onClick={()=>change(v.length-2,1-d.zoom)}>{d.zoom?"Zoom out":"Zoom in"}</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next curve</button>
      <button type="button" onClick={()=>change(0,d.k?-d.k:1)}>{d.k?"Opposite input":"One step right"}</button>
    </div>
    <Modes view={d.view} choose={n=>change(v.length-1,n)}/>
    {d.view>0&&<>
      <p><LessonFormula tex={"y'="+d.curve.rule}/></p>
      <p>At <LessonFormula tex="P(a,b)"/> with tangent gradient m</p>
      <p><LessonFormula tex={"y-b=m(x-a)"}/></p>
      <p>Normal <LessonFormula tex={d.n===null?"x=a":"y-b=-\\frac1m(x-a)"}/></p>
    </>}
    {d.view===2&&<p data-contact-check>{d.report}</p>}
    <p>Coordinates use up to two decimal places. Checks use up to eight. Intercepts are on the y-axis.</p>
  </div>;
}
