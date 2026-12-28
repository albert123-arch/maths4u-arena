import type {ActivityProps} from "@/lib/public-activities";
import {locusTrial,p3ArgandLociLabs,type P3ArgandLociModel} from "@/lib/public-p3-argand-loci-tools";
import {LessonFormula} from "../lesson-formula";
import {ArgandPlane} from "./p3-argand-plane";
import {Modes,RailPlot,X,Y,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3ArgandLociLab({model,values,change}:ActivityProps<P3ArgandLociModel>){
  const t=locusTrial(model,values),fields=p3ArgandLociLabs[model].fields;
  const u=X(t.x),v=Y(t.y),cx=X(t.centre[0]),cy=Y(t.centre[1]),r=24*t.radius;
  const dash="7 5",arc="M220 82a96 96 0 0 1 0 192";
  return <div className={s.lab}>
    <p><LessonFormula tex={t.formula}/></p>
    <RailPlot title={t.title} desc={t.report} caption={t.caption} lo={0} hi={fields[0][2]} probe={t.probe}
      move={p=>change(0,p)} formatTick={p=>p-(t.ray?3:4)}>
      <ArgandPlane>
        {(t.circle||t.disc)&&<>
          {t.disc&&<path fill={jade} fillOpacity=".2" fillRule="evenodd"
            d={(t.i?"M100 58h240v240H100Z":"")+"M"+(cx-r)+" "+cy+"a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z"}/>}
          <circle data-circle cx={cx} cy={cy} r={r} fill="none" stroke={jade} strokeWidth="3"
            strokeDasharray={t.disc&&!t.j?dash:undefined}/>
          <path d={"M"+cx+" "+cy+"L"+u+" "+v} className={s.guide}/>
          <circle cx={cx} cy={cy} r="4" fill="currentColor"/>
        </>}
        {t.bisect&&<>
          {!!t.j&&<path d="M100 58H160L280 298H100Z" fill={jade} fillOpacity=".2"/>}
          <path d="M160 58L280 298" stroke={jade} strokeWidth="3" strokeDasharray={t.j?dash:undefined}/>
          <path d={"M172 202L"+u+" "+v+"L268 154"} className={s.guide} fill="none"/>
          <circle cx="172" cy="202" r="5" fill="currentColor"/>
          <circle cx="268" cy="154" r="5" fill="currentColor"/>
        </>}
        {t.ray&&<g transform={"translate(220 154) rotate("+(-45*t.slope)+")"}>
          <path d="M0 0H185" stroke={jade} strokeWidth="3"/>
          <path d="M115 0l-14 -7v14Z" fill={jade}/>
          <circle r="8" fill={paper} stroke={jade} strokeWidth="3"/>
        </g>}
        {t.region&&<>
          <path d={arc+"Z"} fill={jade} fillOpacity=".2"/>
          <path data-arc d={arc} stroke={jade} strokeWidth="3" strokeDasharray={t.i?dash:undefined} fill="none"/>
          <path data-axis d="M220 82V274" stroke={jade} strokeWidth="3" strokeDasharray={t.j?undefined:dash}/>
          {[82,274].map(y=><circle key={y} cx="220" cy={y} r="5" fill={!t.i&&t.j?jade:paper} stroke={jade} strokeWidth="2"/>)}
        </>}
        <g data-member={String(t.inside)} transform={"translate("+u+" "+v+")"}>
          {t.ray&&t.x===0&&t.y===1?<circle r="13" fill="none" stroke={copper} strokeWidth="3"/>:
            <path d="M-6 -6L6 6M-6 6L6 -6" stroke={copper} strokeWidth="4" strokeLinecap="round"/>}
        </g>
      </ArgandPlane>
    </RailPlot>
    <p>Drag to vary the real part of z. {t.ray?"The probe rings the excluded endpoint when they coincide.":
      t.circle?"The cross marks z and the dot marks the centre.":"The cross marks z. A dashed boundary excludes equality."}</p>
    <div>{[1,2].map(n=><button key={n} type="button" aria-pressed={!!values[n]}
      onClick={()=>change(n,1-values[n])}>{fields[n][0]}</button>)}</div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<p>{t.hint}</p>}
    {t.view===2&&<p data-locus-report>{t.report}</p>}
  </div>;
}
