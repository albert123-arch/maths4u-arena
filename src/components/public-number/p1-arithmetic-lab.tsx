import type {ActivityProps} from "@/lib/public-activities";
import {arithmeticLab,p1ArithmeticLabs,type P1ArithmeticModel} from "@/lib/public-p1-arithmetic-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof arithmeticLab>;
function Pairs({t}:{t:Trial}){
  const {n,points,pair,control}=t;
  const w=360/n,h=150/pair;
  return <>
    <text x="220" y="51">First {t.a} · last {t.term(n)}</text>
    <text x="220" y="78">{control?"One pair in each column":"Predict the height of a pair"}</text>
    <path d="M40 251H400" className={s.axis}/>
    {points.slice(0,n).map(({r,u})=>{
      const x=40+(r-1)*w,top=251-h*u;
      return <g key={r}>
        <rect data-bar={r} x={x+2} y={top} width={w-4} height={u*h} fill={jade}/>
        {!!control&&<rect data-twin={r} x={x+2} y={101} width={w-4} height={h*t.term(n+1-r)} fill={copper}/>}
        {(r===1||r===n||n<10)&&<text x={x+w/2} y="278">{r}</text>}
      </g>;
    })}
    <path d="M40 101H400" className={s.guide}/>
    <text x="220" y="310">{control?"Double sum = "+n+" × "+pair:"One bar per term"}</text>
  </>;
}
function Dots({t}:{t:Trial}){
  const {points,n,prefix,gate,pin,term,sum,back}=t;
  const total=prefix||gate;
  const values=points.map(p=>total?p.total:p.u);
  const high=Math.max(0,...values,t.target,t.right),low=Math.min(0,...values,t.right);
  const Y=(y:number)=>245-(y-low)*138/(high-low||1);
  const X=(r:number)=>52+21*r;
  const v=(r:number)=>total?sum(r):term(r);
  const line=points.map(({r})=>X(r)+","+Y(v(r))).join(" ");
  return <>
    <text x="220" y="50">{pin?"Fixed terms ("+t.i+", "+t.left+") and ("+t.j+", "+t.right+")":"a = "+t.a+" · d = "+t.d}</text>
    <text x="220" y="79">{pin?"At "+t.j+" the trial gives "+term(t.j):prefix?"S("+back+") = "+sum(back)+" · S("+n+") = "+sum(n):
      gate?t.condition+" · positions 1 to 16":"Each step changes the term by "+t.d}</text>
    {prefix&&<rect data-block x={X(back)} y="94" width={X(n)-X(back)} height="164" fill={jade} fillOpacity=".14"/>}
    <path className={s.axis} d={"M52 94V258M52 "+Y(0)+"H399"}/>
    {gate&&<path data-threshold className={s.other} d={"M52 "+Y(t.target)+"H399"}/>}
    <polyline className={s.grid} points={(prefix?X(0)+","+Y(0)+" ":"")+line}/>
    {[1,4,8,12,16].map(r=><text x={X(r)} y="281" key={r}>{r}</text>)}
    {prefix&&<circle data-origin cx={X(0)} cy={Y(0)} r="5" className={s.dot}/>}
    {points.map(({r,pass})=><g key={r}>
      {(r===n||prefix&&r===back)&&<path d={"M"+X(r)+" 94V258"} className={s.guide}/>}
      <circle data-term={r} cx={X(r)} cy={Y(v(r))} r={r===n?6.5:4.5}
        className={r===n?s.point:prefix&&r>back&&r<n||t.gap&&r<n?s.partner:s.dot}/>
      {pass&&<circle data-hit cx={X(r)} cy={Y(v(r))} r="8.5" fill="none" stroke={jade} strokeWidth="2.5"/>}
    </g>)}
    {pin&&[[t.i,t.left],[t.j,t.right]].map(([r,u])=>
      <circle key={r} data-fixed cx={X(r)} cy={Y(u)} r="9" stroke={copper} fill="none" strokeWidth="3"/>)}
    <text x="220" y="312">{prefix?"Block sum = "+t.delta:gate?"S("+n+") = "+sum(n)+(t.hits.includes(n)?" · passes":" · fails"):
      "Term "+n+" = "+term(n)+(pin&&t.error===0?" · both match":"")}</text>
  </>;
}
export default function P1ArithmeticLab({model,values,change}:ActivityProps<P1ArithmeticModel>){
  const t=arithmeticLab(model,values),{n,k,view,control}=t;
  const [[,lo,hi],[,,last],[,min,max]]=p1ArithmeticLabs[model].fields;
  const action=t.gap?"Change difference":t.pin?"Pivot line":t.fold?control?"Remove copy":"Reverse copy":t.prefix?"Change block":"Change comparison";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={n} move={v=>change(0,v)}>
      {t.fold?<Pairs t={t}/>:<Dots t={t}/>}
    </RailPlot>
    <p>{t.pin?"Rings mark the fixed terms.":t.fold?"Match the first term with the last.":t.gate?"Rings mark the indices that pass.":t.prefix?"The shaded interval starts just after the earlier index.":"The highlighted dot is the chosen term."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,control===max?min:control+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.info}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.tex}/></p>
      <p data-arithmetic-report>{t.report}</p>
    </>}
  </div>;
}
