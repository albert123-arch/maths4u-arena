import type {ActivityProps} from "@/lib/public-activities";
import {foldedLine,modulusCuts,type AmLinearModulusModel} from "@/lib/public-am-linear-modulus-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

function scale(values:number[]){
  const lo=Math.min(-2,...values),hi=Math.max(2,...values),gap=(hi-lo)*0.1;
  return ticks(lo-gap,hi+gap,5);
}
const corner=(a:number,b:number)=>a?[-b/a]:[];

export default function AmLinearModulusLab({model,values,change}:ActivityProps<AmLinearModulusModel>){
  const modes=(labels:string[])=><div>{labels.map((label,i)=>
    <button type="button" key={label} aria-pressed={i===values.at(-1)} onClick={()=>change(values.length-1,i)}>{label}</button>)}</div>;
  if(model==="amFoldLine"){
    const {a,b,t,mode,rows,vertex,report,u}=foldedLine(values);
    const xs=scale([t-1,t+1,...corner(a,b)]),ys=scale([b,Math.abs(b),...rows.flatMap(r=>[r.signed,r.folded])]);
    return <div className={s.lab}>
      <p><LessonFormula tex={"U="+u}/></p>
      {modes(["Original","Reflect","Modulus only"])}
      <CurvePlane xs={xs} ys={ys} label={"Line and reflection in the x-axis. "+report}>{({x,y,lo,hi})=><>
        {mode!==2&&<line className={s.other} x1={x(lo)} y1={y(a*lo+b)} x2={x(hi)} y2={y(a*hi+b)}/>}
        {mode!==0&&<polyline className={s.line} points={[lo,...corner(a,b),hi].map(h=>x(h)+","+y(Math.abs(a*h+b))).join(" ")}/>}
        {rows.map(({x:h,signed,folded})=><g key={h}>
          {mode===1&&signed<0&&<line data-reflection="true" className={s.guide} x1={x(h)} y1={y(signed)} x2={x(h)} y2={y(folded)}/>}
          {mode!==2&&<circle className={s.point} cx={x(h)} cy={y(signed)} r={h===t?7:5}/>}
          {mode!==0&&<circle className={s.partner} cx={x(h)} cy={y(folded)} r={h===t?7:5}/>}
        </g>)}
      </>}</CurvePlane>
      <p>{mode===0?"Dashed line · U":mode===1?"Dashed line · U   /   solid graph · |U|":"Solid graph · |U|"}</p>
      <table>
        <caption>Three neighbouring inputs</caption>
        <thead><tr><th scope="col">x</th><th scope="col">U</th><th scope="col">|U|</th></tr></thead>
        <tbody>{rows.map(row=><tr key={row.x}>
          <th scope="row">{row.x}</th><td>{row.signed}</td><td>{mode?row.folded:"?"}</td>
        </tr>)}</tbody>
      </table>
      {mode!==0&&<p>{vertex}</p>}
    </div>;
  }
  const {a,b,c,d,step,u,v,twin,level,branches,points,all,ray,solution,report}=modulusCuts(model,values);
  const xs=scale([...corner(a,b),...corner(c,d),...points.map(p=>p.x)]);
  const ys=scale([Math.abs(b),twin?Math.abs(d):d,...points.map(p=>p.y),Math.abs(a)*2]);
  return <div className={s.lab}>
    <p><LessonFormula tex={"U="+u+",\\quad V="+v}/></p>
    <p>Solid · |U|   /   dashed · {twin?"|V|":"V"}</p>
    <CurvePlane xs={xs} ys={ys} label={report}>{({x,y,lo,hi})=>{
      const trace=(m:number,k:number,fold:boolean,start=lo,end=hi)=>{
        const turn=fold?corner(m,k).filter(h=>h>start&&h<end):[];
        return [start,...turn,end].map(h=>x(h)+","+y(fold?Math.abs(m*h+k):m*h+k)).join(" ");
      };
      return <>
        {step>0&&(all||ray)&&<polyline data-shared="true" points={trace(a,b,true,ray?.right?ray.edge:lo,ray&&!ray.right?ray.edge:hi)}
          stroke="currentColor" opacity="0.35" strokeWidth="13" fill="none"/>}
        <polyline className={s.line} points={trace(a,b,true)}/>
        <polyline className={s.other} points={trace(c,d,twin)}/>
        {step>0&&points.map(p=>p.accepted?<g key={p.exact}>
          <line className={s.guide} x1={x(p.x)} x2={x(p.x)} y1={y(0)} y2={y(p.y)}/>
          <circle data-solution={p.exact} className={s.dot} cx={x(p.x)} cy={y(p.y)} r="6"/>
        </g>:step===2&&<path key={p.exact} data-rejected={p.exact} className={s.span}
          d={"M"+(x(p.x)-6)+" "+(y(p.y)-6)+"l12 12m0 -12l-12 12"}/>)}
      </>;
    }}</CurvePlane>
    {modes(["Graphs","Mark solutions","Sign cases"])}
    {level?<div>{[4,0,-2].map((h,i)=>
      <button type="button" key={h} onClick={()=>change(2,h)}>{["Above zero","At zero","Below zero"][i]}</button>)}</div>:<div>
      <button type="button" onClick={()=>change(2,-c)}>Reverse slope</button>
      <button type="button" onClick={()=>change(3,twin?-d:0)}>{twin?"Negate constant":"Through origin"}</button>
    </div>}
    {step>0&&<>
      {(ray||all)&&<p>The wide band marks the shared part.</p>}
      {step===2&&<>
        <p>{twin?"Compare both signs of V.":"Keep only candidates with V ≥ 0."}</p>
        {branches.map(({rule,equation,point,identity})=><div key={rule}>
          <LessonFormula tex={rule+"\\quad "+equation}/>
          {point?<p>x = {point.exact} · V = {point.target} · {point.accepted?"Keep":"Reject ×"}</p>
            :<p>{identity?"Identity. "+(twin?"Both magnitudes agree.":"Apply the sign condition."):"Contradiction."}</p>}
        </div>)}
      </>}
      <p><strong>{solution}</strong></p>
    </>}
  </div>;
}
