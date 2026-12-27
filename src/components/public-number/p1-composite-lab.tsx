import type {ActivityProps} from "@/lib/public-activities";
import {compositeTrial,p1CompositeLabs,type P1CompositeModel,type Segment} from "@/lib/public-p1-composite-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

function Line({y,label,parts,lo,hi,value}:{y:number;label:string;parts:Segment[];lo:number;hi:number;value?:number}){
  const X=(x:number)=>49+(x-lo)*342/(hi-lo);
  const ends=[...new Set(parts.flatMap(p=>[p.lo,p.hi]).filter(Number.isFinite))];
  return <g transform={"translate(0 "+y+")"}>
    <text x="220" y="-27">{label}</text>
    <path className={s.grid} d="M38 0H402"/>
    {parts.map(({lo:a,hi:b,left,right},i)=><g key={i} data-segment>
      <path d={"M"+X(Math.max(lo,a))+" 0H"+X(Math.min(hi,b))} stroke={jade} strokeWidth="5"/>
      {[a,b].map((n,k)=>Number.isFinite(n)?
        <circle key={k} cx={X(n)} cy="0" r="6" data-end={n} fill={(k?right:left)?jade:paper} stroke={jade} strokeWidth="3"/>:
        <path key={k} d={k?"M390 -7l10 7 -10 7":"M50 -7l-10 7 10 7"} fill="none" stroke={jade} strokeWidth="4"/>)}
    </g>)}
    {ends.map(t=><text key={t} x={X(t)} y="28">{t}</text>)}
    {value!==undefined&&<path data-cursor={value} d={"M"+X(value)+" -4l-7 -12h14Z"} fill={copper}/>}
  </g>;
}

export default function P1CompositeLab({model,values,change}:ActivityProps<P1CompositeModel>){
  const d=compositeTrial(model,values),{step,index,action,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1CompositeLabs[model].fields;
  const next=(field:number)=>change(field,field===1?(index===b?a:index+1):(action===e?c:action+1));
  const tex=d.kind==="order"?d.tex:d.kind==="fit"?"f(x)=2x-1,\\quad g(u)="+d.tex:
    "f(x)="+d.tex+",\\quad g(u)="+(d.kind==="trace"?"u^2":d.outer);
  return <div className={s.lab}>
    <p><LessonFormula tex={tex}/></p>
    {d.kind==="fit"&&<p>Domain of f · 0 ≤ x {d.open?"<":"≤"} {d.b}</p>}
    <RailPlot title={d.title} desc={d.title+". "+d.caption} caption={d.caption}
      lo={lo} hi={hi} formatTick={n=>d.kind==="trace"?n/2:n} probe={step} move={v=>change(0,v)}>
      {d.kind==="order"?<>
        {[d.x,d.middle,d.result].map((v,i)=><g key={i} transform={"translate("+(75+145*i)+" 175)"}>
          <rect x="-51" y="-34" rx="12" width="102" height="68" className={s.line}/>
          <text y="6">{v}</text>
          {i<2&&<><path className={s.axis} d="M52 0H90l-8 -6m8 6l-8 6"/><text x="72" y="-18">{d.label[1-i]}</text></>}
          <text y="71">{["Input","Middle","Result"][i]}</text>
        </g>)}
        <text x="220" y="89">{d.label}({d.x}) = {d.label[0]}({d.label[1]}({d.x}))</text>
      </>:d.kind==="fit"?<>
        <Line label="Outputs of f" y={104} parts={[d.range]} lo={-2} hi={10}/>
        <Line label="Inputs accepted by g" y={232} parts={d.accepted} lo={-2} hi={10}/>
        <text x="220" y="309">{d.valid?"Entire range fits":"Some outputs are blocked"}</text>
      </>:d.kind==="restrict"?<>
        <text x="220" y="84">x = {d.x} → u = {d.u}</text>
        <Line label="Inputs x that pass both rules" y={172} parts={d.permitted} lo={-5} hi={5} value={d.x}/>
        <text x="220" y="268">{d.ok?"Final value ≈ "+Number(d.value!.toFixed(4)):"Blocked by g"}</text>
      </>:d.kind==="trace"?<>
        <Line label="Starting interval" y={82} parts={[d.domain]} lo={-3} hi={3} value={d.x}/>
        <Line label="After f" y={181} parts={[d.middle]} lo={-5} hi={5} value={d.ok?d.u:undefined}/>
        <Line label="After g" y={280} parts={[d.range]} lo={0} hi={25} value={d.ok?d.y:undefined}/>
      </>:<>
        <Line label="Inputs of gf" y={107} parts={d.input} lo={-4} hi={4} value={d.x}/>
        <Line label="Outputs of gf" y={237} parts={d.output} lo={-14} hi={14} value={d.x===d.a?undefined:d.y}/>
        <text x="220" y="311">{d.x===d.a?"First rule undefined":"Output = "+d.y}</text>
      </>}
    </RailPlot>
    <div>
      {d.kind==="order"?["gf","fg","ff","gg"].map((v,i)=>
        <button type="button" key={v} aria-pressed={action===i} onClick={()=>change(2,i)}>{v}</button>):
        <button type="button" onClick={()=>next(2)}>{d.kind==="fit"?(d.open?"Close endpoint":"Open endpoint"):
          d.kind==="restrict"?"Change g":d.kind==="trace"?"Change endpoints":"Shift output"}</button>}
      <button type="button" onClick={()=>next(1)}>{d.kind==="fit"?"Change g":d.kind==="order"?"Next pair":
        d.kind==="trace"?"Shift f":d.kind==="hole"?"Move hole":"Change f"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<p data-composite-report>{d.report}</p>}
  </div>;
}
