import type {ActivityProps} from "@/lib/public-activities";
import {cubicPieces} from "@/lib/public-am-cubic-graphs-tools";
import {cubicInequality,reading,type AmCubicInequalitiesModel} from "@/lib/public-am-cubic-inequalities-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

function scale(values:number[]){
  const lo=Math.min(0,...values),hi=Math.max(0,...values),gap=Math.max(0.5,(hi-lo)*0.12);
  return ticks(lo-gap,hi+gap,5);
}
function SolutionLine({data}:{data:ReturnType<typeof cubicInequality>}){
  const {report,closed,points,gaps,samples,integers,test}=data;
  const mark=(x:number,solid:boolean)=><circle cx={x} cy="17" r="5" stroke="var(--copper)"
    strokeWidth="2.5" fill={solid?"var(--copper)":"var(--page)"}/>;
  const X=(i:number)=>24+390*i/gaps.length;
  return <svg viewBox="0 0 438 55" role="img" aria-label={report}>
    <path d="M20 17H418" className={s.axis}/>
    {samples?integers.map((n,i)=>{
      const x=24+390*i/(integers.length-1);
      return <g key={n} data-integer={n} data-keep={test(n)}>
        {test(n)?mark(x,true):<path className={s.axis} d={"M"+x+" 12v10"}/>}
        <text x={x} y="46" textAnchor="middle">{n}</text>
      </g>;
    }):<>
      {gaps.map(({allowed,lo,hi},i)=>allowed&&<g key={i} stroke="var(--copper)" strokeWidth="4" fill="none">
        <path d={"M"+X(i)+" 17H"+X(i+1)}/>
        {lo===undefined&&<path d="M31 10L22 17L31 24"/>}
        {hi===undefined&&<path d="M407 10L416 17L407 24"/>}
      </g>)}
      {points.map((v,i)=><g key={v} data-edge={v} data-closed={closed}>
        {mark(X(i+1),closed)}
        <text x={X(i+1)} y="46" textAnchor="middle">{reading(v)}</text>
      </g>)}
    </>}
  </svg>;
}

export default function AmCubicInequalitiesLab({model,values,change}:ActivityProps<AmCubicInequalitiesModel>){
  const data=cubicInequality(model,values);
  const {curve,op,view,contact,transform,samples,trial,d,closed,input,rule,points,gaps,labels,approximate,summary}=data;
  const {formula,f,roots,turning}=curve;
  const xs=scale([...roots,...points,trial??0]),ys=scale([...turning.map(f),d,trial===null?0:f(trial)]);
  const snap=contact&&values[6]!==0;
  return <div className={s.lab+" "+s.wideAxis}>
    <p><LessonFormula tex={"f(x)="+formula.replace(/x{2,3}/g,part=>"x^"+part.length)}/></p>
    {input&&<p>{input}</p>}
    <div>{["Above","At least","Below","At most"].map((label,i)=>
      <button type="button" key={label} aria-pressed={op===i} onClick={()=>change(5,i)}>
        {transform?[">","≥","<","≤"][i]:label}
      </button>)}</div>
    <p>{(!transform||view>0)&&rule}{transform&&view===0?"Find the equivalent comparison":""} · dashed y {Math.abs(reading(d)-d)>1e-9?"≈":"="} {reading(d)}</p>
    {snap&&Math.abs(reading(d)-d)>1e-9&&<p>The tangent height is shown to 3 decimal places. The comparison uses the full height.</p>}
    <CurvePlane xs={xs} ys={ys} label={"Cubic and horizontal line at "+reading(d)+". "+(view===2?data.report:"Compare the two heights.")}>
      {({x,y,lo,hi})=>{
        const path=cubicPieces(curve,lo,hi,false).map(({l,r,start,left,right,end},i)=>{
          const h=(r-l)/3;
          return (i?"":"M"+x(l)+" "+y(start))+"C"+x(l+h)+" "+y(left)+" "+x(r-h)+" "+y(right)+" "+x(r)+" "+y(end);
        }).join("");
        return <>
          {view===2&&gaps.map((part,i)=>part.allowed&&<rect key={i} data-gap={i} x={x(part.lo??lo)}
            y="26" width={x(part.hi??hi)-x(part.lo??lo)} height="270" fill="var(--jade)" opacity="0.16"/>)}
          <path className={s.line} data-cubic="true" d={path}/>
          <line className={s.other} data-level={d} x1={x(lo)} x2={x(hi)} y1={y(d)} y2={y(d)}/>
          {view>0&&points.map(v=><g key={v}>
            <path className={s.guide} d={"M"+x(v)+" "+y(d)+"V296"}/>
            <circle data-meeting={v} cx={x(v)} cy={y(d)} r="5" stroke="currentColor"
              fill={closed?"currentColor":"var(--page)"} strokeWidth="2"/>
          </g>)}
          {trial!==null&&<>
            <line x1={x(trial)} x2={x(trial)} y1={y(f(trial))} y2={y(d)} className={s.guide}/>
            <circle className={s.span} data-trial={trial} cx={x(trial)} cy={y(f(trial))} r="9"/>
          </>}
        </>;
      }}
    </CurvePlane>
    <div>{["Graph","Mark meetings","Shade x"].map((label,i)=>
      <button type="button" key={label} aria-pressed={view===i} onClick={()=>change(values.length-1,i)}>{label}</button>)}</div>
    {model==="amCubicLevel"&&<div>
      <button type="button" disabled={d<=-32} onClick={()=>change(4,Math.max(-32,d-1))}>Lower line</button>
      <button type="button" onClick={()=>change(4,0)}>Set y = 0</button>
      <button type="button" disabled={d>=32} onClick={()=>change(4,Math.min(32,d+1))}>Raise line</button>
    </div>}
    {contact&&<>
      <div>{["Manual height","Left tangent","Right tangent"].map((label,i)=>
        <button type="button" key={label} aria-pressed={values[6]===i} onClick={()=>change(6,i)}>{label}</button>)}</div>
      {snap&&<p>{turning[0]===turning[1]?"A single flat crossing. ":""}Use Manual height to release the line.</p>}
    </>}
    {transform&&<div>{["Add 2f(x)","Subtract 2f(x)"].map((label,i)=>
      <button type="button" key={label} aria-pressed={values[6]===i} onClick={()=>change(6,i)}>{label}</button>)}</div>}
    {trial!==null&&<p>f({trial}) = {f(trial)} · {summary}</p>}
    {samples&&<p>Keep integers from {data.integers[0]} to {data.integers.at(-1)}.</p>}
    {view>0&&<p>{closed?"Filled":"Open"} circles at x {approximate?"≈":"="} {points.map(reading).join(", ")}</p>}
    {view===2&&<>
      <SolutionLine data={data}/>
      {samples?<p>{summary}</p>:<p>Solution line · spacing schematic</p>}
      <p><strong>Real solution</strong>{approximate&&" · readings rounded to 3 decimal places"}</p>
      <p data-solution="true">{labels.join(" or ")}</p>
      {model==="amCubicLevel"&&<table>
        <caption>Test each gap · values to 3 decimal places</caption>
        <thead><tr><th scope="col">x</th><th scope="col">f(x)</th><th scope="col">Keep x?</th></tr></thead>
        <tbody>{gaps.map(row=><tr key={row.x}>
          <th scope="row">{reading(row.x)}</th><td>{reading(row.y)}</td><td>{row.allowed?"Yes":"No"}</td>
        </tr>)}</tbody>
      </table>}
    </>}
  </div>;
}
