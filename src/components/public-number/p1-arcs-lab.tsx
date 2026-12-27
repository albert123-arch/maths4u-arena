import type {ActivityProps} from "@/lib/public-activities";
import {arcTrial,p1ArcsLabs,type P1ArcsModel} from "@/lib/public-p1-arcs-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof arcTrial>;
const tau=2*Math.PI;
const at=(r:number,t:number)=>[-r*Math.sin(t),-r*Math.cos(t)].join(" ");
function arc(r:number,t:number){
  const count=Math.max(1,Math.ceil(Math.abs(t)/Math.PI));
  let path="M0 "+(-r);
  for(let k=1;k<=count;k++)path+="A"+r+" "+r+" 0 0 "+(t<0?1:0)+" "+at(r,k*t/count);
  return path;
}
function Mark({r,t}:{r:number;t:number}){
  return <circle cx={-r*Math.sin(t)} cy={-r*Math.cos(t)} fill={copper} stroke={paper} strokeWidth="2" r="5.5"/>;
}
function Sector({r,t,sides=0,divisions=false}:{r:number;t:number;sides?:number;divisions?:boolean}){
  return <>
    <circle className={s.grid} r={r}/>
    {divisions&&Array.from({length:24},(_,k)=><path key={k} className={s.grid}
      d={"M"+at(r*(k%6 ? .9 : 0),k*tau/24)+"L"+at(r+5,k*tau/24)}/>)}
    <path d={arc(r,t)+"L0 0Z"} fill={jade} opacity=".11"/>
    <path d={"M0 0V"+(-r)} className={s.axis}/>
    <path d={"M0 0L"+at(r,t)} className={s.axis}/>
    <path data-arc d={arc(r,t)} fill="none" stroke={copper} strokeWidth="5"/>
    {sides>=1&&<path data-side d={"M"+at(r,t)+"L0 0"} className={s.line}/>}
    {sides===2&&<path data-side d={"M0 0V"+(-r)} className={s.line}/>}
    <circle r="4" fill="currentColor"/><Mark r={r} t={0}/><Mark r={r} t={t}/>
  </>;
}
function Wheel({d}:{d:Trial}){
  const {theta,full}=d;
  const radius=24,start=59,base=282;
  const disc=(r:number,x:number,y:number)=><g transform={"translate("+x+" "+y+")"}>
    <circle r={r} className={s.line}/>
    {Array.from({length:6},(_,n)=><path key={n} className={s.grid} d={"M0 0L"+at(r,n*tau/6-theta)}/>)}
    <path d={"M0 0L"+at(r,Math.PI-theta)} className={s.axis}/>
    <Mark r={r} t={Math.PI-theta}/><circle r="3.5" fill="currentColor"/>
  </g>;
  return <>
    {disc(77,220,123)}
    <path d={"M29 "+base+"H405"} className={s.axis}/>
    <path data-distance d={"M"+start+" "+base+"h"+(theta*radius)} stroke={copper} strokeWidth="5" fill="none"/>
    {[0,1,2].map(n=><path data-revolution={n<=full} key={n} className={s.axis} d={"M"+(start+n*tau*radius)+" 287v9"}/>)}
    {disc(radius,start+theta*radius,base-radius)}
    <text x={start} y="318">Start</text><text x={start+tau*radius} y="318">1 turn</text>
    <text x={start+2*tau*radius} y="318">2 turns</text>
  </>;
}
function Plot({d}:{d:Trial}){
  const {step,i,theta,part,second}=d;
  if(d.wheel)return <Wheel d={d}/>;
  if(d.same)return <>
    {[step,i].map((v,index)=><g key={index} transform={"translate("+(112+216*index)+" 164)"}>
      <Sector r={v*6.2} t={index?second:theta}/>
      <text y="131">r = {v} cm</text>
    </g>)}
  </>;
  if(d.unwrap){
    const r=Math.min(114,225/theta,15*i),angle=theta*(1-part),tape=r*theta*part;
    return <g transform="translate(149 178)">
      <circle className={s.grid} r={r}/>
      <path d={"M0 0V"+(-r)+"M0 0L"+at(r,theta)} className={s.line}/>
      <path className={s.guide} d={arc(r,theta)}/>
      {part<1&&<path data-curved d={arc(r,angle)} stroke={copper} strokeWidth="5" fill="none"/>}
      {part>0&&<path data-tape d={"M0 "+(-r)+"h"+tape} stroke={copper} strokeWidth="5"/>}
      <circle r="4" fill="currentColor"/><Mark r={r} t={angle}/>
      <circle cx={tape} cy={-r} r="5.5" fill={copper} stroke={paper} strokeWidth="2"/>
    </g>;
  }
  return <g transform="translate(220 179)">
    <Sector r={117} t={d.other&&d.j?-theta:theta} sides={d.walk?d.j:0} divisions={d.convert}/>
  </g>;
}
export default function P1ArcsLab({model,values,change}:ActivityProps<P1ArcsModel>){
  const d=arcTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1ArcsLabs[model].fields;
  const action=d.unwrap?j===4?"Rewind":"Pull tape":d.convert?"Swap units":d.other?j?"Minor arc":"Major arc":
    d.walk?j===2?"Arc only":"Add radius":d.same?"Change length":"Change step";
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <Plot d={d}/>
    </RailPlot>
    <p>{d.unwrap?"Highlighted tape · dashed original arc":d.convert?"Each tick is 15°":d.same?"Left and right use the same length scale.":
      d.walk?"Highlighted radii counted so far · "+j:d.other?"The endpoints stay fixed.":"Rotation per step · "+["π/6","1/2","1/4"][j]+" rad"}</p>
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{d.same?"Second radius":"Change radius"}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={d.tex}/></p>
      <p data-arcs-report>{d.report}</p>
    </>}
  </div>;
}
