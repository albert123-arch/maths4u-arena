import type {ActivityProps} from "@/lib/public-activities";
import {quadratic,arch,tidy,shapes,type ParabolaModel} from "@/lib/public-parabola-tools";
import {CurvePlane,ticks,tracePath} from "./curve-plane";
import s from "./curve-plane.module.css";

type Props=ActivityProps<ParabolaModel>;
function Toggle({values:v,change,children}:Props&{children:string}){
  const i=v.length-1;
  return <button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{children}</button>;
}
function Arch(props:Props){
  const {values:v,change}=props,[half,peak,,level,show]=v,p=arch(v);
  const label="Distance "+tidy(p.x)+" m · height "+tidy(p.y)+" m";
  return <div className={s.lab}>
    <p>Span {p.span} m · peak {peak} m</p>
    <CurvePlane xs={ticks(0,p.span)} ys={ticks(0,Math.max(peak,level))} vertical="h"
      label={"Arch over "+p.span+" m, peak at "+half+" m. "+label+". Level "+level+" m."}>
      {({x,y})=><>
        <path className={s.line} d={tracePath(0,p.span,x,y,p.at)}/>
        <line className={s.guide} x1={x(p.x)} x2={x(p.x)} y1={y(0)} y2={y(p.y)}/>
        <line className={s.guide} x1={x(0)} x2={x(p.span)} y1={y(level)} y2={y(level)}/>
        {!!show&&p.radius!==null&&<>
          <line x1={x(half-p.radius)} x2={x(half+p.radius)} y1={y(level)} y2={y(level)} className={s.span}/>
          {[-1,1].map(sign=><circle key={sign} cx={x(half+sign*p.radius!)} cy={y(level)} r="6" className={s.dot}/>)}
        </>}
        <circle cx={x(p.x)} cy={y(p.y)} r="7" className={s.point}/>
      </>}
    </CurvePlane>
    <p aria-live="polite">{label}</p>
    <button type="button" onClick={()=>change(2,50)}>At centre</button>
    <button type="button" onClick={()=>change(2,100-v[2])}>Other side</button>
    <Toggle {...props}>Show width</Toggle>
    {!!show&&<p aria-live="polite">{p.width===null?"No opening at this height":"Width at "+level+" m ≈ "+tidy(p.width)+" m"}</p>}
  </div>;
}

export default function ParabolaLab(props:Props){
  const {model,values:v,change}=props;
  if(model==="paArch")return <Arch {...props}/>;
  const {h,k,a,x:t,y:u,at,formula,mirror,table}=quadratic(model,v);
  const show=!!v.at(-1),reflect=model==="paMirror"&&show,compare=model==="paShape"&&show;
  const match=model==="paMatch",roots=model==="paRoots",tabulate=model==="paTable";
  const marked=roots&&show?v.slice(0,2):[];
  const xs=ticks(Math.min(0,h-3,t,...marked,reflect?mirror:t),Math.max(0,h+3,t,...marked,reflect?mirror:t));
  const heights=[0,k,u,at(h+3),compare?9:0];
  const ys=ticks(Math.min(...heights)-1,Math.max(...heights)+1);
  const title=match&&!show?"Graph "+"ABCDE"[v[0]-1]:"y = "+formula;
  const trace="Trace ("+t+", "+u+")";
  return <div className={s.lab}>
    <p>{title}</p>
    {match&&shapes.map((_,i)=><button type="button" aria-pressed={v[0]===i+1} key={i} onClick={()=>change(0,i+1)}>{"ABCDE"[i]}</button>)}
    <CurvePlane xs={xs} ys={ys} label={title+". "+(a===0?"Horizontal line":(a>0?"Minimum":"Maximum")+" at ("+h+", "+k+")")+". "+trace}>
      {({x,y,lo,hi})=><>
        {compare&&<path className={s.other} d={tracePath(lo,hi,x,y,z=>z*z)}/>}
        {model==="paMirror"&&<line x1={x(h)} x2={x(h)} y1="26" y2="296" className={s.guide}/>}
        {(!tabulate||show)&&<path className={s.line} d={tracePath(lo,hi,x,y,at)}/>}
        {tabulate&&table.map(([tx,ty])=><circle key={tx} cx={x(tx)} cy={y(ty)} r="5" className={s.dot}/>)}
        {marked.map((r,i)=><circle key={i} cx={x(r)} cy={y(0)} r="6" className={s.dot}/>)}
        <path d={"M"+x(t)+" "+y(0)+"V"+y(u)+"H"+x(reflect?mirror:0)} className={s.guide}/>
        {reflect&&<circle cx={x(mirror)} cy={y(u)} r="7" className={s.partner}/>}
        <circle cx={x(t)} cy={y(u)} r="7" className={s.point}/>
      </>}
    </CurvePlane>
    <p aria-live="polite">{trace}{reflect?" · partner ("+mirror+", "+u+")":""}</p>
    {!match&&<button type="button" onClick={()=>change(3,h)}>At centre</button>}
    {model==="paShape"&&<button type="button" onClick={()=>change(2,-a||1)}>Reverse opening</button>}
    {roots&&<button type="button" onClick={()=>change(1,v[0])}>Bring roots together</button>}
    <Toggle {...props}>{tabulate?"Draw curve":match?"Reveal rule":roots?"Mark roots":model==="paMirror"?"Show reflection":"Compare with square"}</Toggle>
    {compare&&<p>Dashed curve · y = x²</p>}
    {a===0&&<p>For a = 0 the graph is a horizontal line.</p>}
    {tabulate&&<table>
      <caption>Trace a row</caption>
      <thead><tr><th scope="col">x</th><th scope="col">y</th></tr></thead>
      <tbody>{table.map(([tx,ty])=><tr key={tx}>
        <th scope="row"><button type="button" onClick={()=>change(3,tx)} aria-pressed={tx===t}>{tx}</button></th><td>{ty}</td>
      </tr>)}</tbody>
    </table>}
  </div>;
}
