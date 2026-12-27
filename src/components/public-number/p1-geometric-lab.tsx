import type {ActivityProps} from "@/lib/public-activities";
import {geometricLab,gpLabel as f,p1GeometricLabs,type P1GeometricModel} from "@/lib/public-p1-geometric-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof geometricLab>;
function Columns({t}:{t:Trial}){
  const w=328/(t.n+1),x=(k:number)=>61+w*(k+.5);
  return <>
    <text x="220" y="52">a = {t.a} · r = {f(t.r)}</text>
    <text x="220" y="82">Powers of r</text>
    <text x="32" y="158">S</text>
    <text x="32" y="225">rS</text>
    {Array.from({length:t.n+1},(_,k)=>{
      const middle=k>0&&k<t.n;
      return <g key={k}>
        <text x={x(k)} y="116">{k}</text>
        {k<t.n&&<rect x={x(k)-w*.4} y="134" width={w*.8} height="38" rx="4" fill={k?jade:copper} opacity={k&&t.control ? .25 : 1}/>}
        {k>0&&<rect x={x(k)-w*.4} y="200" width={w*.8} height="38" rx="4" fill={k<t.n?jade:copper} opacity={middle&&t.control ? .25 : 1}/>}
        {middle&&!!t.control&&<path data-cancelled d={"M"+(x(k)-8)+" 238l16 -104"} className={s.axis}/>}
      </g>;
    })}
    <text x="220" y="274">First = {t.a} · extra = {f(t.next)}</text>
    <text x="220" y="311">{t.r===1?"r = 1 · count equal terms":t.control?"S − rS = "+f(t.a-t.next):"Line up the equal powers"}</text>
  </>;
}
function Trace({t}:{t:Trial}){
  const pts=t.sign?t.points.slice(0,Math.max(t.j,t.n)):t.points;
  const numbers=pts.map(p=>p.y);
  const lo=Math.min(0,...numbers,t.right,t.goal??0),hi=Math.max(0,...numbers,t.right,t.goal??0);
  const X=(p:number)=>49+342*(p-1)/(pts.length-1),Y=(v:number)=>240-133*(v-lo)/(hi-lo||1);
  const x=X(t.n),y=Y(t.mode?t.total:t.value);
  const label=t.sign?"Observe ("+t.i+", "+f(t.left)+") and ("+t.j+", "+f(t.right)+")":
    t.limit?"Partial sums · "+(t.converges?"limit "+t.exact:"no limit"):t.tail?"Limit "+t.exact+" · S("+t.n+") = "+f(t.total):t.mode?"Running totals":"Individual terms";
  return <>
    <text x="220" y="51">a = {f(t.a)} · r = {f(t.r)}</text>
    <text x="220" y="79">{label}</text>
    <path className={s.axis} d={"M37 "+Y(0)+"H403"}/>
    {t.mode&&t.goal!==null&&!t.terms&&<path data-limit className={s.other} d={"M37 "+Y(t.goal)+"H403"}/>}
    <polyline className={s.grid} points={pts.map(p=>X(p.index)+","+Y(p.y)).join(" ")}/>
    {pts.map(p=><g key={p.index}>
      <path className={s.grid} d={"M"+X(p.index)+" 99V249"}/>
      <text x={X(p.index)} y="276">{p.index}</text>
      <circle data-index={p.index} cx={X(p.index)} cy={Y(p.y)} r="5" className={s.partner}/>
    </g>)}
    {t.sign&&[[t.i,t.left],[t.j,t.right]].map(([i,u])=>
      <circle key={i} data-clue cx={X(i)} cy={Y(u)} r="10" fill="none" stroke="currentColor" strokeWidth="2.5"/>)}
    {t.tail&&t.goal!==null&&<path data-gap={t.remainder} className={s.span} d={"M"+x+" "+y+"V"+Y(t.goal)+"m-7 0h14"}/>}
    <circle data-selected={t.n} cx={x} cy={y} r="7" className={s.point}/>
    <text x="220" y="311">{t.sign?t.match?"Both rings match":"Second ring missed":
      t.tail?t.control?"Absolute error = "+t.dist:"Signed remainder = "+t.remainder:
      t.mode?"S("+t.n+") = "+f(t.total):"Term "+t.n+" = "+f(t.value)}</text>
  </>;
}
export default function P1GeometricLab({model,values,change}:ActivityProps<P1GeometricModel>){
  const t=geometricLab(model,values),{n,k,control,view}=t;
  const [[,lo,hi],[,,last],[,min,max]]=p1GeometricLabs[model].fields;
  const action=t.terms?control?"Show terms":"Show totals":t.sign?"Switch sign":t.shift?control?"Restore terms":"Cancel pairs":
    t.limit?"Change ratio":control?"Signed remainder":"Absolute error";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={n} move={v=>change(0,v)}>
      {t.shift?<Columns t={t}/>:<Trace t={t}/>}
    </RailPlot>
    <p>{t.shift?"Each block represents a term. Its column shows the power of r.":t.sign?"Rings show the two known terms.":
      t.limit||t.tail?"A dashed line marks a finite limit when it exists.":"Read one dot at each whole index."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,control===max?min:control+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.info}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-geometric-report>{t.report}</p>
    </>}
  </div>;
}
