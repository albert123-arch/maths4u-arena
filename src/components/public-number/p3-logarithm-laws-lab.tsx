import type {ActivityProps} from "@/lib/public-activities";
import {logarithmLawsTrial,p3LogarithmLawsLabs,type P3LogarithmLawsModel} from "@/lib/public-p3-logarithm-laws-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3LogarithmLawsLab({model,values,change}:ActivityProps<P3LogarithmLawsModel>){
  const t=logarithmLawsTrial(model,values),{probe,view}=t;
  const fields=p3LogarithmLawsLabs[model].fields,[[,lo,hi]]=fields;
  function next(i:number){
    const [,min,max]=fields[i];
    change(i,values[i]===max?min:values[i]+1);
  }
  const limit=t.domain?5:t.power?9:6,X=(x:number)=>220+178*x/limit;
  const arrow=(a:number,b:number,h:number,colour:string)=>a===b?<circle cx={X(a)} cy={h} r="5" fill={colour}/>:
    <g transform={"translate("+X(a)+" "+h+") scale("+Math.sign(b-a)+" 1)"}>
      <path stroke={colour} strokeWidth="5" d={"M0 0H"+(Math.abs(X(b)-X(a))-5)}/>
      <path fill={colour} d={"M"+Math.abs(X(b)-X(a))+" 0l-11 -7v14Z"}/>
    </g>;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={probe} move={n=>change(0,n)}>
      {t.domain?<g>
        {["Both arguments positive",t.subtract?"Quotient positive":"Product positive"].map((label,i)=><g key={label} transform={"translate(0 "+(110+119*i)+")"}>
          <text x="220" y="-45">{label}</text>
          <path className={s.axis} d="M42 0H398"/>
          {t.intervals.map(row=>(i?row.combined:row.valid)&&<path key={row.lo} d={"M"+X(row.lo)+" 0H"+X(row.hi)}
            strokeWidth="7" stroke={row.valid?jade:copper} data-extra={!row.valid}/>)}
          {t.bounds.map(r=><g key={r}>
            <circle cx={X(r)} r="6" fill={paper} stroke="currentColor" strokeWidth="2"/>
            <text x={X(r)} y="29">{r}</text>
          </g>)}
          <path fill="currentColor" d={"M"+X(probe)+" -10l-6 -12h12Z"}/>
        </g>)}
        <text x="220" y="292">Arguments · {t.point.u} and {t.point.v}</text>
        <text x="220" y="319">{t.point.valid?"Allowed":t.point.combined?"Extra input after combining":"Excluded"}</text>
      </g>:t.index||t.fractional?<g>
        <text x="220" y="58">Base {t.base} · step size {t.d===1?"1":"1/"+t.d}</text>
        <text x="96" y="93">Exponent</text><text x="340" y="93">Argument</text>
        {[-2,-1,0,1,2].map((i)=>{
          const n=probe+i;
          return <g key={i} transform={"translate(0 "+(131+(i+2)*43)+")"}>
            {i===0&&<rect x="24" y="-25" width="392" height="38" fill={jade} opacity=".18" rx="8"/>}
            <text x="96">{n%t.d?n+"/"+t.d:n/t.d}</text>
            {arrow(-2,2,-5,i?copper:jade)}
            <text x="340" data-selected={i===0}>{t.number(n)}</text>
          </g>;
        })}
      </g>:<g>
        <text x="220" y="66">Base {t.base} · exponent scale</text>
        <text x="220" y="108">Start with {probe}</text>
        {arrow(0,probe,134,jade)}
        <path className={s.axis} d="M42 176H398"/>
        {Array.from({length:2*limit+1},(_,j)=>j-limit).map(x=><g key={x}>
          <path className={s.axis} d={"M"+X(x)+" 170v12"}/>
          {x%(limit/3)===0&&<text x={X(x)} y="205">{x}</text>}
        </g>)}
        <path className={s.guide} d={"M"+X(probe)+" 142V167M"+X(t.end)+" 212V232"}/>
        {arrow(t.pair?probe:0,t.end,241,copper)}
        <text x="220" y="283">{t.power?"Multiply by ":t.subtract?"Subtract ":"Add "}{t.c} · end at {t.end}</text>
        <text x="220" y="316">New argument · {t.result}</text>
      </g>}
    </RailPlot>
    <p>{t.domain?"Only the upper line gives the original domain. The lower line can contain extra intervals.":
      t.index||t.fractional?"Read across the highlighted row. Moving down one row adds one step to the exponent.":
      t.pair?"The second arrow begins at the first exponent. Its direction depends on both the operation and the sign.":
      "Both arrows start at zero. The lower arrow gives the exponent after multiplication."}</p>
    <div>
      <button type="button" onClick={()=>next(1)}>{t.domain?"Next example":t.fractional?"Next root":"Next base"}</button>
      {fields.length>3&&<button type="button" onClick={()=>next(2)}>{t.domain?"Switch operation":t.fractional?"Change denominator":t.power?"Next power":"Next index"}</button>}
      {t.pair&&<button type="button" onClick={()=>next(3)}>Switch operation</button>}
    </div>
    <Modes view={view} choose={v=>change(fields.length-1,v)}/>
    {view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {view===2&&<p data-log-report>{t.report}</p>}
  </div>;
}
