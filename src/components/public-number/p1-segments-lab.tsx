import type {ActivityProps} from "@/lib/public-activities";
import {segmentTrial,p1SegmentsLabs,type P1SegmentsModel} from "@/lib/public-p1-segments-tools";
import {circularArc} from "@/lib/public-p1-sector-area-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof segmentTrial>;
function Triangle({a}:{a:number}){
  const r=87,x=r*Math.cos(a/2),y=r*Math.sin(a/2);
  return <>
    <circle className={s.grid} r={r}/>
    <path d={"M0 0L"+x+" "+y+"V"+(-y)+"Z"} fill={jade} fillOpacity=".18" stroke="currentColor" strokeWidth="2"/>
    <path className={s.line} d={"M0 0H"+x}/>
    <path className={s.span} d={"M"+x+" 0V"+(-y)}/>
  </>;
}
function Plot({d}:{d:Trial}){
  const {minor,angle,step,i,j,test,sweep,layers,split,cut,valid}=d;
  if(sweep&&j)return <>{[minor,Math.PI-minor].map((a,k)=><g data-compare key={k} transform={"translate("+(113+214*k)+" 167)"}>
    <Triangle a={a}/>
    <text y="123">{15*(k?12-step:step)}°</text>
  </g>)}</>;
  if(!valid){
    const r=117*2*i/step;
    return <g transform="translate(220 167)">
      <circle r={r} className={s.axis}/>
      <path className={s.line} d={"M"+(-r)+" 0H"+r}/>
      <path data-too-long d="M-117 0H117M-117 -7V7M117 -7V7" className={s.span} transform="translate(0 136)"/>
      <text y="-9">{2*i} cm</text>
      <text y="160">{step} cm</text>
    </g>;
  }
  const r=117,x=r*Math.cos(angle/2),y=r*Math.sin(angle/2);
  const arc=circularArc(r,-angle/2,angle/2);
  const triangle="M0 0L"+x+" "+y+"V"+(-y)+"Z";
  const bisect=(split&&j===1)||sweep;
  return <g transform="translate(220 175)">
    <circle r={r} className={s.grid}/>
    {layers&&j<2&&<path d={arc+"L0 0Z"} fill={jade} fillOpacity=".22"/>}
    {(cut||test||(layers&&j===2))&&<path data-segment d={arc+"Z"} fill={jade} fillOpacity={cut&&j?".06":".2"}/>}
    {sweep&&<path d={triangle} fill={jade} fillOpacity=".22"/>}
    {layers&&j===1&&<path data-remove d={triangle} fill={copper} fillOpacity=".55"/>}
    {bisect&&<path d={"M0 0H"+x+"m-9 0v-9h9"} className={s.line}/>}
    {!(cut&&j)&&<path className={layers&&j===2?s.guide:s.axis} d={"M"+x+" "+y+"L0 0L"+x+" "+(-y)}/>}
    {(layers||cut||test)&&<path d={arc} fill="none" stroke={jade} strokeWidth={cut&&j?6:3}/>}
    <path d={"M"+x+" "+(-y)+"V"+y} fill="none" stroke={copper} strokeWidth={cut&&j?6:3}/>
    {!cut&&<path d={circularArc(30,-angle/2,angle/2)} className={s.span}/>}
    <circle className={s.dot} r="4"/>
    <text x={x<0?17:-17} y="6">O</text>
    {bisect&&<><circle cx={x} className={s.partner} r="4"/><text x={x+17} y="6">M</text></>}
    {[-1,1].map(sign=><g key={sign}>
      <circle className={s.point} cx={x} cy={sign*y} r="4.5"/>
      <text x={x+(x<0?-11:11)} y={sign*(y+15)+6}>{sign<0?"A":"B"}</text>
    </g>)}
  </g>;
}
export default function P1SegmentsLab({model,values,change}:ActivityProps<P1SegmentsModel>){
  const d=segmentTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1SegmentsLabs[model].fields;
  const action=d.split?j?"Hide midpoint":"Show midpoint":d.test?j?"Short arc":"Long arc":
    d.sweep?j?"One triangle":"Compare angles":d.layers?["Lift triangle","Keep segment","Show sector"][j]:j?"Shade area":"Trace boundary";
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <Plot d={d}/>
    </RailPlot>
    <p>{d.cut?"Keep the piece to the right.":d.test?"Slide to change the chord.":d.sweep&&j?"Compare height and half base.":"Each step adds 15°."}</p>
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>Change radius</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={d.tex}/></p>
      <p data-segments-report>{d.report}</p>
    </>}
  </div>;
}
