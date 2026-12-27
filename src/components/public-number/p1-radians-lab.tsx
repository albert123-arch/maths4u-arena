import type {ActivityProps} from "@/lib/public-activities";
import {p1RadiansLabs,radianTrial,type P1RadiansModel} from "@/lib/public-p1-radians-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

const tau=2*Math.PI;
const at=(r:number,t:number)=>[r*Math.cos(t),-r*Math.sin(t)].join(" ");
function arc(r:number,a:number,b:number){
  const parts=Math.max(1,Math.ceil(Math.abs(b-a)/Math.PI));
  let d="M"+at(r,a);
  for(let i=1;i<=parts;i++)d+="A"+r+" "+r+" 0 0 "+(b>a?0:1)+" "+at(r,a+(b-a)*i/parts);
  return d;
}
function Arrow({r,t,clockwise}:{r:number;t:number;clockwise:boolean}){
  return <path fill={copper} transform={"rotate("+(-180*t/Math.PI)+") translate("+r+" 0)"}
    d={"M0 0l-6 "+(clockwise?-11:11)+"h12Z"}/>;
}
function Ruler({d}:{d:ReturnType<typeof radianTrial>}){
  const {i,j,step,theta}=d,unit=8+2*j,r=i*unit;
  const parts=Array.from({length:Math.ceil(theta)},(_,n)=>n);
  return <>
    <g transform="translate(220 143)">
      <circle className={s.grid} r={r}/>
      <path className={s.line} d={"M0 0H"+r}/>
      <path className={s.guide} d={"M0 0L"+at(r,theta)}/>
      {parts.map(n=><path data-bent={n} key={n} d={arc(r,n,Math.min(n+1,theta))}
        fill="none" stroke={n%2?"currentColor":copper} strokeWidth="6"/>)}
      <circle r="4" fill="currentColor"/>
      <circle r="5" cx={r*Math.cos(theta)} cy={-r*Math.sin(theta)} fill={copper} stroke={paper} strokeWidth="2"/>
    </g>
    <text x="95" y="287">Radius</text><text x="95" y="316">Arc</text>
    <path stroke={jade} strokeWidth="6" d={"M159 281h"+r}/>
    {parts.map(n=><path data-straight={n} key={n} stroke={n%2?"currentColor":copper} strokeWidth="6"
      d={"M"+(159+n*r)+" 310h"+Math.min(r,step*unit-n*r)}/>)}
    {Array.from({length:Math.floor(172/r)+1},(_,n)=>
      <path key={n} className={s.axis} d={"M"+(159+n*r)+" 301v18"}/>)}
  </>;
}
function Dial({d}:{d:ReturnType<typeof radianTrial>}){
  const {theta,laps,remainder,slices,compare,other}=d;
  const divisions=slices?d.i:d.same?2*d.i:24;
  const r=111-laps*12;
  return <g transform="translate(220 178)">
    <circle r="111" className={s.grid}/>
    <path className={s.grid} d="M-118 0H118M0 -118V118"/>
    {Array.from({length:divisions},(_,n)=>{
      const t=tau*n/divisions;
      return <path key={n} className={s.grid} d={"M"+at(slices?0:101,t)+"L"+at(117,t)}/>;
    })}
    <path className={s.axis} d="M0 0H117"/>
    {compare&&<>
      <path data-alternative className={s.guide} d={arc(65,0,other)+"L0 0"}/>
      <circle r="5" cx={65*Math.cos(other)} cy={-65*Math.sin(other)} fill={paper} stroke="currentColor" strokeWidth="2"/>
    </>}
    {Array.from({length:laps},(_,n)=><g key={n}>
      <circle data-lap={n} r={111-n*12} fill="none" stroke={copper} strokeWidth="2.5"/>
      <Arrow r={111-n*12} t={Math.PI/2} clockwise={theta<0}/>
    </g>)}
    {remainder!==0&&<>
      <path data-remainder d={arc(r,0,remainder)} stroke={copper} strokeWidth="5" fill="none"/>
      {Math.abs(remainder)>.17&&<Arrow r={r} t={.8*remainder} clockwise={theta<0}/>}
    </>}
    <path className={s.line} d={"M0 0L"+at(117,theta)}/>
    <circle data-ray r="6" cx={117*Math.cos(theta)} cy={-117*Math.sin(theta)} fill={jade} stroke={paper} strokeWidth="2"/>
    <circle r="4" fill="currentColor"/>
    <text x="151" y="6">0°</text><text x="0" y="-128">90°</text>
    <text x="-158" y="6">180°</text><text x="0" y="145">270°</text>
  </g>;
}
export default function P1RadiansLab({model,values,change}:ActivityProps<P1RadiansModel>){
  const d=radianTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1RadiansLabs[model].fields;
  const labels=d.bend?["Change radius","Scale both"]:d.slices?["Change divisions","Reverse direction"]:
    d.dial?["Change step","Swap units"]:d.compare?["Change divisor","Swap settings"]:["Change denominator","Change interval"];
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {d.bend?<Ruler d={d}/>:<Dial d={d}/>}
    </RailPlot>
    <p>{d.bend?"Each interval on the ruler is one radius.":d.compare?"Dashed arc and hollow tip show the other unit.":
      d.same?j?"Target interval (−π, π]":"Target interval [0, 2π)":"Each full ring shows one complete turn."}</p>
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{labels[0]}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{labels[1]}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={d.tex}/></p>
      <p data-radians-report>{d.report}</p>
    </>}
  </div>;
}
