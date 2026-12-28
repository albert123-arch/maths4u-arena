import type {ActivityProps} from "@/lib/public-activities";
import {stemReading,s1StemReadingLabs,type S1StemReadingModel} from "@/lib/public-s1-stem-reading-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof stemReading>;
function Locker({t}:{t:Trial}){
  const [l,r]=t.window,X=(u:number)=>100+240*(u-l)/(r-l);
  return <>
    <text x="220" y="62">Display · {t.recorded}</text>
    {t.k===3?<>
      <text x="220" y="119">True time · {t.measured.toFixed(2)} s</text>
      <path className={s.grid} d="M46 170H394"/>
      <path className={s.line} d="M100 170H340"/>
      {[l,r].map((v,i)=><g key={i}>
        <circle cx={X(v)} cy="170" r="7" stroke={jade} fill={i?paper:jade} strokeWidth="3"/>
        <text x={X(v)} y="207">{v}</text>
      </g>)}
      <path className={s.span} d={"M"+X(t.measured)+" 136v23l-6 -7m6 7l6 -7"}/>
      <text x="220" y="261">Possible times in seconds</text>
      <text x="220" y="293">Round halfway values up</text>
    </>:<>
      <rect x="112" y="89" width="216" height="177" rx="6" fill="none" stroke={jade} strokeWidth="3"/>
      <path d="M181 103h78M181 114h78M181 125h78" className={s.axis}/>
      {t.k===1?<text x="220" y="204" style={{fontSize:42}}>{t.recorded}</text>:
        Array.from({length:t.step},(_,i)=><circle key={i} data-object cx={148+36*(i%5)} cy={175+50*Math.floor(i/5)} r="12" fill={copper}/>)}
      <text x="220" y="304">{t.k===1?"Which locker?":"How many objects?"}</text>
    </>}
  </>;
}
function Leaves({t}:{t:Trial}){
  const pos=t.reading?t.step-1:t.data.lastIndexOf(t.selected);
  const gap=t.split?26:45,y=t.split?94:116;
  return <>
    <text x="220" y="55">{t.build?"Just inserted · "+t.selected+" s":t.scale}</text>
    <path className={s.axis} d="M104 71V291"/>
    {t.rows.map(({label,leaves,offset},i)=><g key={label} transform={"translate(0 "+(y+i*gap)+")"}>
      <text x="65">{label}</text>
      {leaves.map((v,j)=><g key={j} transform={"translate("+(133+j*36)+" 0)"}>
        {pos===j+offset&&<rect data-selected x="-12" y="-19" width="24" height="24" fill="none" stroke={copper} strokeWidth="2.5" rx="5"/>}
        <text data-leaf>{v}</text>
      </g>)}
    </g>)}
    <text x="220" y="318">{t.build? t.scale:"Selected value · "+t.selected/t.unit+" s"}</text>
  </>;
}
function Ranks({t}:{t:Trial}){
  const X=(i:number)=>220+(i-(t.n-1)/2)*39;
  const scale=(v:number)=>45+7*(v-5);
  return <>
    <text x="220" y="63">{t.tail?"Replace "+t.raw[t.n-1]+" with "+t.step:t.rankText+" · "+t.name}</text>
    {t.data.map((v,i)=><g key={i}>
      <text x={X(i)} y="104">{i+1}</text>
      <text x={X(i)} y="148">{v}</text>
      {i>=t.focus.i&&i<=t.focus.j&&<rect data-rank x={X(i)-16} y="121" width="32" height="38" rx="5" stroke={copper} strokeWidth="2.5" fill="none"/>}
    </g>)}
    {[0,t.n-t.h].map(i=><path key={i} className={s.line} d={"M"+(X(i)-15)+" 168v9H"+(X(i+t.h-1)+15)+"v-9"}/>)}
    <text x="220" y="212">{t.tail?"Range "+t.range+" · IQR "+t.iqr:"Each half has "+t.h+" values"}</text>
    <path className={s.axis} d={"M"+scale(t.data[0])+" 258H"+scale(t.data[t.n-1])}/>
    <path d={"M"+scale(t.low.value)+" 258H"+scale(t.high.value)} stroke={jade} strokeWidth="13"/>
    {t.data.map((v,i)=><circle key={i} className={s.dot} r="4.5" cx={scale(v)} cy={258-11*(i-t.data.indexOf(v))}/>)}
    <path className={s.span} d={"M"+scale(t.centre.value)+" 269v13"}/>
    <text x="220" y="312">Q₁ {t.low.value} · median {t.centre.value} · Q₃ {t.high.value}</text>
  </>;
}
export default function S1StemReadingLab({model,values,change}:ActivityProps<S1StemReadingModel>){
  const t=stemReading(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1StemReadingLabs[model].fields;
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.type?<Locker t={t}/>:t.reading||t.build?<Leaves t={t}/>:<Ranks t={t}/>}
    </RailPlot>
    <p>{t.type?"Compare identifiers, object counts and elapsed times. The decimal setting applies only to the clock.":
      t.build?"Readings in seconds · "+t.raw.join(", ")+". Low rows take 0–4 and high rows take 5–9.":
      t.reading?"The outline follows each leaf in order, even when two values are equal.":
      "Positions appear above the data. Brackets show the halves. The thick segment joins the quartiles and the short tick marks the median."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>{t.type?"Next variable":"Next sample"}</button>
      {(!t.type||k===3)&&<button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.type?"Change precision":t.reading?"Switch key":t.build?c?"Merge rows":"Split rows":"Change size"}</button>}
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-stem-report>{t.report}</p>
    </>}
  </div>;
}
