import type {ActivityProps} from "@/lib/public-activities";
import {p3ParametricLabs,parametricTrial,type P3ParametricModel} from "@/lib/public-p3-parametric-tools";
import {slopeRead as read} from "@/lib/public-p3-elementary-derivatives-tools";
import {LessonFormula} from "../lesson-formula";
import {ContactPlot} from "./p3-implicit-lab";
import {Modes,RailPlot,paper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

function Paths({t}:{t:ReturnType<typeof parametricTrial>}){
  const X=(x:number)=>220+x*57,Y=(y:number)=>166-y*19;
  return <g>
    <path d="M65 166H375" className={s.line}/>
    <path d="M220 43V289" className={s.other}/>
    {[-2,-1,1,2].map(x=><g key={x}>
      <text x={X(x)} y="194">{x}</text>
      <text x="250" y={Y(3*x)+5}>{3*x}</text>
    </g>)}
    <text x="395" y="172">P</text><text x="196" y="50">Q</text>
    <circle cx={X(t.x)} cy="166" r="10" stroke={jade} strokeWidth="4" fill={paper}/>
    <rect x="214" y={Y(t.other[1])-6} width="12" height="12" className={s.point}/>
    <text x="220" y="307">Time advances along both paths</text>
  </g>;
}
export default function P3ParametricLab({model,values,change}:ActivityProps<P3ParametricModel>){
  const t=parametricTrial(model,values),[[,lo,hi]]=p3ParametricLabs[model].fields;
  const end=t.ellipse?2*Math.PI:t.exp?1:t.ratio?2:1.6;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={t.probe} move={v=>change(0,v)}>
      {t.time?<Paths t={t}/>:<ContactPlot param={t.param} ranges={[[t.ellipse?0:-end,end]]} extent={t.exp||t.ratio?5:4}
        point={[t.x,t.y]} tangent={[t.dx,t.dy]} normal={!!t.j} arrow/>}
      <text x="220" y="328">{t.label}</text>
    </RailPlot>
    <p>{t.time?"The ring travels horizontally and the square vertically. Each axis has its own scale.":
      "The arrow shows direction. Rates ("+read(t.dx)+", "+read(t.dy)+"). The coloured dashed line is the tangent."}</p>
    <div>
      <button type="button" onClick={()=>change(1,1-t.i)}>{t.time?"Change arrival":t.ellipse||t.repeat?"Change height":"Reverse sign"}</button>
      <button type="button" onClick={()=>change(2,1-t.j)}>{t.time?"Change speed":"Toggle normal"}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {t.view===2&&<p data-param-report>{t.report} Readings use up to four decimal places.</p>}
  </div>;
}
