import type {ActivityProps} from "@/lib/public-activities";
import {mirrorTrial,p1MirrorsLabs,type P1MirrorsModel} from "@/lib/public-p1-mirrors-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof mirrorTrial>;
const X=(x:number)=>130+20*x,Y=(y:number)=>130-20*y;
function Curve({d,flip}:{d:Trial;flip:boolean}){
  const g=d.graph,ink=flip?copper:jade;
  if(!g)return null;
  const xy=(x:number,y:number)=>flip?[X(y),Y(x)]:[X(x),Y(y)];
  const path=(a:number,b:number)=>Array.from({length:241},(_,i)=>{
    const x=a+i*(b-a)/240;
    return (i?"L":"M")+xy(x,g.f(x)).join(" ");
  }).join("");
  const u=g.gap&&X(g.gap[flip?1:0]),v=g.gap&&Y(g.gap[flip?0:1]);
  return <g data-curve={flip?"reflection":"source"}>
    {u!==undefined&&v!==undefined&&<path data-poles d={"M"+u+" 0V260M0 "+v+"H260"} stroke={ink}
      fill="none" strokeWidth="1.8" strokeDasharray={flip?"3 4":"8 5"} opacity=".78"/>}
    {g.spans.map(([lo,hi],i)=><path key={i} d={path(lo,hi)} stroke={ink}
      strokeWidth="3" strokeDasharray={flip?"9 4":undefined} fill="none"/>)}
    {g.ends.map(({x,closed},i)=>{
      const [a,b]=xy(x,g.f(x));
      return <circle key={i} data-boundary={closed?"closed":"open"} cx={a} cy={b} r="5"
        stroke={ink} strokeWidth="2.5" fill={closed?ink:paper}/>;
    })}
  </g>;
}

function MirrorGrid({d}:{d:Trial}){
  const {x,y,midpoint,layer,closed}=d;
  return <>
    <svg x="90" y="55" width="260" height="260" viewBox="0 0 260 260" overflow="hidden">
      {Array.from({length:13},(_,i)=><path className={s.grid} key={i} d={"M"+X(i-6)+" 0V260M0 "+Y(i-6)+"H260"}/>)}
      <path d="M0 130H259l-6 -5m6 5l-6 5M130 260V1l-5 6m5 -6l5 6" className={s.axis}/>
      <path data-mirror className={s.guide} d="M0 260L260 0"/>
      <Curve d={d} flip={false}/>
      {layer>0&&<Curve d={d} flip/>}
      {layer===2&&y!==null&&midpoint!==null&&x!==y&&<>
        <path data-join className={s.axis} d={"M"+X(x)+" "+Y(y)+"L"+X(y)+" "+Y(x)}/>
        <circle data-midpoint className={s.dot} cx={X(midpoint)} cy={Y(midpoint)} r="5"/>
      </>}
      {y!==null&&<>
        <circle data-source cx={X(x)} cy={Y(y)} r="6" stroke={jade} strokeWidth="3" fill={closed?jade:paper}/>
        {layer>0&&<circle data-image cx={X(y)} cy={Y(x)} r={x===y?10:6}
          stroke={copper} strokeWidth="3" fill={x===y?"none":closed?copper:paper}/>}
      </>}
    </svg>
    <text x="220" y="47">y</text><text x="369" y="191">x</text>
    <text x="390" y="60">y = x</text>
    <text x="69" y="91">5</text><text x="69" y="291">−5</text>
    <text x="120" y="328">−5</text><text x="320" y="328">5</text>
  </>;
}

export default function P1MirrorsLab({model,values,change}:ActivityProps<P1MirrorsModel>){
  const d=mirrorTrial(model,values),{graph,step,index,layer,view}=d;
  const [[,lo,hi],[,a,b]]=p1MirrorsLabs[model].fields;
  const title=graph?graph.domain:"Each square is one unit";
  const caption=layer&&d.y!==null?d.source+" → "+d.image:d.source;
  return <div className={s.lab}>
    {graph&&<p><LessonFormula tex={"f(x)="+graph.tex}/></p>}
    <RailPlot title={title} desc={title+". Mirror line y = x. "+caption} caption={caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      <MirrorGrid d={d}/>
    </RailPlot>
    <p><span style={{color:jade}}>● Original</span>{layer>0&&<span style={{color:copper}}>
      {" · ◌ "}{graph?(graph.one?"Inverse":"Reflected relation"):"Reflection"}</span>}</p>
    <div>
      {["Original only","Reflect","Join"].map((title,i)=>
        <button type="button" key={title} aria-pressed={layer===i} onClick={()=>change(2,i)}>{title}</button>)}
      <button type="button" onClick={()=>change(1,index===b?a:index+1)}>{graph?"Next rule":"Move up"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<p data-mirrors-report>{d.report}</p>}
  </div>;
}
