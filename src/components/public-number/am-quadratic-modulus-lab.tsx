import type {ActivityProps} from "@/lib/public-activities";
import {quadraticFold,quadraticTrace,type AmQuadraticModulusModel} from "@/lib/public-am-quadratic-modulus-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

const tex=(text:string)=>text.replaceAll("²","^2").replaceAll("−","-");
function scale(values:number[]){
  const lo=Math.min(-1,...values),hi=Math.max(1,...values),gap=Math.max((hi-lo)*0.12,0.65);
  return ticks(lo-gap,hi+gap,5);
}
export default function AmQuadraticModulusLab({model,values,change}:ActivityProps<AmQuadraticModulusModel>){
  const data=quadraticFold(model,values);
  const {fold,counts,a,k,p,expression,turn,d,stage,bounds,zeros,rows,levels,points,summary}=data;
  const signed=model==="amQuadLevels"&&stage===0&&d>=0;
  const original=fold?stage<2:signed,folded=fold?stage>0:!signed;
  const xs=scale([p-1,p+1,...zeros,...rows.map(r=>r.x),...points.map(r=>r.x),...(bounds?[bounds.lo,bounds.hi]:[])]);
  const ys=scale([Math.abs(k),Math.abs(a),d,...(original?[k,...levels.map(l=>l.y)]:[]),
    ...rows.flatMap(r=>original?[r.y,Math.abs(r.y)]:[Math.abs(r.y)])]);
  const buttons=fold?["Original","Reflect","Modulus only"]:
    model==="amQuadLevels"?["Signed levels","Fold graph","Exact roots"]:["Graph","Mark roots","Exact roots"];
  const label=fold?(stage===0?"Original parabola":stage===1?"Parabola and reflection":"Reflected graph"):
    signed?"Parabola with signed levels":"Modulus graph with horizontal cut";
  return <div className={s.lab+" "+s.wideAxis}>
    <p><LessonFormula tex={"q(x)="+tex(expression)}/></p>
    {counts&&<p>Axis x = {p} · turning height {k}</p>}
    {!fold&&<p><LessonFormula tex={"|q(x)|="+d}/></p>}
    <div>{buttons.map((name,i)=><button type="button" key={name} aria-pressed={stage===i}
      onClick={()=>change(values.length-1,i)}>{name}</button>)}</div>
    <CurvePlane xs={xs} ys={ys} label={label+". q(x) = "+expression+(fold?" at x = "+values[4]:", d = "+d)}>{({x,y,lo,hi})=><>
      {bounds&&bounds.lo<=bounds.hi&&<>
        <rect x={x(bounds.lo)} width={x(bounds.hi)-x(bounds.lo)} y="26" height="270" fill="var(--jade)" opacity="0.15"/>
        {[bounds.lo,bounds.hi].map((h,i)=><line key={i} className={s.guide} x1={x(h)} x2={x(h)} y1="26" y2="296"/>)}
      </>}
      {original&&<path className={fold?s.other:s.line} data-curve="original" d={quadraticTrace(data,lo,hi,false,x,y)}/>}
      {folded&&<path className={s.line} data-curve="folded" d={quadraticTrace(data,lo,hi,true,x,y)}/>}
      {rows.map(({x:h,y:r},i)=><g key={h}>
        {stage===1&&r<0&&<line data-reflection="true" className={s.guide} x1={x(h)} y1={y(r)} x2={x(h)} y2={y(-r)}/>}
        {original&&<circle className={s.point} cx={x(h)} cy={y(r)} r={i===1?7:5}/>}
        {folded&&<circle className={s.partner} cx={x(h)} cy={y(Math.abs(r))} r={i===1?7:5}/>}
      </g>)}
      {!fold&&(signed?levels.map(l=>l.y):[d]).map(h=><line key={h} data-level={h} className={h<0?s.guide:s.other}
        x1={x(lo)} x2={x(hi)} y1={y(h)} y2={y(h)}/>)}
      {stage>0&&points.map(pt=>pt.keep?<circle key={pt.x} data-root={pt.x} className={s.dot}
        cx={x(pt.x)} cy={y(d)} r="5"/>:
        <path key={pt.x} data-outside={pt.x} className={s.span} d={"M"+(x(pt.x)-6)+" "+(y(d)-6)+"l12 12m0 -12l-12 12"}/>)}
    </>}</CurvePlane>
    {fold?<><p>{stage===0?"Dashed · original":stage===1?"Dashed · original / solid · modulus":"Solid · modulus"}</p>
      <table>
        <caption>Heights before and after reflection</caption>
        <thead><tr><th scope="col">x</th><th scope="col">q(x)</th><th scope="col">|q(x)|</th></tr></thead>
        <tbody>{rows.map(({x,y})=><tr key={x}><th scope="row">{x}</th><td>{y}</td><td>{stage?Math.abs(y):"?"}</td></tr>)}</tbody>
      </table>{stage>0&&<p>{turn}</p>}</>:<>
      {bounds&&<p>{bounds.lo>bounds.hi?"Empty interval. The lower bound exceeds the upper bound.":
        <><LessonFormula tex={bounds.lo+"\\le x\\le "+bounds.hi}/> · dots inside, crosses outside</>}</p>}
      <p>{d<0?"A modulus cannot be negative.":signed?"Original curve · q = "+levels.map(l=>l.y).join(" or q = "):
        "Solid · modulus / dashed · height "+d}</p>
      {counts&&<div>{["Zero","At turn","Above turn"].map((name,i)=>
        <button type="button" key={name} onClick={()=>change(4,[0,Math.abs(k),Math.abs(k)+1][i])}>{name}</button>)}</div>}
      {stage>0&&<p><strong>{summary}</strong></p>}
      {stage===2&&levels.map(({y,D,equation,points:roots})=><div key={y}>
        <p>q = {y} · discriminant {D}</p>
        <p><LessonFormula tex={tex(equation)+"=0"}/></p>
        {!roots.length?<p>No real roots</p>:roots.map(pt=><p key={pt.x}>
          <LessonFormula tex={"x="+pt.tex}/>
          {bounds&&(pt.x>=bounds.lo&&pt.x<=bounds.hi?" · Keep":" · Outside")}
          {D===0&&" · Repeated root"}
        </p>)}
      </div>)}
    </>}
  </div>;
}
