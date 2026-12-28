import type {ActivityProps} from "@/lib/public-activities";
import {linearisationTrial,p3LinearisationLabs,type P3LinearisationModel} from "@/lib/public-p3-linearisation-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function P3LinearisationLab({model,values,change}:ActivityProps<P3LinearisationModel>){
  const t=linearisationTrial(model,values),{probe,z,axes,power,growth,continuous,fit,raw,line,read}=t;
  const fields=p3LinearisationLabs[model].fields,[[,lo,hi]]=fields;
  function next(i:number){
    const [,min,max,inc]=fields[i];
    change(i,values[i]===max?min:values[i]+inc);
  }
  const left=axes||continuous?0:power?-1:-2,right=continuous?4:power||axes?1:2;
  const stepEnd=growth||continuous?z+(z>right-1?-1:1):fit?t.v:1;
  const stepStart=fit?t.u:growth||continuous?z:0;
  const scale=[line(left),line(right)],low=Math.min(0,Math.floor(Math.min(...scale))),high=Math.max(1,Math.ceil(Math.max(...scale)));
  const X=(x:number)=>68+(x-t.axis(left))*284/(t.axis(right)-t.axis(left));
  const Y=(h:number)=>264-204*(h-low)/(high-low);
  const pt=(r:number)=>X(t.axis(r))+" "+Y(line(r));
  const tick=raw?[1,4,7,10]:Array.from({length:5},(_,i)=>left+i*(right-left)/4);
  const linePath=Array.from({length:81},(_,i)=>(i?"L":"M")+pt(left+i*(right-left)/80)).join("");
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={probe} move={v=>change(0,v)}>
      {tick.map(x=><g key={x}>
        <path className={x?s.grid:s.axis} d={"M"+X(x)+" 60V264"}/>
        <text x={X(x)} y="287">{x}</text>
      </g>)}
      {Array.from({length:high-low+1},(_,i)=>low+i).map(h=><g key={h}>
        <path className={h?s.grid:s.axis} d={"M68 "+Y(h)+"H352"}/>
        <text textAnchor="end" x="53" y={Y(h)+6}>{h}</text>
      </g>)}
      <text x={X(t.axis(0))} y="44">{t.vertical}</text>
      <text x="394" y="285">{t.horizontal}</text>
      <path className={s.line} d={linePath}/>
      {axes?<g data-shape={raw?"curved":"line"}>
        <path d={"M"+pt(0)+"L"+pt(1)} className={s.other}/>
        {Array.from({length:11},(_,i)=><circle key={i} cx={X(t.axis(i/10))} cy={Y(line(i/10))} r="4" fill={copper}/>)}
      </g>:<>
        <path d={"M"+pt(stepStart)+"H"+X(stepEnd)+"V"+Y(line(stepEnd))} className={s.other}/>
        {[stepStart,stepEnd].map(r=><circle key={r} cx={X(r)} cy={Y(line(r))} r="6" fill={paper} stroke={copper} strokeWidth="3"/>)}
      </>}
      <circle cx={X(t.axis(z))} cy={Y(line(z))} data-log-height={read(line(z))} r="6" fill={jade} stroke={paper} strokeWidth="1.5"/>
      <text x="220" y="317">{(t.ln?"t":"x")+" = "+read(t.x)+(t.ln?" · Q ≈ ":" · y ≈ ")+read(t.y)}</text>
    </RailPlot>
    <p>{axes?"The dashed chord joins the end samples. Change the horizontal axis until every sample is on the chord.":
      fit?"The rings mark two observations on the labelled axes. Move the dot to read a prediction.":
      "Use the dashed triangle to compare the vertical change with a horizontal run of one."} {t.ln?"":"Here log means base ten."}</p>
    <div>
      <button type="button" onClick={()=>next(1)}>{fit?"Next data pair":axes||power?"Next power":"Next gradient"}</button>
      <button type="button" onClick={()=>next(2)}>{axes?"Swap scale":fit?"Switch axes":"Shift intercept"}</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {t.view===2&&<>
      <p data-fit-report>{t.report}</p>
      <p>{t.law?"Power law, y = A times x to the power n.":t.ln?"Continuous law, Q = A times exp(kt).":"Exponential law, y = A times b to the power x."} Readings use up to five decimal places.</p>
    </>}
  </div>;
}
