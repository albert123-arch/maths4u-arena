import type {ActivityProps} from "@/lib/public-activities";
import {partialFractionsTrial,type P3PartialFractionsModel} from "@/lib/public-p3-partial-fractions-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3PartialFractionsLab({model,values,change}:ActivityProps<P3PartialFractionsModel>){
  const t=partialFractionsTrial(model,values),{n,trial,k,view}=t;
  const X=(j:number)=>163+102*j;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <p><LessonFormula tex={t.form}/></p>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={-2} hi={2} probe={trial[0]} move={v=>change(0,v)}>
      <text x="220" y="51">After clearing the denominator</text>
      {["x²","x","1"].map((word,j)=><g key={j}>
        <path className={s.grid} d={"M"+(X(j)-51)+" 65V293"}/>
        <text x={X(j)} y="81">{word}</text>
        <rect x={X(j)-40} y="219" width="80" height="75" fill={t.correct[j]?jade:copper} opacity=".14" rx="6"/>
        <text x={X(j)} y="245">{t.sum[j]}</text>
        <text x={X(j)} y="284">{t.target[j]}</text>
        <text data-match={t.correct[j]} x={X(j)} y="319">{t.correct[j]?"Match":"Retry"}</text>
      </g>)}
      <path className={s.axis} d="M18 93H416M18 211H416"/>
      {t.rows.map((row,i)=><g key={i} transform={"translate(0 "+(119+35*i+(3-n)*18)+")"}>
        <text x="62">{t.labels[i]} = {trial[i]}</text>
        {row.map((v,j)=><text key={j} x={X(j)}>{v}</text>)}
      </g>)}
      <text x="62" y="245">Sum</text><text x="62" y="284">Target</text>
    </RailPlot>
    <p>Change {t.labels[0]} on the rail. Each row shows its contribution to the numerator. Keep the original denominator restrictions.</p>
    <div>
      {t.labels.slice(1).map((label,i)=><button key={label} type="button"
        onClick={()=>change(i+1,trial[i+1]===2?-2:trial[i+1]+1)}>Change {label}</button>)}
      <button type="button" onClick={()=>change(n,(k+1)%3)}>Next example</button>
    </div>
    <Modes view={view} choose={v=>change(n+1,v)}/>
    {view>0&&<><p>{t.hint}</p>
      <table>
        <caption>Terms in the cleared identity</caption>
        <thead><tr><th scope="col">Row</th><th scope="col">Contribution</th></tr></thead>
        <tbody>{t.labels.map((label,i)=><tr key={label}><th scope="row">{label}</th>
          <td><LessonFormula tex={t.cleared[i]}/></td></tr>)}</tbody>
      </table>
    </>}
    {view===2&&<p data-fractions-report>{t.report}</p>}
  </div>;
}
