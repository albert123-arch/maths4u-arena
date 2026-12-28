import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {exactTerm,fractionalBinomialTrial,p3FractionalBinomialLabs,type P3FractionalBinomialModel} from "@/lib/public-p3-fractional-binomial-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,paper,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3FractionalBinomialLab({model,values,change}:ActivityProps<P3FractionalBinomialModel>){
  const id=useId(),t=fractionalBinomialTrial(model,values),{probe,view}=t;
  const fields=p3FractionalBinomialLabs[model].fields,[[,lo,hi]]=fields;
  function cycle(i:number){
    const [,min,max]=fields[i];
    change(i,values[i]===max?min:values[i]+1);
  }
  const top=t.accuracy?Math.max(4,Math.ceil(t.actual(t.x)),Math.ceil(t.series(t.x))):4;
  const X=(u:number)=>225+180*u,Y=(y:number)=>275-214*(y+2)/(top+2);
  const path=(f:(x:number)=>number)=>Array.from({length:181},(_,i)=>{
    const x=(i-90)/100;
    return (i?"L":"M")+X(x)+" "+Y(f(x));
  }).join("");
  const bandX=(n:number)=>220+n*28;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={probe} move={n=>change(0,n)}>
      {t.band?<g>
        <text x="220" y="61">Absolute inner value</text>
        <path className={s.axis} d="M52 201H388M220 81V201"/>
        <path className={s.guide} d="M52 150H388"/>
        <text x="33" y="155">1</text>
        <path className={s.line} d={Array.from({length:121},(_,i)=>{
          const n=(i-60)/10;
          return (i?"L":"M")+bandX(n)+" "+(201-51*Math.abs(n/4)**t.degree);
        }).join("")}/>
        <path className={s.axis} d="M52 252H388"/>
        <path d="M108 252H332" stroke={jade} strokeWidth="6"/>
        {[-4,4].map(sgn=><g key={sgn}>
          <path className={s.guide} d={"M"+bandX(sgn)+" 150V252"}/>
          <circle cx={bandX(sgn)} cy="252" r="7" fill={paper} stroke={jade} strokeWidth="3"/>
          <text x={bandX(sgn)} y="281">{sgn<0?"−":""}{exactTerm(t.radius)}</text>
        </g>)}
        <path d={"M"+bandX(probe)+" "+(201-51*Math.abs(t.u))+"V235"} stroke={copper} strokeWidth="2"/>
        <circle cx={bandX(probe)} cy={201-51*Math.abs(t.u)} r="6" className={s.point}/>
        <path fill={copper} d={"M"+bandX(probe)+" 242l-6 -11h12Z"}/>
        <text x="220" y="317" data-inside={t.valid}>|u| = {Math.abs(t.u)} · {t.valid?"Inside":"Outside"}</text>
      </g>:t.accuracy?<g>
        <defs><clipPath id={id}><rect x="55" y="55" width="340" height="225"/></clipPath></defs>
        {[-.9,0,.9].map(x=><g key={x}>
          <path className={x?s.grid:s.axis} d={"M"+X(x)+" 61V275"}/>
          <text x={X(x)} y="302">{x}</text>
        </g>)}
        {[0,top].map(y=><g key={y}>
          <path className={y?s.grid:s.axis} d={"M63 "+Y(y)+"H387"}/>
          <text x="48" y={Y(y)+5} textAnchor="end">{y}</text>
        </g>)}
        <text x="410" y={Y(0)+5}>x</text><text x="225" y="48">y</text>
        <g clipPath={"url(#"+id+")"}>
          <path className={s.line} d={path(t.actual)}/>
          <path className={s.other} d={path(t.series)}/>
          <path className={s.guide} d={"M"+X(t.x)+" 61V275"}/>
          <circle className={s.partner} cx={X(t.x)} cy={Y(t.actual(t.x))} r="6"/>
          <circle className={s.point} cx={X(t.x)} cy={Y(t.series(t.x))} r="4"/>
        </g>
        <text x="220" y="326">Degree {t.c} · error {t.error.toFixed(5)}</text>
      </g>:<g>
        <text x="220" y="55">Outside factor = {exactTerm(t.scale)}</text>
        {["Power","Standard","Inner","Final"].map((label,j)=><text key={j} x={54+110*j} y="94">{label}</text>)}
        <path className={s.axis} d="M14 109H425"/>
        {t.rows.map(({a,mult,entry,degree},i)=><g key={i} transform={"translate(0 "+(140+46*i)+")"}>
          {i===t.focus&&<rect x="14" y="-25" width="411" height="39" rx="5" fill={jade} opacity=".15"/>}
          {[degree,exactTerm(a),exactTerm(mult),exactTerm(entry)].map((v,j)=><text key={j} x={54+110*j}>{v}</text>)}
        </g>)}
        <text x="220" y="321">Standard × inner × outside</text>
      </g>}
    </RailPlot>
    <p>{t.band?"Move in steps of one quarter of the radius. The dashed line marks the strict limit.":
      t.accuracy?"The solid graph shows the function. The dashed graph shows the expansion truncated at the chosen degree.":
      "The inner column raises the multiplier of x to the indicated power. Multiply the row by the outside factor as well."}</p>
    <div>
      <button type="button" onClick={()=>cycle(1)}>{t.early?"Next power":t.inner||t.accuracy?"Next exponent":"Next example"}</button>
      {fields.length===4&&<button type="button" onClick={()=>cycle(2)}>{t.inner?"Next power":t.band?"Next exponent":"Next degree"}</button>}
    </div>
    <Modes view={view} choose={n=>change(fields.length-1,n)}/>
    {view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {view===2&&<>
      {t.accuracy&&<p>Exact function to 5 decimal places · {t.actual(t.x).toFixed(5)}</p>}
      <p data-series-report>{t.report}</p>
    </>}
  </div>;
}
