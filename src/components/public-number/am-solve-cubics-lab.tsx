import type {ActivityProps} from "@/lib/public-activities";
import {solveCubic,type AmSolveCubicsModel} from "@/lib/public-am-solve-cubics-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

const labels:Record<AmSolveCubicsModel,string[]>={
  amSolveGiven:["Given factor","Split","All roots"],
  amSolveProbe:["Test","Divide","All roots"],
  amSolveRepeat:["Sketch","Factors","Multiplicity"],
  amSolveExact:["Cubic","Quadratic","Exact roots"],
  amSolveMeeting:["Both sides","Subtract","Solutions"]
};

export default function AmSolveCubicsLab({model,values,change}:ActivityProps<AmSolveCubicsModel>){
  const d=solveCubic(model,values);
  const {f,g,view,probe,compare,repeat,exact,quadraticOnly,meeting}=d;
  const xs=ticks(d.l,d.h,5),ys=ticks(d.bottom,d.top,5);
  const [A,B,C]=d.curve,slope=(x:number)=>(3*A*x+2*B)*x+C;
  const equation=compare?d.lhs+"="+d.rhs:quadraticOnly?"y="+d.quadratic:d.input+"=0";
  const mark=(view===2&&d.valid)||compare||quadraticOnly;
  return <div className={s.lab+" "+s.wideAxis}>
    <p><LessonFormula tex={equation}/></p>
    {d.given&&<p>Known factor <LessonFormula tex={d.divisor}/></p>}
    {exact&&<p>First root {d.first} · {quadraticOnly?"quadratic factor":"cubic equation"}</p>}
    {meeting&&<p>{compare?"Solid cubic · dashed line":"Difference of the two sides"}</p>}
    <CurvePlane xs={xs} ys={ys} label={compare?"Cubic and line. Markers show intersections.":quadraticOnly?
      "The remaining quadratic. "+d.pair.text:"The cubic and its horizontal axis. "+(mark?d.summary:"Predict the real roots.")}>
      {({lo,hi,x,y})=>{
        const h=(hi-lo)/3;
        const path="M"+x(lo)+" "+y(f(lo))+"C"+x(lo+h)+" "+y(f(lo)+h*slope(lo))+" "+
          x(hi-h)+" "+y(f(hi)-h*slope(hi))+" "+x(hi)+" "+y(f(hi));
        return <>
          <path className={s.line} data-curve={quadraticOnly?"quadratic":"cubic"} d={path}/>
          {compare&&<line className={s.other} data-line="true" x1={x(lo)} x2={x(hi)} y1={y(g(lo))} y2={y(g(hi))}/>}
          {probe&&<>
            <path className={s.guide} d={"M"+x(d.trial)+" "+y(0)+"V"+y(d.height)}/>
            <circle className={s.partner} data-trial={d.height} cx={x(d.trial)} cy={y(d.height)} r="6"/>
          </>}
          {mark&&d.markers.map(t=><circle key={t} className={s.point} data-root={t} cx={x(t)} cy={y(g(t))} r="5"/>)}
        </>;
      }}
    </CurvePlane>
    <div>{labels[model].map((name,i)=><button key={name} type="button" aria-pressed={view===i}
      onClick={()=>change(values.length-1,i)}>{name}</button>)}</div>
    {probe&&<>
      <p>P({d.trial}) = {d.height} · {d.valid?"root found":"try another input"}</p>
      <button type="button" onClick={()=>change(4,-d.trial)}>Opposite input</button>
      <button type="button" onClick={()=>change(4,0)}>Test zero</button>
      <button type="button" onClick={()=>change(4,values[0])}>Show one root</button>
    </>}
    {repeat&&<>
      <button type="button" onClick={()=>change(1,values[0])}>Merge roots</button>
      <button type="button" onClick={()=>change(1,values[0]>0?values[0]-2:values[0]+2)}>Separate roots</button>
    </>}
    {exact&&<>
      <button type="button" disabled={values[3]<=-18} onClick={()=>change(3,values[3]-1)}>Lower c</button>
      <button type="button" disabled={values[3]>=18} onClick={()=>change(3,values[3]+1)}>Raise c</button>
    </>}
    {meeting&&<button type="button" onClick={()=>change(4,-d.u)}>Reverse gradient</button>}
    {view>0&&d.valid&&<>
      {!quadraticOnly&&<p data-factor={d.divisor}><LessonFormula tex={"("+d.divisor+")("+d.quadratic+")=0"}/></p>}
      <p data-discriminant={d.pair.D}>Quadratic discriminant {d.pair.D}</p>
    </>}
    {view===2&&d.valid&&<>
      <p>Linear factor · <LessonFormula tex={"x="+d.first}/></p>
      <p>Quadratic · <LessonFormula tex={d.pair.tex}/></p>
      <p data-count={d.distinct.length}><strong>{d.summary}</strong></p>
      {d.multiplicity.map((n,i)=>n>1&&<p key={i} data-multiplicity={n}>
        <LessonFormula tex={"x="+(d.distinct[i]===d.linear?d.first:String(d.distinct[i]))}/> · multiplicity {n} · {n===2?"touches":"crosses with a horizontal tangent"}
      </p>)}
    </>}
  </div>;
}
