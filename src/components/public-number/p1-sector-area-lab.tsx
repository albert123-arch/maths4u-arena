import type {ActivityProps} from "@/lib/public-activities";
import {areaTrial,circularArc,circularPoint,p1SectorAreaLabs,type P1SectorAreaModel} from "@/lib/public-p1-sector-area-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof areaTrial>;
const rim=(r:number,t:number)=>circularArc(r,0,t)+"L0 0Z";
const radial=(r:number,t:number)=>"M0 0L"+circularPoint(r,t).join(" ");
function Sector({r,t}:{r:number;t:number}){
  return <>
    <circle className={s.grid} r={r}/>
    <path data-sector d={rim(r,t)} fill={jade} fillOpacity=".19" stroke={jade} strokeWidth="3"/>
    <path d={circularArc(r,0,t)} stroke={copper} strokeWidth="4" fill="none"/>
    <circle r="3.6" fill="currentColor"/>
  </>;
}
function Compare({d}:{d:Trial}){
  const {step,i,j,budget,theta,partner,mate,valid}=d;
  const radii=budget?[step,mate]:[i,i*j],unit=92/Math.max(...radii);
  return <>{radii.map((r,k)=>{
    const angle=budget&&k?partner:theta;
    const ok=!budget||(k?mate>0&&partner<2*Math.PI:valid);
    return <g key={k} transform={"translate("+(112+k*216)+" 162)"}>
      {ok?<Sector r={unit*r} t={angle}/>:<text y="5">No sector</text>}
      <text y="131">{r>0?"r = "+r+" cm":"No positive radius"}</text>
    </g>;
  })}</>;
}
function Budget({d}:{d:Trial}){
  const {step,i,mate,valid,paired}=d;
  const X=(r:number)=>58+330*r/Math.max(i,step),Y=(r:number)=>281-195*4*r*(i-r)/(i*i);
  const lo=i/(Math.PI+1);
  const curve=(u:number,v:number)=>"M"+X(u)+" "+Y(u)+"Q"+X((u+v)/2)+" "+(2*Y((u+v)/2)-(Y(u)+Y(v))/2)+" "+X(v)+" "+Y(v);
  return <>
    <path className={s.axis} d="M58 66V281H396"/>
    <text x="58" y="53">Area</text><text x="220" y="319">Radius in cm</text>
    <path className={s.guide} d={curve(0,lo)}/>
    <path data-feasible className={s.line} d={curve(lo,i)}/>
    {[lo,i].map(x=><circle key={x} cx={X(x)} cy={Y(x)} r="5" fill={paper} stroke={jade} strokeWidth="2"/>)}
    <path d={"M"+X(i/2)+" 87V281"} className={s.grid}/>
    <text x={X(i/2)} y="71">{i*i/4} cm²</text>
    <text x={X(i/2)} y="300">{i/2}</text><text x={X(i)} y="300">{i}</text>
    {paired&&<circle data-partner className={s.partner} cx={X(mate)} cy={Y(mate)} r="6"/>}
    {valid?<g>
      <path className={s.guide} d={"M58 "+Y(step)+"H"+X(step)+"V281"}/>
      <circle data-fit className={s.point} cx={X(step)} cy={Y(step)} r="6"/>
    </g>:<path data-excluded className={s.axis} d={"M"+X(step)+" 281m-5 -5l10 10m-10 0l10 -10"}/>}
  </>;
}
function Plot({d}:{d:Trial}){
  if(d.budget&&d.j)return <Budget d={d}/>;
  if(d.scale||d.budget)return <Compare d={d}/>;
  const r=d.recover?d.radius*8:117;
  return <g transform="translate(220 178)">
    <Sector r={r} t={d.theta}/>
    {d.fraction&&Array.from({length:24},(_,k)=><path key={k} className={s.grid} d={radial(r,k*Math.PI/12)}/>)}
    {d.product&&Array.from({length:d.pieces},(_,k)=><path key={k} data-piece
      d={radial(r,k*d.theta/d.pieces)+"L"+circularPoint(r,(k+1)*d.theta/d.pieces).join(" ")+"Z"}
      fill={k%2?copper:jade} fillOpacity=".22" stroke="currentColor" strokeWidth={d.pieces>12 ? .7 : 1.5}/>)}
    {d.recover&&d.j===1&&<path data-target className={s.guide} d={rim(d.goal*8,d.theta)}/>}
  </g>;
}
export default function P1SectorAreaLab({model,values,change}:ActivityProps<P1SectorAreaModel>){
  const d=areaTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1SectorAreaLabs[model].fields;
  const action=d.fraction?"Swap units":d.scale?"Change factor":d.product?j===5?"Two pieces":"Double pieces":
    d.recover?j?"Hide target":"Show target":j?"Both sectors":"Area graph";
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <Plot d={d}/>
    </RailPlot>
    <p>{d.fraction?"Each slice is 15°":d.product?"Triangle edges are chords.":d.recover?"Trial radius "+step+" cm":
      d.budget&&j?"Solid curve · possible sectors":"Both drawings use the same scale."}</p>
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{d.budget?"Change perimeter":d.recover?"Next problem":"Change radius"}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={d.tex}/></p>
      <p data-sector-area-report>{d.report}</p>
    </>}
  </div>;
}
