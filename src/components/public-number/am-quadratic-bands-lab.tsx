import type {ActivityProps} from "@/lib/public-activities";
import {quadraticBand,type AmQuadraticBandsModel} from "@/lib/public-am-quadratic-bands-tools";
import {quadraticTrace} from "@/lib/public-am-quadratic-modulus-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

const tex=(text:string)=>text.replaceAll("²","^2").replaceAll("−","-");
function scale(values:number[]){
  const lo=Math.min(-1,...values),hi=Math.max(1,...values),gap=Math.max(0.7,(hi-lo)*0.1);
  return ticks(lo-gap,hi+gap,5);
}
function NumberLine({data}: {data:ReturnType<typeof quadraticBand>}){
  const {strict,curve,gaps,samples,integers,test,report}=data;
  const mark=(x:number,closed:boolean)=><circle cx={x} cy="17" r="5.5" stroke="var(--copper)"
    strokeWidth="2.5" fill={closed?"var(--copper)":"var(--page)"}/>;
  const X=(i:number)=>24+390*i/gaps.length;
  return <svg viewBox="0 0 438 54" role="img" aria-label={report}>
    <path d="M20 17H418" className={s.axis}/>
    {samples?integers.map((n,i)=>{
      const x=24+390*i/(integers.length-1);
      return <g key={n} data-input={n} data-pass={test(n)}>
        {test(n)?mark(x,true):<path className={s.axis} d={"M"+x+" 12v10"}/>}
        <text x={x} y="46" textAnchor="middle">{n}</text>
      </g>;
    }):<>
      {gaps.map(({allowed,lo,hi},i)=>allowed&&<g key={i} stroke="var(--copper)" strokeWidth="4" fill="none">
        <path d={"M"+X(i)+" 17H"+X(i+1)}/>
        {!lo&&<path d="M31 10L22 17L31 24"/>}
        {!hi&&<path d="M407 10L416 17L407 24"/>}
      </g>)}
      {curve.points.map(({x},i)=><g key={x} data-edge={x} data-closed={!strict}>
        {mark(X(i+1),!strict)}
        <text x={X(i+1)} y="46" textAnchor="middle">{Number(x.toFixed(3))}</text>
      </g>)}
    </>}
  </svg>;
}

export default function AmQuadraticBandsLab({model,values,change}:ActivityProps<AmQuadraticBandsModel>){
  const data=quadraticBand(model,values);
  const {curve,turn,samples,regions,stage,strict,t,gaps,labels,summary,accepted}=data;
  const {a,p,k,d,q,expression,points,zeros}=curve;
  const original=stage===0&&d>=0;
  const trial=t!==null&&!samples?{x:t,y:q(t)}:null;
  const xs=scale([p-1,p+1,...zeros,...points.map(pt=>pt.x),...(trial?[trial.x]:[])]);
  const ys=scale([Math.abs(a),d,original?-d:0,original?k:Math.abs(k),trial?(original?trial.y:Math.abs(trial.y)):0]);
  const equation="|"+tex(expression)+"|"+(strict?">":"\\le ")+d;
  const levels=original&&d>0?[d,-d]:[d];
  return <div className={s.lab+" "+s.wideAxis}>
    <p><LessonFormula tex={equation}/></p>
    <div>{["At most","Greater than"].map((name,i)=><button type="button" key={name}
      aria-pressed={Number(strict)===i} onClick={()=>change(5,i)}>{name}</button>)}</div>
    {d<0?<p>No signed strip for a negative height. A modulus is always non-negative.</p>:original?
      <p>{strict?"Outside the strip, excluding its edges":"Inside the strip, including its edges"}</p>:
      <p>{strict?"Above the cut":"On or below the cut"}</p>}
    <CurvePlane xs={xs} ys={ys} label={(original?"Signed parabola":"Folded graph")+" for |"+expression+"| "+
      (strict?"> ":"≤ ")+d}>{({x,y,lo,hi})=><>
      {original&&d>0&&<rect x={x(lo)} y={y(d)} width={x(hi)-x(lo)} height={y(-d)-y(d)}
        fill="var(--copper)" opacity="0.14" data-strip="true"/>}
      {stage===2&&gaps.map((part,i)=>part.allowed&&<rect key={i} data-band="true" x={x(part.lo?.x??lo)}
        y="26" width={x(part.hi?.x??hi)-x(part.lo?.x??lo)} height="270" fill="var(--jade)" opacity="0.17"/>)}
      <path data-folded={!original} className={s.line} d={quadraticTrace(curve,lo,hi,!original,x,y)}/>
      {levels.map(h=><line key={h} data-height={h} className={s.other} x1={x(lo)} x2={x(hi)} y1={y(h)} y2={y(h)}/>)}
      {stage>0&&points.map(pt=><g key={pt.x}>
        <path className={s.guide} d={"M"+x(pt.x)+" "+y(d)+"V296"}/>
        <circle data-equality={pt.x} cx={x(pt.x)} cy={y(d)} r="5" fill={strict?"var(--page)":"currentColor"}
          stroke="currentColor" strokeWidth="2"/>
      </g>)}
      {trial&&<circle className={s.span} cx={x(trial.x)} cy={y(original?trial.y:Math.abs(trial.y))} r="9"/>}
    </>}</CurvePlane>
    <div>{["Signed strip","Fold graph","Shade x"].map((name,i)=>
      <button key={i} type="button" aria-pressed={stage===i} onClick={()=>change(values.length-1,i)}>{name}</button>)}</div>
    {turn&&<>
      <p>Axis x = {p} · original turning height {k}</p>
      <div>{["Below turn","At turn","Above turn"].map((name,i)=>
        <button type="button" key={name} onClick={()=>change(4,Math.abs(k)+i-1)}>{name}</button>)}</div>
    </>}
    {trial&&<p>{summary} · q(x) = {trial.y}</p>}
    {samples&&<>
      <div>{["Both signs","From zero"].map((name,i)=>
        <button key={name} type="button" aria-pressed={values[7]===i} onClick={()=>change(7,i)}>{name}</button>)}</div>
      <p>Integer inputs from {data.integers[0]} to {data.integers.at(-1)}</p>
    </>}
    {stage===2&&<>
      <NumberLine data={data}/>
      {samples?<p>{accepted.length} accepted · {summary}</p>:points.length>0&&
        <p>{strict?"Open circles":"Filled circles"} · inputs shown to at most 3 decimal places</p>}
      <p><strong>Real solution</strong></p>
      {labels.length?labels.map((label,i)=><p key={i}>{i>0&&"or "}<LessonFormula tex={label}/></p>):<p>No real x</p>}
      {regions&&<table>
        <caption>One test in each region</caption>
        <thead><tr><th scope="col">x</th><th scope="col">q(x)</th><th scope="col">Decision</th></tr></thead>
        <tbody>{gaps.map(row=><tr key={row.x}>
          <th scope="row">{row.x}</th><td>{row.y}</td><td>{row.allowed?"Keep":"Reject"}</td>
        </tr>)}</tbody>
      </table>}
    </>}
  </div>;
}
