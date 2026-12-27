import type {ActivityProps} from "@/lib/public-activities";
import {exactTrial,p1ExactRatiosLabs,type P1ExactRatiosModel} from "@/lib/public-p1-exact-ratios-tools";
import {exactMarks} from "@/lib/public-am-unit-circle-tools";
import {toRadians} from "@/lib/public-am-radians-tools";
import {circularArc,circularPoint} from "@/lib/public-p1-sector-area-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof exactTrial>;
const pi=Math.PI,r=106;
function Proof({d}:{d:Trial}){
  const {square,step,legs,hyp,i,j}=d;
  const w=(square?109:72)+step*(square?10:7),h=square?w:Math.sqrt(3)*w;
  const extra=square?"M0 "+(-h)+"H"+w+"V0Z":"M0 "+(-h)+"L"+(-w)+" 0H0Z";
  return <g transform={"translate("+(square||!j?-w/2:0)+" "+h/2+")"}>
    {!!j&&<path data-whole d={extra} stroke="currentColor" strokeWidth="2" fill={copper} fillOpacity=".16"/>}
    <path d={"M0 0V"+(-h)+"L"+w+" 0Z"} stroke="currentColor" strokeWidth="2.5" fill={jade} fillOpacity=".18"/>
    <path d="M0 -13H13V0" className={s.axis}/>
    {i===2?<path d={circularArc(27,pi,pi*2/3)} transform={"translate("+w+" 0)"} className={s.span}/>:
      <path d={circularArc(33,-pi/2,-pi/2+d.theta)} transform={"translate(0 "+(-h)+")"} className={s.span}/>}
    <text x={w/2} y="23">{legs[0]}</text>
    <text x={-22} y={-h/2+6}>{legs[1]}</text>
    <text x={w/2+27} y={-h/2-4}>{hyp}</text>
    <text x={i===2?w+28:0} y={i===2?6:-h-12}>{d.degrees}°</text>
  </g>;
}

function Axes(){
  return <>
    <path d="M-152 0H152M0 124V-124" className={s.axis}/>
    <text x="166" y="5">x</text><text y="-134">y</text>
  </>;
}
function Projections({x,y}:{x:number;y:number}){
  return <>
    <path d={"M0 "+y+"H"+x+"V0"} className={s.guide}/>
    <path d={"M0 0H"+x} strokeWidth="5" stroke={jade}/>
    <path d={"M0 0V"+y} strokeWidth="5" stroke={copper}/>
  </>;
}
function Direction({d}:{d:Trial}){
  const {point,n,j,valid}=d;
  const unit=point&&!j?12:point&&n?r/Math.sqrt(n):r;
  const x=unit*d.x,y=-unit*d.y;
  return <>
    <Axes/>
    {point&&!j?<>
      {Array.from({length:25},(_,k)=><path key={k} className={s.grid} d={"M"+(k-12)*12+" -96V96"}/>)}
      {Array.from({length:17},(_,k)=><path key={k} className={s.grid} d={"M-144 "+(k-8)*12+"H144"}/>)}
    </>:<circle data-unit r={r} className={s.grid}/>}
    {!point&&exactMarks.map(a=>{
      const [u,v]=circularPoint(r,toRadians(a));
      return <circle key={a} data-mark cx={u} cy={v} r="3.3" fill="currentColor"/>;
    })}
    {(point||j===1)&&<Projections x={x} y={y}/>}
    {valid?<><path d={"M0 0L"+x+" "+y} className={s.axis}/>
      <circle data-direction cx={x} cy={y} r="6" className={s.partner}/></>:
      <><circle className={s.point} r="6"/><text y="148">No direction at O</text></>}
  </>;
}
function Principal({d}:{d:Trial}){
  const {i,result,fold,theta}=d;
  const a=i===1?0:-pi/2;
  const [x,y]=circularPoint(r,result??0);
  const source=circularPoint(r,theta);
  return <>
    <Axes/>
    <circle r={r} className={s.grid}/>
    <path data-branch d={circularArc(r,a,a+pi)} stroke={jade} strokeWidth="6" fill="none"/>
    {fold&&<g data-source>
      <path d={"M0 0L"+source.join(" ")} className={s.guide}/>
      <circle cx={source[0]} cy={source[1]} className={s.dot} r="8"/>
    </g>}
    {result===null?<text y="149">{fold?"Vertical ray":"Outside the domain"}</text>:
      <g data-principal>
        <path className={s.guide} d={i===0?"M-125 "+y+"H125":i===1?"M"+x+" -120V120":"M"+(-x)+" "+(-y)+"L"+x+" "+y}/>
        <path className={s.span} d={"M0 0L"+x+" "+y}/>
        <path className={s.span} d={circularArc(29,0,result)}/>
        <circle cx={x} cy={y} r="5" fill={copper} stroke={paper} strokeWidth="1"/>
      </g>}
    {[a,a+pi].map(t=>{
      const [u,v]=circularPoint(r,t);
      return <circle data-open={i===2} key={t} cx={u} cy={v} r={i===2?5:3.5} fill={i===2?paper:jade} stroke="currentColor" strokeWidth="1.8"/>;
    })}
  </>;
}

export default function P1ExactRatiosLab({model,values,change}:ActivityProps<P1ExactRatiosModel>){
  const d=exactTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1ExactRatiosLabs[model].fields;
  const action=d.proof?j?"Right triangle":"Whole shape":d.direction?j?"Hide guides":"Show guides":d.point?j?"Original point":"Unit circle":
    d.principal?j?"Degrees":"Radians":j?"30° steps":"45° steps";
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <g transform="translate(220 178)">
        {d.proof?<Proof d={d}/>:d.point||d.direction?<Direction d={d}/>:<Principal d={d}/>}
      </g>
    </RailPlot>
    <p>{d.proof?"Follow the marked angle.":d.direction?"Horizontal gives cosine. Vertical gives sine.":d.point?
      !d.valid?"Choose any point away from O.":j?"Same direction at unit distance.":"Each square is one unit.":d.fold?"Dashed ray in. Solid ray out.":"Open endpoints are excluded."}</p>
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{d.proof?"Change angle":d.direction?"Change turns":d.point?"Change height":"Change function"}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={d.tex}/></p>
      <p data-exact-ratios-report>{d.report}</p>
    </>}
  </div>;
}
