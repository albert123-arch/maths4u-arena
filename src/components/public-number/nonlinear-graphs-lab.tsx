import type {ActivityProps} from "@/lib/public-activities";
import {cooling,cubic,exponential,families,nonlinearLabs,powers,probe,segments,valid,type NonlinearModel} from "@/lib/public-nonlinear-graphs-tools";
import {reading} from "@/lib/public-reciprocal-tools";
import {CurvePlane,ticks,tracePath} from "./curve-plane";
import s from "./curve-plane.module.css";

type Props=ActivityProps<NonlinearModel>;
function Toggle({values:v,change,index=v.length-1,children}:Props&{index?:number;children:string}){
  return <button type="button" aria-pressed={!!v[index]} onClick={()=>change(index,1-v[index])}>{children}</button>;
}
function Family(props:Props){
  const {values:[n,t,show],model,change}=props,quiz=model==="nlFamily",rule=(quiz?families:powers)[n-1];
  const zoom=!!show&&!quiz,positive=rule.domain==="positive"||rule.domain==="nonnegative",value=probe(rule,t);
  const xs=zoom?ticks(positive?0:-1,1):ticks(positive?0:quiz?-4:-6,quiz?4:6,8);
  const ys=!zoom?ticks(-8,8,8):n===1?ticks(-0.5,1.5):positive?ticks(0,6):ticks(-15,15);
  const title=quiz&&!show?"Graph "+"ABCDEF"[n-1]:"y = "+rule.name;
  return <>
    {quiz&&families.map((_,i)=><button type="button" key={i} aria-pressed={n===i+1} onClick={()=>change(0,i+1)}>{"ABCDEF"[i]}</button>)}
    <p>{title}</p>
    <CurvePlane xs={xs} ys={ys} label={title+" · "+value}>
      {({x,y,lo,hi})=><>
        {segments(rule,lo,hi).map(([start,end])=><path key={start} className={s.line} d={tracePath(start,end,x,y,rule.at)}/>)}
        {valid(rule,t)&&<circle cx={x(t)} cy={y(rule.at(t))} r="7" className={s.point}/>}
      </>}
    </CurvePlane>
    <p aria-live="polite">{value}{valid(rule,t)&&(t<xs[0]||t>xs.at(-1)!||rule.at(t)<ys[0]||rule.at(t)>ys.at(-1)!)?" · outside this window":""}</p>
    <button type="button" onClick={()=>change(1,0)}>At zero</button>
    <button type="button" onClick={()=>change(1,t+0.25)} disabled={t>=(quiz?4:6)}>Forward 0.25</button>
    <Toggle {...props}>{quiz?"Reveal rule":"Magnify near zero"}</Toggle>
  </>;
}
function Cubic(props:Props){
  const {model,values:v,change}=props,pair=model==="nlPair";
  const [,c,t,level,zoom,show]=pair?[-2,0,v[0],0,0,v[1]]:v;
  const p=cubic(pair?[-2,0,t,0]:v),points=pair?[-1,0,2]:p.roots;
  const ys=zoom?ticks(c-3,c+3):ticks(-16,16,8),xs=zoom?ticks(-2,2,8):ticks(-4,4,8);
  const label="y = "+p.rule+" and y = "+(pair?"x²":level);
  const readingText="x = "+t+" · cubic "+reading(p.y)+(pair?" · square "+reading(t*t):"");
  return <>
    <p>{label}</p>
    <CurvePlane xs={xs} ys={ys} label={label+". "+readingText}>
      {({x,y,lo,hi})=><>
        <path className={s.line} d={tracePath(lo,hi,x,y,p.at)}/>
        <path className={s.other} d={tracePath(lo,hi,x,y,n=>pair?n*n:level)}/>
        <path d={"M"+x(t)+" 26V296"} className={s.guide}/>
        {pair&&<circle cx={x(t)} cy={y(t*t)} r="6" className={s.dot}/>}
        <circle cx={x(t)} cy={y(p.y)} r="7" className={s.point}/>
        {!!show&&points.map(n=><circle key={n} cx={x(n)} cy={y(p.at(n))} r="6" className={s.dot}/>)}
      </>}
    </CurvePlane>
    <p aria-live="polite">{readingText}</p>
    <button type="button" onClick={()=>change(pair?0:2,t-0.25)} disabled={t<=-4}>Back 0.25</button>
    <button type="button" onClick={()=>change(pair?0:2,t+0.25)} disabled={t>=4}>Forward 0.25</button>
    {!pair&&<Toggle {...props} index={4}>Zoom near turns</Toggle>}
    <Toggle {...props}>Mark meetings</Toggle>
    {!!zoom&&<p>Zoomed view · some points may lie outside the window.</p>}
    {!!show&&<p aria-live="polite">{nonlinearLabs[model].result(v)}</p>}
  </>;
}
function Exponential(props:Props){
  const {values:v,change}=props,[scale,base,shift,reverse,t,guide]=v,p=exponential(v);
  const extent=Math.max(5,Math.abs(p.y-shift),Math.abs(scale)*2);
  const ys=ticks(Math.min(0,shift-(scale<0?extent:1)),Math.max(0,shift+(scale>0?extent:1)));
  const title="y = "+scale+" × "+base+(reverse?"⁻ˣ":"ˣ")+(shift<0?" − ":" + ")+Math.abs(shift);
  return <>
    <p>{title}</p>
    <CurvePlane xs={ticks(-4,4,8)} ys={ys} label={title+". At "+t+" the height is "+reading(p.y)}>
      {({x,y,lo,hi})=><>
        {!!guide&&<path d={"M60 "+y(shift)+"H404"} className={s.other}/>}
        <path className={s.line} d={tracePath(lo,hi,x,y,p.at)}/>
        <circle cx={x(t)} cy={y(p.y)} r="7" className={s.point}/>
      </>}
    </CurvePlane>
    <p aria-live="polite">Trace ({t}, {reading(p.y)}){!!guide&&" · guide y = "+shift}</p>
    <button type="button" onClick={()=>change(0,-scale||1)}>Reverse multiplier</button>
    <Toggle {...props} index={3}>Reverse x</Toggle>
    <Toggle {...props}>Show guide</Toggle>
  </>;
}
function Cooling(props:Props){
  const {values:v,change}=props,[base,rise,step,time,show]=v,p=cooling(v);
  const label=time+" min · "+reading(p.y)+" °C";
  return <>
    <p>Temperature (°C) against time (min)</p>
    <CurvePlane xs={ticks(0,40,8)} ys={ticks(base-5,base+rise)} horizontal="t" vertical="T" label={"Cooling from "+(base+rise)+" °C. "+label}>
      {({x,y})=><>
        <path className={s.line} d={tracePath(0,40,x,y,p.at)}/>
        <path className={s.other} d={"M60 "+y(base)+"H404"}/>
        {!!show&&Array.from({length:Math.floor(40/step)},(_,i)=>(i+1)*step).map(n=>
          <circle key={n} className={s.dot} cx={x(n)} cy={y(p.at(n))} r="4"/>)}
        <circle className={s.point} cx={x(time)} cy={y(p.y)} r="7"/>
      </>}
    </CurvePlane>
    <p aria-live="polite">{label}</p>
    <button type="button" onClick={()=>change(3,time+step)} disabled={time+step>40}>One interval later</button>
    <Toggle {...props}>Mark halvings</Toggle>
  </>;
}
export default function NonlinearLab(props:Props){
  const {model}=props;
  const View=model==="nlExp"?Exponential:model==="nlCool"?Cooling:model==="nlFamily"||model==="nlPowers"?Family:Cubic;
  return <div className={s.lab}><View {...props}/></div>;
}
