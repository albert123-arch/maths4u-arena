import type {ActivityProps} from "@/lib/public-activities";
import {candidateData,isolateData,matchData,names,rateData,show,type AmExpEquationsModel} from "@/lib/public-am-exp-equations-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

const amount=(n:number)=>String(Number(n.toPrecision(6)));
export default function AmExpEquationsLab({model,values,change}:ActivityProps<AmExpEquationsModel>){
  const keys=<div>{names.map((name,i)=><button key={name} type="button" aria-pressed={values[0]===i}
    onClick={()=>change(0,i)}>Base {name}</button>)}</div>;
  if(model==="amExponentMatch"){
    const {m,c,k,d,x,same,all,tex,compare,report}=matchData(values);
    const range=Math.max(3,Math.ceil(Math.abs(x??0))+1);
    const height=Math.max(1,Math.abs(m)*range+Math.abs(c),Math.abs(k)*(range+Math.abs(d)));
    const X=(v:number)=>225+185*v/range,Y=(v:number)=>133-101*v/height;
    return <div className={s.lab}>
      <p><LessonFormula tex={tex}/></p>
      <p>Compare <LessonFormula tex={compare}/></p>
      <svg role="img" aria-label={report} viewBox="0 0 450 279">
        <text x="225" y="19" textAnchor="middle">Exponent</text>
        <path className={s.axis} d="M30 133H420M225 27V242"/>
        <text x="428" y="139">x</text>
        {[-range,0,range].map(n=><g key={n}>
          <path className={s.grid} d={"M"+X(n)+" 32V246"}/>
          <text x={X(n)} y="266" textAnchor="middle">{n}</text>
        </g>)}
        <path className={s.line} d={"M40 "+Y(c-m*range)+"L410 "+Y(c+m*range)}/>
        <path className={s.other} d={"M40 "+Y(k*(d-range))+"L410 "+Y(k*(d+range))}/>
        {x!==null&&<g>
          <path className={s.guide} d={"M"+X(x)+" "+Y(m*x+c)+"V244"}/>
          <circle cx={X(x)} cy={Y(m*x+c)} r="6" className={s.point} data-crossing={x}/>
        </g>}
      </svg>
      <p>{same?(all?"Lines coincide":"Parallel lines"):"Solid left exponent · dashed right exponent"}</p>
      <div>
        <button type="button" onClick={()=>change(1,k)}>Match slopes</button>
        <button type="button" onClick={()=>change(3,-k)}>Reverse k</button>
        <button type="button" onClick={()=>change(4,0)}>Set d = 0</button>
      </div>
    </div>;
  }
  if(model==="amIsolateExp"){
    const {shift,u,difference,exponent,x,all,tex,report}=isolateData(values);
    const edge=Math.max(1,Math.ceil(Math.abs(u)));
    const pos=225+174*u/edge;
    return <div className={s.lab}>
      <p><LessonFormula tex={tex}/></p>
      <svg role="img" aria-label={report} viewBox="0 0 450 139">
        <text x="113" y="22" textAnchor="middle">Impossible</text>
        <text x="330" y="22" textAnchor="middle">Positive outputs</text>
        <path className={s.axis} d="M29 75H421"/>
        <path className={s.line} d="M225 75H421l-10 -7m10 7l-10 7"/>
        <circle className={s.axis} cx="225" cy="75" r="6"/>
        {[51,225,399].map((v,i)=><g key={v}>
          <path className={s.axis} d={"M"+v+" 86v10"}/>
          <text x={v} y="118" textAnchor="middle">{(i-1)*edge}</text>
        </g>)}
        <path className={s.guide} d={"M"+pos+" 43V68"}/>
        <circle cx={pos} cy="43" r="7" data-positive={u>0} className={u>0?s.partner:s.point}/>
      </svg>
      <table><caption>Undo each operation · up to 8 decimal places</caption>
        <tbody>
          <tr><th scope="row">T − d</th><td>{difference}</td></tr>
          <tr><th scope="row">Divide by A</th><td>{show(u)}</td></tr>
          <tr><th scope="row">Required exponent</th><td>{exponent===null?"Impossible":show(exponent)}</td></tr>
          <tr><th scope="row">Solution x</th><td>{all?"All real":x===null?"None":show(x)}</td></tr>
        </tbody>
      </table>
      {keys}
      <div>
        <button type="button" onClick={()=>change(5,shift)}>T = d</button>
        <button type="button" onClick={()=>change(5,shift+1)}>T = d + 1</button>
        <button type="button" onClick={()=>change(2,-values[2])}>Reverse m</button>
      </div>
    </div>;
  }
  if(model==="amTwoRates"){
    const {a,r,t,left,right,match,verdict,tex,report}=rateData(values);
    const split=25+400*left/(left+right);
    return <div className={s.lab}>
      <p><LessonFormula tex={tex}/></p>
      <svg role="img" aria-label={report} viewBox="0 0 450 162">
        <text x="116" y="23" textAnchor="middle">Left share</text>
        <text x="334" y="23" textAnchor="middle">Right share</text>
        <path className={s.guide} d="M225 37V119"/>
        <rect x="25" y="59" width={split-25} height="31" fill="var(--jade)"/>
        <rect x={split} y="59" width={425-split} height="31" fill="var(--copper)"/>
        <circle cx={split} cy="75" r="7" className={s.dot} data-equal={match}/>
        <text x="225" y="143" textAnchor="middle">Equal shares</text>
      </svg>
      <p>{verdict}</p>
      <table><caption>Trial · up to 6 significant figures</caption>
        <thead><tr><th scope="col">x</th><th scope="col">Left</th><th scope="col">Right</th></tr></thead>
        <tbody><tr><td>{t}</td><td>{amount(left)}</td><td>{amount(right)}</td></tr></tbody>
      </table>
      <div>
        <button type="button" onClick={()=>change(4,0)}>Try x = 0</button>
        <button type="button" disabled={t>5} onClick={()=>change(4,t+1)}>Add one</button>
        <button type="button" onClick={()=>change(3,r)}>Match rates</button>
        <button type="button" onClick={()=>change(2,a)}>Match starts</button>
      </div>
    </div>;
  }
  const {p,q,roots,xs,disc,tex,report}=candidateData(values);
  const left=Math.min(-1,-p/2,...roots)-1,right=Math.max(1,-p/2,...roots)+1;
  const f=(t:number)=>t*t+p*t+q;
  const lo=Math.min(-1,-disc/4),hi=Math.max(1,f(left),f(right));
  const X=(v:number)=>25+400*(v-left)/(right-left),Y=(v:number)=>219-176*(v-lo)/(hi-lo);
  // The two endpoint tangents meet at the control point of this quadratic Bézier.
  const cy=Y(f(left)+(2*left+p)*(right-left)/2);
  return <div className={s.lab}>
    <p><LessonFormula tex={tex}/></p>
    <svg role="img" aria-label={report} viewBox="0 0 450 261">
      <text x="225" y="22" textAnchor="middle">Shaded region excluded</text>
      <rect x="25" y="37" width={X(0)-25} height="189" fill="var(--copper)" opacity=".14"/>
      <path className={s.axis} d={"M25 "+Y(0)+"H425M"+X(0)+" 37V226"}/>
      <text x="433" y={Y(0)+5}>t</text>
      <text x={X(0)} y="247" textAnchor="middle">0</text>
      <path className={s.line} d={"M25 "+Y(f(left))+"Q225 "+cy+" 425 "+Y(f(right))}/>
      {roots.map((v,j)=><circle key={j} cx={X(v)} cy={Y(0)} r="6" data-accepted={v>0} className={v>0?s.partner:s.point}/>)}
    </svg>
    {roots.length?<table><caption>Root check · up to 8 decimal places</caption>
      <thead><tr><th scope="col">Candidate t</th><th scope="col">Solution x</th></tr></thead>
      <tbody>{roots.map((v,j)=><tr key={j}><td>{show(v)}</td><td>{xs[j]===null?"Reject":show(xs[j])}</td></tr>)}</tbody>
    </table>:<p>No real quadratic roots</p>}
    {keys}
    <div>
      <button type="button" onClick={()=>change(2,0)}>Set q = 0</button>
      <button type="button" onClick={()=>change(1,-p)}>Reflect roots</button>
    </div>
  </div>;
}
