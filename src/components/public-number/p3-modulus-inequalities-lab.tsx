import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {modulusInequalitiesTrial,p3ModulusInequalitiesLabs,type P3ModulusInequalitiesModel} from "@/lib/public-p3-modulus-inequalities-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3ModulusInequalitiesLab({model,values,change}:ActivityProps<P3ModulusInequalitiesModel>){
  const id=useId(),t=modulusInequalitiesTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=p3ModulusInequalitiesLabs[model].fields;
  const distance=t.inside||t.outer;
  const top=t.signed?20:t.scale||Math.abs(t.a)>2?20:14,low=t.signed?-22:0;
  const X=(x:number)=>220+30*x,Y=(y:number)=>214-158*(y-low)/(top-low);
  const pt=(x:number,y:number)=>X(x)+" "+Y(y);
  const line=(f:(x:number)=>number,h:number)=>"M"+pt(-6,f(-6))+"L"+pt(h,f(h))+"L"+pt(6,f(6));
  const ticks=[-6,-4,-2,0,2,4,6];
  const note=distance?"Compare the distance along the top line with the given bound.":
    "Compare the solid graph with the dashed target at the same input.";
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={(view===2?[t.expression,t.caption,t.report]:[t.expression,t.caption]).join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {distance?<g>
        <text x="220" y="62">Distance from {t.b?-t.b:0}</text>
        <path className={s.axis} d="M40 115H400"/>
        {ticks.map(x=><path key={x} className={s.axis} d={"M"+X(x)+" 109v12"}/>)}
        <path className={s.span} d={"M"+X(-t.b)+" 115H"+X(step)}/>
        <circle className={s.dot} cx={X(-t.b)} cy="115" r="7"/>
        <text x={X(-t.b)} y="98">{-t.b}</text>
        <circle className={s.point} cx={X(step)} cy="115" r="5"/>
        <text x={X(step)} y="149">{step}</text>
        <text x="220" y="199">{t.left(step)} {t.symbol} {t.d} · {t.passes(step)?"true":"false"}</text>
      </g>:<g>
        <defs><clipPath id={id}><rect x="35" y="50" width="370" height="171"/></clipPath></defs>
        {ticks.map(x=><path key={x} className={x?s.grid:s.axis} d={"M"+X(x)+" 56V214"}/>)}
        {(t.signed?[low,0,top]:[0,top/2,top]).map(y=><g key={y}>
          <path className={y?s.grid:s.axis} d={"M40 "+Y(y)+"H400"}/>
          <text x="36" textAnchor="end" y={Y(y)+5}>{y}</text>
        </g>)}
        <text x="418" y={Y(0)+6}>x</text><text x="220" y="47">y</text>
        <g clipPath={"url(#"+id+")"}>
          <path className={s.line} d={line(t.left,-t.b/t.a)}/>
          <path className={s.other} d={line(t.right,t.compare?-t.d/t.m:0)}/>
          <path className={s.guide} d={"M"+X(step)+" 56V214"}/>
          <circle className={s.partner} cx={X(step)} cy={Y(t.left(step))} r="6"/>
          <circle cx={X(step)} cy={Y(t.right(step))} fill={copper} r="4"/>
        </g>
        {t.boundaries.map(({x,label})=><path key={label} className={s.guide} d={"M"+pt(x,t.left(x))+"V252"} opacity=".65"/>)}
      </g>}
      <path className={s.axis} d="M40 259H400"/>
      {ticks.map(x=><g key={x}>
        <path className={s.axis} d={"M"+X(x)+" 253v12"}/><text x={X(x)} y="286">{x}</text>
      </g>)}
      {t.intervals.map(({start,end,accept})=>accept&&<g key={start} data-region="">
        <path stroke={jade} strokeWidth="7" d={"M"+X(start)+" 259H"+X(end)}/>
        {start===-6&&<path fill={jade} d="M25 259l16 -8v16Z"/>}
        {end===6&&<path fill={jade} d="M415 259l-16 -8v16Z"/>}
      </g>)}
      {t.boundaries.map(({x,label})=><circle key={label} data-endpoint={label} data-included={!t.strict}
        cx={X(x)} cy="259" r="6" stroke={jade} strokeWidth="3" fill={t.strict?paper:jade}/>)}
      <path fill={copper} d={"M"+X(step)+" 248l-6 -12h12Z"}/>
      <text x="220" y="318">{view===2?t.answer:t.strict?"Equality is excluded":"Equality is included"}</text>
    </RailPlot>
    <p>{note} The thick parts of the lower line satisfy the rule. Open circles exclude an endpoint and filled circles include it.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>Next example</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>Change rule</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {view===2&&<>
      <table>
        <caption>One test inside each region</caption>
        <thead><tr><th scope="col">Sample x</th><th scope="col">Left</th><th scope="col">Right</th><th scope="col">Keep?</th></tr></thead>
        <tbody>{t.intervals.map(({test,accept})=><tr key={test}>
          <th scope="row">{Number(test.toFixed(3))}</th><td>{Number(t.left(test).toFixed(3))}</td>
          <td>{Number(t.right(test).toFixed(3))}</td><td>{accept?"Yes":"No"}</td>
        </tr>)}</tbody>
      </table>
      <p>Samples are shown to at most three decimal places. Endpoint labels in the solution are exact.</p>
      <p data-inequality-report>{t.report}</p>
    </>}
  </div>;
}
