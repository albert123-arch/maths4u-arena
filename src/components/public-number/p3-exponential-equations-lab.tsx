import type {ActivityProps} from "@/lib/public-activities";
import {exponentialEquationsTrial,p3ExponentialEquationsLabs,type P3ExponentialEquationsModel} from "@/lib/public-p3-exponential-equations-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3ExponentialEquationsLab({model,values,change}:ActivityProps<P3ExponentialEquationsModel>){
  const t=exponentialEquationsTrial(model,values),{probe,k,op,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=p3ExponentialEquationsLabs[model].fields;
  const top=Math.ceil(Math.max(...[lo,hi].flatMap(x=>[Math.abs(t.left(x)),Math.abs(t.right(x))])));
  const X=(x:number)=>222+x*28,Y=(y:number)=>142-88*y/top;
  const mark=X(t.boundary),dir=t.direction,closed=dir%2===0;
  const line=(f:(x:number)=>number)=>"M54 "+Y(f(lo))+"L390 "+Y(f(hi));
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <p><LessonFormula tex={t.formula}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={probe} move={n=>change(0,n)}>
      {[-6,-4,-2,0,2,4,6].map(x=><g key={x}>
        <path className={x?s.grid:s.axis} d={"M"+X(x)+" 54V230"}/>
        <text x={X(x)} y="284">{x}</text>
      </g>)}
      {[-top,0,top].map(y=><g key={y}>
        <path className={y?s.grid:s.axis} d={"M54 "+Y(y)+"H390"}/>
        <text x="42" y={Y(y)+5} textAnchor="end">{y}</text>
      </g>)}
      <text x="409" y="148">x</text><text x="222" y="44">y</text>
      <path className={s.line} d={line(t.left)}/>
      <path className={s.other} d={line(t.right)}/>
      <path className={s.guide} d={"M"+mark+" "+Y(t.left(t.boundary))+"V250"}/>
      <circle className={s.partner} cx={X(probe)} cy={Y(t.left(probe))} r="6"/>
      <circle fill={copper} cx={X(probe)} cy={Y(t.right(probe))} r="4"/>
      <path className={s.axis} d="M54 252H390"/>
      {dir!==0&&<g>
        <path stroke={jade} strokeWidth="6" d={"M"+mark+" 252H"+(dir<=2?54:390)}/>
        <path fill={jade} d={dir<=2?"M40 252l15 -8v16Z":"M404 252l-15 -8v16Z"}/>
      </g>}
      <circle data-closed={closed} cx={mark} cy="252" r="6" fill={closed?jade:paper} stroke={jade} strokeWidth="3"/>
      <text x="222" y="318">Left · {t.leftValue}　Right · {t.rightValue}</text>
    </RailPlot>
    <p>The solid and dashed lines show the rewritten left and right sides. The lower line shows all solutions. A hollow point excludes equality.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>Next example</button>
      <button type="button" onClick={()=>change(2,op===max?min:op+1)}>Change rule</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<><p>{t.hint}</p>
      <p>Coefficient of x after collecting · {t.coefficient}. {op===0?"Divide to solve for x.":t.slope<0?"Division reverses the sign.":"Division keeps the sign."}</p>
    </>}
    {view===2&&<>
      <p data-exponential-report>{t.report}</p>
      {!t.exact&&<p>The displayed boundary is rounded. Use the exact value to decide which integers work.</p>}
    </>}
  </div>;
}
