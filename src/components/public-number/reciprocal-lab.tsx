import type {ActivityProps} from "@/lib/public-activities";
import {reciprocal,travel,reading,ruleText,branchIntervals,type ReciprocalModel} from "@/lib/public-reciprocal-tools";
import {CurvePlane,ticks,tracePath} from "./curve-plane";
import s from "./curve-plane.module.css";

type Props=ActivityProps<ReciprocalModel>;
const rows=[-6,-4,-2,-1,-0.5,0,0.5,1,2,4,6];
function Toggle({values,change,index,children}:Props&{index:number;children:string}){
  return <button type="button" aria-pressed={!!values[index]} onClick={()=>change(index,1-values[index])}>{children}</button>;
}
function Drive(props:Props){
  const {values:v,change}=props,[distance,speed,other,show]=v,p=travel(v);
  const text=speed+" km/h · "+reading(p.hours)+" h",extra=other+" km/h · "+reading(p.alternative)+" h";
  return <div className={s.lab}>
    <p>{distance} km · speed v (km/h) and time t (hours)</p>
    <CurvePlane xs={ticks(0,120)} ys={ticks(0,Math.max(distance/40,p.hours,show?p.alternative:0))} horizontal="v" vertical="t"
      label={"Journey of "+distance+" km. "+text+(show?". "+extra:"")}>
      {({x,y})=><>
        <path className={s.line} d={tracePath(1,120,x,y,t=>distance/t)}/>
        {(show?[speed,other]:[speed]).map((n,i)=><g key={i}>
          <path className={s.guide} d={"M"+x(n)+" "+y(0)+"V"+y(distance/n)+"H"+x(0)}/>
          <circle cx={x(n)} cy={y(distance/n)} r="7" className={i?s.partner:s.point}/>
        </g>)}
      </>}
    </CurvePlane>
    <p aria-live="polite">{text}{!!show&&<><br/>{extra}</>}</p>
    <button type="button" onClick={()=>change(1,2*speed)} disabled={speed>60}>Double speed</button>
    <Toggle {...props} index={3}>Compare times</Toggle>
  </div>;
}

export default function ReciprocalLab(props:Props){
  const {model,values:v,change}=props;
  if(model==="hyDrive")return <Drive {...props}/>;
  const [a,t,third,show]=v,square=model==="hyCompare",table=model==="hyTable";
  const b=square?0:third,compare=square&&!!third,asymptotes=model==="hyTrace"&&!!show&&a!==0;
  const f=(x:number)=>reciprocal(a,x,square,b),u=f(t);
  const rule=ruleText(a,square,b),text=u===null?"x = 0 is excluded":"Trace ("+t+", "+reading(u)+")";
  const half=Math.max(4,Math.abs(a)*(table?2:1),Math.abs((u??b)-b),compare&&t!==0?Math.abs(a/t):0);
  const ys=ticks(Math.min(b-half,0),Math.max(b+half,0));
  return <div className={s.lab}>
    <p>{rule} · x ≠ 0</p>
    <CurvePlane xs={ticks(-8,8,8)} ys={ys} label={rule+". "+text+(a===0?". One missing point":". Two separate branches")}>
      {({x,y})=><>
        {asymptotes&&<path className={s.other} d={"M"+x(0)+" 26V296 M60 "+y(b)+"H404"}/>}
        {branchIntervals().map(([start,end])=><g key={start}>
          {compare&&<path className={s.other} d={tracePath(start,end,x,y,n=>a/n)}/>}
          {(!table||show)&&<path className={s.line} d={tracePath(start,end,x,y,n=>f(n)!)}/>}
        </g>)}
        {table&&rows.filter(n=>n!==0).map(n=><circle key={n} cx={x(n)} cy={y(f(n)!)} r="5" className={s.dot}/>)}
        {u!==null&&<>
          <path className={s.guide} d={"M"+x(t)+" "+y(0)+"V"+y(u)+"H"+x(0)}/>
          {compare&&<circle cx={x(t)} cy={y(a/t)} r="6" className={s.dot}/>}
          <circle cx={x(t)} cy={y(u)} r="7" className={s.point}/>
        </>}
        {a===0&&<circle cx={x(0)} cy={y(b)} r="5" fill="var(--page)" stroke="currentColor" strokeWidth="2"/>}
      </>}
    </CurvePlane>
    <p aria-live="polite">{text}{compare&&t!==0?" · dashed y = "+reading(a/t):""}</p>
    <button type="button" disabled={!t} onClick={()=>change(1,-t)}>Opposite input</button>
    <button type="button" onClick={()=>change(1,0)}>Try zero</button>
    <button type="button" onClick={()=>change(0,-a||1)}>Reverse sign</button>
    {square&&<Toggle {...props} index={2}>Compare with a / x</Toggle>}
    <Toggle {...props} index={3}>{square?"Show table":table?"Draw branches":"Show asymptotes"}</Toggle>
    {asymptotes&&<p>Dashed lines · x = 0 and y = {b}</p>}
    {!a&&<p>There is a hole at (0, {b}).</p>}
    {(table||square&&!!show)&&<table>
      <caption>Choose an input to trace</caption><thead><tr><th scope="col">x</th><th scope="col">y</th></tr></thead>
      <tbody>{rows.map(n=><tr key={n}>
        <th scope="row"><button type="button" aria-pressed={n===t} onClick={()=>change(1,n)}>{n}</button></th>
        <td>{n===0?"No value":reading(f(n)!)}</td>
      </tr>)}</tbody>
    </table>}
  </div>;
}
