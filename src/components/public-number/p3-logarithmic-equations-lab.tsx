import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {logarithmicEquationsTrial,p3LogarithmicEquationsLabs,type P3LogarithmicEquationsModel} from "@/lib/public-p3-logarithmic-equations-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3LogarithmicEquationsLab({model,values,change}:ActivityProps<P3LogarithmicEquationsModel>){
  const id=useId(),t=logarithmicEquationsTrial(model,values),{probe,k,c,view,sample}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=p3LogarithmicEquationsLabs[model].fields;
  const top=Math.max(6,Math.ceil(Math.abs(sample.y)/2)*2);
  const X=(x:number)=>222+169*x/hi,Y=(y:number)=>148-92*y/top;
  const graph=Array.from({length:241},(_,i)=>{
    const x=hi*(i-120)/120;
    return (i?"L":"M")+X(x)+" "+Y(t.point(x).y);
  }).join("");
  const args=t.single?"Argument = "+sample.first:"Arguments · "+sample.first+" and "+sample.second;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <p><LessonFormula tex={"y="+t.poly}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.status].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={probe} move={n=>change(0,n)}>
      <defs><clipPath id={id}><rect x="47" y="49" width="350" height="198"/></clipPath></defs>
      {Array.from({length:7},(_,i)=>(i-3)*hi/3).map(x=><g key={x}>
        <path className={x?s.grid:s.axis} d={"M"+X(x)+" 56V240"}/>
        <text x={X(x)} y="264">{x}</text>
      </g>)}
      {[-top,0,top].map(y=><g key={y}>
        <path className={y?s.grid:s.axis} d={"M53 "+Y(y)+"H391"}/>
        <text x="44" y={Y(y)+5} textAnchor="end">{y}</text>
      </g>)}
      <text x="412" y="154">{t.sub?"t":"x"}</text><text x="222" y="44">y</text>
      <path className={s.line} clipPath={"url(#"+id+")"} d={graph}/>
      <path className={s.guide} d={"M"+X(probe)+" 56V240"}/>
      <circle className={s.point} cx={X(probe)} cy={Y(sample.y)} r="6"/>
      {view===2&&t.potential.map(({x,valid})=>valid?
        <circle data-accepted={x} key={x} cx={X(x)} cy="148" r="10" stroke={jade} strokeWidth="3" fill="none"/>:
        <path data-rejected={x} key={x} transform={"translate("+X(x)+" 148)"} d="M-8 -8L8 8M8 -8L-8 8" stroke={copper} strokeWidth="3"/>)}
      <text x="220" y="294">{t.sub?"Polynomial value = "+sample.y:args}</text>
      <text x="220" y="321">{t.status}</text>
    </RailPlot>
    <p>This graph shows the polynomial after rewriting the equation. Test its zeros in the original equation. The vertical scale follows the probe.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>Next example</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.sub?"Next base":"Shift arguments"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {view===2&&<>
      {t.identity?<p>The polynomial vanishes everywhere. Keep exactly the inputs allowed by both logarithms.</p>:
        <p>Rings mark accepted zeros. Crosses mark zeros outside the original domain.</p>}
      <p data-log-eq-report>{t.report}</p>
    </>}
  </div>;
}
