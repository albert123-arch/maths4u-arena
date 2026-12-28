import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {modulusEquationsTrial,p3ModulusEquationsLabs,type P3ModulusEquationsModel} from "@/lib/public-p3-modulus-equations-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3ModulusEquationsLab({model,values,change}:ActivityProps<P3ModulusEquationsModel>){
  const id=useId(),t=modulusEquationsTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=p3ModulusEquationsLabs[model].fields;
  const limit=t.level?8:6,top=t.signed&&Math.abs(t.m)===3?16:10;
  const X=(x:number)=>226+168*x/limit,Y=(y:number)=>168-110*y/top;
  const pt=(x:number,y:number)=>X(x)+" "+Y(y);
  const line=(f:(x:number)=>number,h:number)=>"M"+pt(-limit,f(-limit))+"L"+pt(h,f(h))+"L"+pt(limit,f(limit));
  const note=t.signed?"The solid graph shows the modulus and the dashed line shows the signed target. Crosses mark rejected candidates on the line.":
    t.compare?"The solid graph is the first modulus. The dashed graph is the second. Count a shared corner just once.":
    t.parallel?"A thick segment marks a shared ray continuing beyond the window. A single dot can also be an isolated crossing.":
    "The dashed line is the target. Each dot gives an input where the solid graph reaches this height.";
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <defs><clipPath id={id}><rect x="51" y="50" width="350" height="236"/></clipPath></defs>
      {Array.from({length:limit+1},(_,i)=>2*i-limit).map(x=><g key={x}>
        <path className={x?s.grid:s.axis} d={"M"+X(x)+" 58V278"}/>
        <text x={X(x)} y="310">{x}</text>
      </g>)}
      {[-top,-top/2,0,top/2,top].map(y=><g key={y}>
        <path className={y?s.grid:s.axis} d={"M58 "+Y(y)+"H394"}/>
        <text x="44" textAnchor="end" y={Y(y)+6}>{y}</text>
      </g>)}
      <text x="419" y="174">x</text><text x="226" y="44">y</text>
      <g clipPath={"url(#"+id+")"}>
        <path className={s.line} d={line(t.left,t.h)}/>
        <path className={s.other} d={line(t.right,t.compare?-t.l:0)}/>
        {t.ray&&<path data-shared-ray={t.m} stroke={copper} strokeWidth="9" opacity=".65"
          d={"M"+pt(t.h,0)+"L"+pt(t.m*limit,t.right(t.m*limit))}/>}
        {t.points.map(({candidate:x,label})=><circle data-solution={label} key={label} className={s.point} cx={X(x)} cy={Y(t.right(x))} r="6"/>)}
        {t.signed&&t.rejected.map(({candidate:x,label})=><path data-rejected={label} key={label} d="M-6 -6L6 6M6 -6L-6 6"
          transform={"translate("+pt(x,t.right(x))+")"} stroke="currentColor" strokeWidth="3"/>)}
      </g>
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.level?"Next gradient":t.isolate?"Next multiplier":t.parallel?"Next centre":"Next constant"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.level?"Next constant":t.isolate?"Next shift":"Next slope"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {view===2&&<>
      <table>
        <caption>Check both sign choices</caption>
        <thead><tr><th scope="col">Sign</th><th scope="col">Candidate</th><th scope="col">Check</th></tr></thead>
        <tbody>{t.cases.map(row=><tr key={row.sign}>
          <th scope="row">{row.sign>0?"+":"−"}</th><td>{row.label}</td>
          <td>{row.identity?"Check domain":!row.d?"Parallel":row.valid?"Fits":"Reject"}</td>
        </tr>)}</tbody>
      </table>
      <p data-equation-report>{t.report}</p>
    </>}
  </div>;
}
