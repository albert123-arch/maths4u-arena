import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {factorRemainderTrial,p3FactorRemainderLabs,type P3FactorRemainderModel} from "@/lib/public-p3-factor-remainder-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3FactorRemainderLab({model,values,change}:ActivityProps<P3FactorRemainderModel>){
  const id=useId(),t=factorRemainderTrial(model,values),{probe,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=p3FactorRemainderLabs[model].fields;
  const limit=t.roots?3:4,top=Math.max(10,Math.ceil(Math.abs(t.point(t.x))/5)*5);
  const X=(r:number)=>230+r*166/limit,Y=(y:number)=>167-111*y/top;
  const graph=Array.from({length:321},(_,i)=>{
    const r=limit*(i-160)/160;
    return (i?"L":"M")+X(r)+" "+Y(t.point(r));
  }).join("");
  const maxError=Math.max(5,...t.lines.map(l=>Math.abs(l.error)));
  return <div className={s.lab}>
    <p><LessonFormula tex={"P(x)="+t.tex}/></p>
    {t.match?<p><LessonFormula tex={t.lines.map(l=>"P("+l.r+")="+l.target).join(",\\quad ")}/></p>:
      <p><LessonFormula tex={"D(x)="+t.d+",\\quad r="+t.label}/></p>}
    <RailPlot title={t.title} desc={[t.title,t.tex,t.caption,t.match?t.exact+" matches":t.remainder].join(". ")}
      caption={t.caption} lo={lo} hi={hi} probe={probe} move={n=>change(0,n)}
      formatTick={t.roots?n=>n/2:undefined}>
      {t.match?<g>
        <text x="220" y="54">Error = actual − required</text>
        {t.lines.map(({r,target,actual,error},i)=><g key={r} transform={"translate(220 "+(130+136*i)+")"}>
          <text y="-33">P({r}) = {actual} · target {target}</text>
          <path className={s.axis} d="M-178 0H178M0 -17V17"/>
          <path strokeWidth="10" stroke={copper} d={"M0 0H"+160*error/maxError}/>
          <circle data-error={error} cx={160*error/maxError} r="7" fill={error?copper:jade}/>
          <text y="39">{error?"Error "+error:"Condition met"}</text>
        </g>)}
      </g>:t.value||t.nonmonic?<g>
        {["Power","Coeff.","× r","New total"].map((word,i)=><text key={i} x={[47,137,235,360][i]} y="62">{word}</text>)}
        <path className={s.axis} d="M12 76H428"/>
        {t.rows.map(({b,product,total},i)=><g key={i} transform={"translate(0 "+(105+43*i)+")"}>
          {i===t.rows.length-1&&<rect x="294" y="-25" width="132" height="35" fill={jade} opacity=".18" rx="6"/>}
          <text x="47">{t.rows.length-i-1}</text>
          <text x="137">{b}</text>
          <text x="235">{i?product:"–"}</text>
          <text x="360" data-running={total}>{total}</text>
        </g>)}
        <text x="220" y="317">Multiply, then add the coefficient</text>
      </g>:<g>
        <defs><clipPath id={id}><rect x="63" y="49" width="334" height="236"/></clipPath></defs>
        {Array.from({length:2*limit+1},(_,j)=>j-limit).map(x=><g key={x}>
          <path className={x?s.grid:s.axis} d={"M"+X(x)+" 56V278"}/><text x={X(x)} y="309">{x}</text>
        </g>)}
        {[-top,0,top].map(y=><g key={y}>
          <path className={y?s.grid:s.axis} d={"M64 "+Y(y)+"H396"}/><text x="55" y={Y(y)+5} textAnchor="end">{y}</text>
        </g>)}
        <text x="415" y="173">x</text><text x="230" y="44">y</text>
        <path className={s.line} d={graph} clipPath={"url(#"+id+")"}/>
        <path className={s.guide} d={"M"+X(t.x)+" 167V"+Y(t.point(t.x))}/>
        <circle className={s.point} data-zero={t.remainder==="0"} cx={X(t.x)} cy={Y(t.point(t.x))} r="6"/>
        {t.roots&&view===2&&t.distinct.map(r=><circle key={r} data-root={r} cx={X(r)} cy="167" stroke={copper} strokeWidth="2" fill="none" r="9"/>)}
      </g>}
    </RailPlot>
    <p>{t.match?"A multiplies x and B is the constant. Left means below the target, right means above it.":
      t.value||t.nonmonic?"Set D(r) = 0. Each new total is the preceding total times r plus the next coefficient.":
      "The dot gives the remainder at the divisor zero. Check the vertical scale as the probe moves."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>Next example</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.match?"Change B":t.nonmonic?"Change a":t.roots?"Scale curve":"Shift curve"}</button>
    </div>
    <Modes view={view} choose={n=>change(3,n)}/>
    {view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {view===2&&<p data-factor-report>{t.report}</p>}
  </div>;
}
