import type {ActivityProps} from "@/lib/public-activities";
import {trigEquationsTrial,p3TrigEquationsLabs,type P3TrigEquationsModel} from "@/lib/public-p3-trig-equations-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof trigEquationsTrial>;
function Graph({t}:{t:Trial}){
  const {reciprocal:q,proof,domain,interval,squared}=t;
  const lo=q?-3:0,hi=q?3:t.endpoint,min=q?-2:proof?0:-1,max=q?7:proof?2:1;
  const X=(v:number)=>60+320*(v-lo)/(hi-lo),Y=(h:number)=>266-210*(h-min)/(max-min);
  const value=(a:number,other=false)=>{
    const y=q?t.poly(a):other?t.right(a):domain||proof?t.reduced(a):t.left(a)!;
    return squared?y*y:y;
  };
  const curve=(other=false)=>{
    let d="",pen=false;
    for(let n=0;n<=360;n++){
      const x=lo+n*(hi-lo)/360,v=value(x,other);
      if(v>max||v<min){pen=false;continue;}
      d+=(pen?"L":"M")+X(x)+" "+Y(v);pen=true;
    }
    return d;
  };
  const probe=q?t.t:t.x,h=value(probe);
  return <g>
    {(q?[-3,-2,-1,0,1,2,3]:[0,hi/4,hi/2,hi*.75,hi]).map(x=><g key={x}>
      <path className={x?s.grid:s.axis} d={"M"+X(x)+" 56V266"}/>
      <text x={X(x)} y="292">{x}{q?"":"°"}</text>
    </g>)}
    {(q?[-2,0,2,4,6]:proof?[0,1,2]:[-1,0,1]).map(y=><g key={y}>
      <path className={y?s.grid:s.axis} d={"M60 "+Y(y)+"H380"}/>
      <text x="35" y={Y(y)+6}>{y}</text>
    </g>)}
    <path className={s.line} d={curve()}/>
    {!q&&<path className={s.other} d={curve(true)}/>}
    {(q?t.roots:t.hits).map(x=><circle key={x} cx={X(x)} cy={Y(q?0:value(x))} r="7" className={s.point} data-kept/>)}
    {(proof||domain?t.missing:interval?[hi]:squared?t.candidates.filter(x=>!t.valid(x)):[]).map(x=>
      <circle key={x} cx={X(x)} cy={Y(value(x))} r="7" fill={paper} stroke={copper} strokeWidth="3" data-rejected/>)}
    <path d={"M"+X(probe)+" 56V266"} stroke={jade} strokeWidth="2" opacity=".55"/>
    {h<=max&&h>=min&&(q||t.lhs!==null&&(!interval||probe<hi))&&
      <circle cx={X(probe)} cy={Y(h)} r="4" className={s.partner}/>}
    <text x="220" y="323">{t.label}</text>
  </g>;
}
export default function P3TrigEquationsLab({model,values,change}:ActivityProps<P3TrigEquationsModel>){
  const t=trigEquationsTrial(model,values),fields=p3TrigEquationsLabs[model].fields,[[,lo,hi]]=fields;
  const next=(i:number)=>change(i,values[i]===fields[i][2]?fields[i][1]:values[i]+1);
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={t.probe} move={v=>change(0,v)}>
      <Graph t={t}/>
    </RailPlot>
    <p>{t.reciprocal?"Graph the quadratic against t. Read each root as a tangent value and convert it to angles.":
      t.proof?"The dashed simplification continues through a hole in the solid original.":
      t.interval?"Use 0° ≤ x < 180°. The ring at the right endpoint is excluded.":
      t.domain?"Use 0° ≤ x < 360°. The open circles mark missing inputs.":
      t.squared?"Squared curves. Hollow crossings fail the original sign test. Read L and R before squaring.":
      "Original curves on 0° ≤ x < 360°. Compare the signs before squaring."}</p>
    <div>
      <button type="button" onClick={()=>next(1)}>{t.proof||t.domain?"Swap ratio":t.interval?"Next multiplier":"Next right side"}</button>
      {fields.length===4&&<button type="button" onClick={()=>next(2)}>{t.square?"Toggle squares":t.domain?"Next target":"Next shift"}</button>}
    </div>
    <Modes view={t.view} choose={v=>change(fields.length-1,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {t.view===2&&<p data-trig-report>{t.report} Numerical readings use up to four decimal places.</p>}
  </div>;
}
