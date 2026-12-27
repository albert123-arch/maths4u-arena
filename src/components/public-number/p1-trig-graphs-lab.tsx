import type {ActivityProps} from "@/lib/public-activities";
import {graphTrial,p1TrigGraphsLabs,type P1TrigGraphsModel} from "@/lib/public-p1-trig-graphs-tools";
import {waveAngle,waveTrace,type WavePoint} from "@/lib/public-am-amplitude-period-tools";
import {toRadians} from "@/lib/public-am-radians-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof graphTrial>;
function Trace({d}:{d:Trial}){
  const r=65,t=toRadians(d.probe),x=r*Math.cos(t),y=-r*Math.sin(t),z=d.fn?-x:y;
  const X=(a:number)=>188+.6*a;
  const points=(end:number)=>d.lines[0].filter(([a])=>a<=end).map(([a,b])=>X(a)+","+(-r*b)).join(" ");
  return <g transform="translate(0 170)">
    <circle className={s.grid} cx="85" r={r}/>
    <path className={s.axis} d="M10 0H160M85 -75V75M188 -90V90M188 0H411"/>
    <path className={s.axis} d={"M85 0l"+x+" "+y}/>
    <path className={s.guide} d={d.fn?"M"+(85+x)+" "+y+"V0":"M"+(85+x)+" "+y+"H85"}/>
    <path className={s.span} d={d.fn?"M85 0h"+x:"M85 0v"+y}/>
    <circle className={s.partner} cx={85+x} cy={y} r="5"/>
    <text x="85" y="122">{d.fn?"cosine":"sine"}</text>
    {[-1,1].map(k=><g key={k}>
      <path d={"M188 "+(-r*k)+"H404"} className={s.grid}/>
      <text x="172" y={-r*k+5}>{k}</text>
    </g>)}
    {[0,90,180,270,360].map(a=><g key={a}>
      <path d={"M"+X(a)+" -90V90"} className={s.grid}/>
      <text x={X(a)} y="122">{waveAngle(a,d.rad)}</text>
    </g>)}
    <polyline className={s.grid} points={points(360)}/>
    <polyline className={s.line} points={points(d.probe)}/>
    <path className={s.guide} d={"M188 "+z+"H"+X(d.probe)+"V0"}/>
    <circle data-traced className={s.point} cx={X(d.probe)} cy={z} r="5.5"/>
  </g>;
}

function Plot({d}:{d:Trial}){
  const X=(x:number)=>48+x-d.lo,Y=(y:number)=>d.daily?278-17*y:172-101*y/d.limit;
  const points=(line:WavePoint[])=>line.map(([x,y])=>X(x).toFixed(2)+","+Y(y).toFixed(2)).join(" ");
  const ticks=d.height?[-6,-3,0,3,6]:d.daily?[0,3,6,9,12]:d.fn===2?[-4,-2,0,2,4]:[-1,0,1];
  return <>
    {d.rate&&d.T<=360&&<rect data-cycle x={X(0)} y="70" width={d.T} height="204" fill={jade} fillOpacity=".12"/>}
    {ticks.map(y=><g key={y}>
      <path d={"M48 "+Y(y)+"H408"} className={y?s.grid:s.axis}/>
      <text x="26" y={Y(y)+6}>{y}</text>
    </g>)}
    {Array.from({length:5},(_,k)=>d.lo+90*k).map(x=><g key={x}>
      <path d={"M"+X(x)+" 66V278"} className={x?s.grid:s.axis}/>
      <text x={X(x)} y="305">{d.daily?x/15+" h":waveAngle(x,d.rad)}</text>
    </g>)}
    {(d.height||d.daily)&&<>
      <path data-midline className={s.guide} d={"M48 "+Y(d.d)+"H408"}/>
      <path className={s.span} d={"M145 "+Y(d.min)+"H133m6 0V"+Y(d.max)+"m-6 0h12"}/>
    </>}
    {d.phase&&<polyline className={s.guide} points={points(waveTrace(d.fn,1,d.b,0,d.lo,d.hi,d.limit)[0])}/>}
    {d.poles.map(x=><path data-pole key={x} d={"M"+X(x)+" 62V278"} className={s.other}/>)}
    {d.lines.map((line,n)=><polyline data-curve key={n} className={s.line} points={points(line)}/>)}
    {(d.phase||d.daily||d.gap)&&(d.value===null?
      <path data-gap className={s.span} d={"M"+(X(d.probe)-6)+" 43l12 12m-12 0l12 -12"}/>:
      <g data-marker>
        <path d={"M"+X(d.probe)+" 278V"+Y(d.value)} className={s.guide}/>
        <circle className={s.point} cx={X(d.probe)} cy={Y(d.value)} r="6"/>
      </g>)}
  </>;
}
export default function P1TrigGraphsLab({model,values,change}:ActivityProps<P1TrigGraphsModel>){
  const d=graphTrial(model,values),{step,i,j,view}=d;
  const [[,lo,hi],[,a,b],[,c,e]]=p1TrigGraphsLabs[model].fields;
  const first=d.trace?i?"Trace sine":"Trace cosine":d.height?"Move midline":d.rate?"Change function":d.daily?"Change depth":"Change multiplier";
  const second=d.trace||d.rate?j?"Degrees":"Radians":d.height||d.phase?j?"Use sine":"Use cosine":d.gap?"Change offset":"Change cycles";
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+". "+d.caption+". "+d.report} caption={d.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {d.trace?<Trace d={d}/>:<Plot d={d}/>}
    </RailPlot>
    <p>{d.trace?"Turn in steps of 15°.":d.height?"Dashed line through the middle.":d.rate?"Multiplier "+d.b+" inside the function.":
      d.phase?"Dashed curve before the shift.":d.gap?"x = "+d.probe+"° · dashed asymptotes":"Depth in metres against time."}</p>
    <div>
      <button type="button" onClick={()=>change(1,i===b?a:i+1)}>{first}</button>
      <button type="button" onClick={()=>change(2,j===e?c:j+1)}>{second}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={d.tex}/></p>
      <p data-trig-graphs-report>{d.report}</p>
    </>}
  </div>;
}
