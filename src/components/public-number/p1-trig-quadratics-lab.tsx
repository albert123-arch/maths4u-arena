import type {ActivityProps} from "@/lib/public-activities";
import {levelText,trigQuadratic,p1TrigQuadraticsLabs,type P1TrigQuadraticsModel} from "@/lib/public-p1-trig-quadratics-tools";
import {shiftedCurve} from "@/lib/public-p1-trig-graphs-tools";
import {waveAngle} from "@/lib/public-am-amplitude-period-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof trigQuadratic>;
function Parabola({d}:{d:Trial}){
  const X=(u:number)=>220+75*u;
  const F=(u:number)=>d.A*u*u+d.B*u+d.C;
  const span=2.35,limit=4.5;
  const Y=(y:number)=>176-17*y;
  const values=Array.from({length:471},(_,n)=>n/100-span);
  let drawing=false;
  const path=values.map(u=>{
    const y=F(u);
    if(Math.abs(y)>limit){drawing=false;return ""}
    const code=(drawing?"L":"M")+X(u).toFixed(1)+" "+Y(y).toFixed(1);
    drawing=true;return code;
  }).join("");
  const size=d.fn===2?span:1;
  return <>
    <rect data-allowed x={X(-size)} y="94" width={150*size} height="163" fill={jade} fillOpacity=".12"/>
    <path className={s.axis} d="M40 176H400M220 94V257"/>
    <path className={s.line} d={path}/>
    {[-2,-1,0,1,2].map(u=><g key={u}>
      <path d={"M"+X(u)+" 94V257"} className={s.grid}/>
      <text x={X(u)} y="279">{u}</text>
    </g>)}
    {d.levels.map(({t,allowed})=>allowed?<circle data-keep key={t} cx={X(t)} cy={Y(0)} className={s.point} r="6"/>:
      <path key={t} data-reject d={"M"+(X(t)-6)+" 170l12 12m-12 0l12 -12"} className={s.span}/>)}
    <text x="220" y="310">{d.fn===2?"u can be any real number":"Allowed u from −1 to 1"}</text>
  </>;
}
function Search({d}:{d:Trial}){
  const {fn,b,c,lo,hi}=d;
  const limit=fn===2?2.25:1.32;
  const {lines,poles}=shiftedCurve(fn,1,b,c,0,lo,hi,limit);
  const X=(v:number)=>48+344*(v-lo)/(hi-lo),Y=(y:number)=>177-78*y/limit;
  return <>
    <path d="M48 177H392M48 96V258" className={s.axis}/>
    {[-1,1].map(v=><g key={v}>
      <path d={"M48 "+Y(v)+"H392"} className={s.grid}/>
      <text x="24" y={Y(v)+6}>{v}</text>
    </g>)}
    {poles.map(v=><path className={s.other} key={v} d={"M"+X(v)+" 96V258"}/>)}
    {lines.map((line,k)=><polyline key={k} className={s.line} points={line.map(([x,y])=>X(x).toFixed(1)+","+Y(y).toFixed(1)).join(" ")}/>)}
    {d.levels.filter(l=>l.possible).map(({t,candidates,allowed})=><g key={t}>
      <path d={"M48 "+Y(t)+"H392"} stroke={allowed?copper:"currentColor"} strokeWidth="2.5" strokeDasharray={allowed?undefined:"7 4"}/>
      {candidates.map(x=><circle data-solution={allowed} key={x} cx={X(x)} cy={Y(t)}
        r="5.5" stroke={allowed?paper:copper} fill={allowed?copper:paper} strokeWidth="2"/>)}
    </g>)}
    {Array.from({length:5},(_,k)=>lo+k*(hi-lo)/4).map(v=><g key={v}>
      <path d={"M"+X(v)+" 96V258"} className={s.grid}/>
      <text x={X(v)} y="282">{waveAngle(v,d.rad)}</text>
    </g>)}
    <text x="220" y="313">{d.levels.length?"Levels · "+d.levels.map(l=>levelText(l.t)+(l.allowed?"":" ×")).join(" and "):"No real levels"}</text>
  </>;
}
export default function P1TrigQuadraticsLab({model,values,change}:ActivityProps<P1TrigQuadraticsModel>){
  const d=trigQuadratic(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1TrigQuadraticsLabs[model].fields;
  const first=d.roots?"Move second root":d.scale?"Change multiplier":d.mix?"Swap ratios":"Change function";
  const second=d.roots?"Change function":d.scale?"Next equation":d.mix?j?"Original equation":"Show polynomial":
    d.check?j?"Check denominator":"Check sign":j?"Degrees":"Radians";
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={[d.title,d.substitution,d.start,d.caption,d.report].join(". ")} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <text x="220" y="50">{d.substitution}</text>
      <text x="220" y="77">{d.mix&&!j?d.start:d.expression}</text>
      {d.roots||d.mix&&j?<Parabola d={d}/>:<Search d={d}/>}
    </RailPlot>
    {d.check?<p>Original equation <LessonFormula tex={d.tex}/></p>:
      <p>{d.roots||d.mix&&j?"Dots mark accepted ratio roots.":"Dots mark accepted angles. × marks a rejected ratio."}</p>}
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{first}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{second}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      {!d.check&&<p><LessonFormula tex={d.tex}/></p>}
      <p data-trig-quadratics-report>{d.report}</p>
    </>}
  </div>;
}
