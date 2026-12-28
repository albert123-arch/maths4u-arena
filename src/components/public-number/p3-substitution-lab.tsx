import type {ActivityProps} from "@/lib/public-activities";
import {substitutionTrial,type P3SubstitutionModel} from "@/lib/public-p3-substitution-tools";
import {slopeRead as read} from "@/lib/public-p3-elementary-derivatives-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3SubstitutionLab({model,values,change}:ActivityProps<P3SubstitutionModel>){
  const t=substitutionTrial(model,values),negative=t.swapped&&t.decreasing;
  const X=(v:number)=>80+280*(v-t.lo)/(t.hi-t.lo),zero=negative?64:242,Y=(y:number)=>zero-166*y/t.height;
  const path=(a:number,b:number)=>Array.from({length:101},(_,n)=>{
    const z=a+(b-a)*n/100;
    return (n?"L":"M")+X(z)+" "+Y(t.curve(z));
  }).join("");
  const end=X(t.b),dir=t.b<t.a?-1:1;
  return <div className={s.lab}>
    <p><LessonFormula tex={"f(x)="+t.original+",\\quad u="+t.substitution}/></p>
    <RailPlot title={t.title} desc={[t.original,t.substitution,t.report].join(". ")} caption={t.caption}
      lo={0} hi={8} probe={t.probe} move={v=>change(0,v)} formatTick={n=>n/8}>
      <text x="220" y="48">{t.swapped?"g(u)":"f(x)"}</text>
      <path className={s.axis} d={"M80 63V243M80 "+zero+"H360"}/>
      <text x="65" textAnchor="end" y={zero+5}>0</text>
      <text x="65" textAnchor="end" y={negative?235:81}>{read((negative?-1:1)*t.height)}</text>
      <path d={path(t.a,t.b)+"L"+end+" "+zero+"L"+X(t.a)+" "+zero+"Z"} fill={negative?copper:jade} opacity=".25"/>
      <path className={s.line} d={path(t.lo,t.hi)}/>
      <path className={s.guide} d={"M"+end+" "+zero+"V"+Y(t.curve(t.b))}/>
      <circle className={s.point} r="6" cx={end} cy={Y(t.curve(t.b))}/>
      <text x="80" y="266">{read(t.lo)}</text><text x="360" y="266">{read(t.hi)}</text>
      <text x="390" y={zero+4}>{t.axis}</text>
      <circle className={s.dot} cx={X(t.a)} cy="285" r="5"/>
      {t.a!==t.b&&<path data-direction={dir} stroke={copper} fill="none" strokeWidth="3"
        d={"M"+X(t.a)+" 285H"+end+"m"+(-dir*9)+" -6l"+(dir*9)+" 6l"+(-dir*9)+" 6"}/>}
      <text x="220" y="322">{t.label}</text>
    </RailPlot>
    <p>Move the upper x bound. The arrow runs from the first limit to the second. Each graph uses its own scale.</p>
    <div>
      <button type="button" onClick={()=>change(1,1-t.i)}>Change substitution</button>
      <button type="button" onClick={()=>change(2,1-t.j)}>{t.swapped?"Show x":"Show u"}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={"\\frac{du}{dx}="+t.rate+",\\quad g(u)="+t.transformed}/></p></>}
    {t.view===2&&<p data-sub-report>{t.report} Values are rounded to at most four decimal places.</p>}
  </div>;
}
