import type {ActivityProps} from "@/lib/public-activities";
import {claims,reductions,reducedAt,evaluateClaim,identityTrial,p1IdentitiesLabs,type P1IdentitiesModel} from "@/lib/public-p1-identities-tools";
import {waveNumber} from "@/lib/public-am-amplitude-period-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof identityTrial>;
function Squares({d}:{d:Trial}){
  const size=30+8*d.r,x=d.c*size,y=-d.s*size;
  return <>
    <g transform="translate(116 154)">
      <circle r={size} className={s.grid}/>
      <path d="M-96 0H96M0 -96V96" className={s.axis}/>
      <path d={"M0 0H"+x} className={s.line}/>
      <path d={"M"+x+" 0V"+y} className={s.span}/>
      <path d={"M0 0L"+x+" "+y} className={s.axis}/>
      <circle cx={x} cy={y} className={s.dot} r="5"/>
    </g>
    {[Math.abs(x),Math.abs(y)].map((side,k)=><g key={k} transform={"translate(276 "+(98+113*k)+")"}>
      <rect data-leg x={-side/2} y={-side/2} width={side} height={side} fill={k?copper:jade} fillOpacity=".3" stroke={k?copper:jade} strokeWidth="2"/>
      <text x="93" y="6">{k?"Y²":"X²"}</text>
    </g>)}
    <rect x="38" y="274" width={364*d.cos2} height="17" fill={jade}/>
    <rect x={38+364*d.cos2} y="274" width={364*d.sin2} height="17" fill={copper}/>
    <text x="220" y="317">Share of the total area</text>
  </>;
}
function Division({d}:{d:Trial}){
  const {slope,c,s:sin,i}=d,z=120/Math.max(1.4,Math.abs(slope??0));
  const k=125/Math.max(Math.abs(c),Math.abs(sin));
  const x=i?slope??0:1,y=i?1:slope??0;
  return <g transform="translate(220 175)">
    <path className={s.axis} d="M-155 0H155M0 -137V137"/>
    <circle className={s.grid} r={z}/>
    <path className={s.other} d={i?"M-145 "+(-z)+"H145":"M"+z+" -135V135"}/>
    <path className={s.line} d={"M"+(-k*c)+" "+k*sin+"L"+k*c+" "+(-k*sin)}/>
    <path d={"M0 0L"+c*z+" "+(-sin*z)} className={s.axis}/>
    <circle className={s.dot} cx={c*z} cy={-sin*z} r="5"/>
    {slope===null?<text y="144" x="103">Parallel</text>:<>
      <path d={"M0 0H"+x*z+"V"+(-y*z)} className={s.guide}/>
      <circle data-meet className={s.point} cx={x*z} cy={-y*z} r="6"/>
    </>}
    <text x="169" y="6">X</text><text x="-13" y="-133">Y</text>
  </g>;
}
const X=(a:number)=>40+a,Y=(y:number)=>178-52*y;
function Holes({d}:{d:Trial}){
  const path=Array.from({length:181},(_,k)=>X(2*k)+","+Y(reducedAt(d.i,2*k).simpler).toFixed(2)).join(" ");
  return <>
    <text x="220" y="52">{reductions[d.i][d.j]}</text>
    {[-2,-1,0,1,2].map(y=><g key={y}>
      <path d={"M40 "+Y(y)+"H400"} className={y?s.grid:s.axis}/>
      <text x="20" y={Y(y)+6}>{y}</text>
    </g>)}
    {[0,90,180,270,360].map(t=><g key={t}>
      <path d={"M"+X(t)+" 70V285"} className={t?s.grid:s.axis}/>
      <text x={X(t)} y="312">{t}°</text>
    </g>)}
    <polyline points={path} className={s.line}/>
    <path className={s.guide} d={"M"+X(d.a)+" 285V"+Y(d.reduction.simpler)}/>
    {(d.j||d.reduction.original!==null)?<circle className={s.point} cx={X(d.a)} cy={Y(d.reduction.simpler)} r="6"/>:null}
    {!d.j&&d.missing.map(t=><circle key={t} data-hole cx={X(t)} cy={Y(reducedAt(d.i,t).simpler)}
      r={t===d.a?8:5} fill={paper} stroke={copper} strokeWidth="3"/>)}
  </>;
}
function Merge({d}:{d:Trial}){
  return <>
    {[d.second,d.first].map((v,i)=><g key={i} transform={"translate("+(112+i*216)+" 64)"}>
      <text>1</text><path className={s.axis} d="M-48 10H48"/>
      <text y="34">{i?"1 − u":"1 + u"}</text>
      <rect x="-72" y="47" width="144" height="17" fill="none" stroke="currentColor"/>
      <rect data-factor x="-72" y="47" width={72*v} height="17" fill={i?copper:jade}/>
      <text y="89">≈ {waveNumber(v)}</text>
    </g>)}
    <text x="220" y="81">{d.j?"−":"+"}</text>
    <path className={s.axis} d="M220 162V192m-7 -7l7 7 7 -7"/>
    <text x="220" y="225">(1 − u) {d.j?"−":"+"} (1 + u)</text>
    <path className={s.axis} d="M93 235H347"/>
    <text x="220" y="259">(1 + u)(1 − u)</text>
    <text x="220" y="308">{d.sum===null?"Stop at a zero denominator":"u ≈ "+waveNumber(d.u)}</text>
  </>;
}
function Claim({d}:{d:Trial}){
  return <>
    <text x="220" y="60">{claims[d.i][0]}</text>
    {[d.claim.lhs,d.claim.rhs].map((v,i)=><g key={i} transform={"translate(0 "+(114+66*i)+")"}>
      <text x="44" y="6">{i?"Right":"Left"}</text>
      <path className={s.axis} d="M160 -22V22"/>
      <rect data-side x={160+Math.min(0,61*v)} y="-12" width={Math.abs(61*v)} height="24" fill={i?copper:jade}/>
      <text x="389" y="6">{waveNumber(v)}</text>
    </g>)}
    {d.j?<g>
      {Array.from({length:25},(_,k)=>{
        const same=evaluateClaim(d.i,k*15).same;
        return <g key={k} transform={"translate("+(40+15*k)+" 254)"}>
          {same?<circle r="4.5" fill={jade}/>:<path data-fail className={s.span} d="M-4 -4L4 4M-4 4L4 -4"/>}
          {k===d.step&&<circle r="9" fill="none" stroke="currentColor" strokeWidth="2"/>}
        </g>;
      })}
      <text x="220" y="297">● match · × mismatch · every 15°</text>
    </g>:<text x="220" y="278">{d.claim.same?"Match at this angle":"Mismatch at this angle"}</text>}
  </>;
}

export default function P1IdentitiesLab({model,values,change}:ActivityProps<P1IdentitiesModel>){
  const d=identityTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1IdentitiesLabs[model].fields;
  const first=d.squares?j?"Change saved radius":"Change radius":d.divide?i?"Divide by cosine":"Divide by sine":d.holes?"Next formula":d.merge?i?"Use sine":"Use cosine":"Next claim";
  const second=d.squares?j?"Restore radius":"Unit radius":d.divide?j?"Degrees":"Radians":d.holes?j?"Keep exclusions":"Simpler graph":
    d.merge?j?"Add":"Subtract":j?"One test":"Test grid";
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {d.squares?<Squares d={d}/>:d.divide?<Division d={d}/>:d.holes?<Holes d={d}/>:d.merge?<Merge d={d}/>:<Claim d={d}/>}
    </RailPlot>
    <p>{d.squares?j?"Original radius "+i+". Now using radius 1.":"X is horizontal. Y is vertical.":d.divide?"The dashed target is one unit from O.":
      d.holes?"Hollow points are excluded.":d.merge?"Each bar represents a denominator.":"s = sin x · c = cos x"}</p>
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{first}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{second}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={d.tex}/></p>
      <p data-identities-report>{d.report}</p>
    </>}
  </div>;
}
