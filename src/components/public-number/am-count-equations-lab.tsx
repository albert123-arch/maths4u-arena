import type {ActivityProps} from "@/lib/public-activities";
import {countEquation,countTargets,type AmCountEquationsModel} from "@/lib/public-am-count-equations-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof countEquation>;
const ink="var(--jade)",accent="var(--copper)";

function Trials({d}:{d:Data}){
  const max=Math.max(d.goal,...d.trials.map(t=>t.count)),scale=226/max,x=94+scale*d.goal;
  return <g>
    <text x="48" y="66" textAnchor="middle">Pool</text>
    <text x="208" y="66" textAnchor="middle">Orders</text>
    <text x="366" y="66" textAnchor="middle">Count</text>
    {d.trials.map(({size,count},i)=>{
      const y=103+54*i;
      return <g key={size} data-trial={size} data-orders={count}>
        <text x="48" y={y+6} textAnchor="middle">{size}</text>
        <rect x="94" y={y-15} width={count*scale} height="30" rx="3" fill={ink} fillOpacity={i===1?1:0.45}/>
        <text x="366" y={y+6} textAnchor="middle">{size<d.r?"–":d.mode?count:"?"}</text>
      </g>;
    })}
    <path d={"M"+x+" 80V237"} className={s.span}/>
    <text x="205" y="266" textAnchor="middle">Target line · {d.goal} orders</text>
  </g>;
}

function Triangle({d}:{d:Data}){
  const step=214/(d.n-1),radius=Math.min(12,step*0.34);
  return <g>
    {Array.from({length:d.n-1},(_,i)=>{
      const y=48+step*(i+0.5);
      return <g key={i} data-person={i+2}>
        {Array.from({length:i+1},(_,j)=>
          <circle key={j} cx={205+(j-i/2)*step} cy={y} r={radius} fill={i===d.n-2?accent:ink} data-earlier={j+1}/>)}
      </g>;
    })}
    <text x="205" y="291" textAnchor="middle">{d.mode?d.n-1:"?"} new pairs in the last row</text>
  </g>;
}

function Cancel({d}:{d:Data}){
  return <g>
    <text x="154" y="71" textAnchor="middle">Expand the top</text>
    <text x="329" y="71" textAnchor="middle">Tail</text>
    {d.terms.map((v,i)=>{
      const x=154+76*(i-(d.terms.length-1)/2);
      return <g key={i} data-term={v}>
        <rect x={x-24} y="90" width="48" height="46" rx="6" stroke={ink} strokeWidth="2" fill={ink} fillOpacity="0.1"/>
        <text x={x} y="119" textAnchor="middle">{d.mode?v:"?"}</text>
        {i>0&&<text x={x-38} y="119" textAnchor="middle">×</text>}
      </g>;
    })}
    <text x="277" y="119" textAnchor="middle">×</text>
    <path d="M33 151H377" className={s.axis}/>
    {[113,190].map(y=><g key={y} data-tail={d.tail}>
      <rect x="294" y={y-23} width="70" height="46" rx="6" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="2"/>
      <text x="329" y={y+6} textAnchor="middle">{d.tail}!</text>
      {d.mode>0&&<path d={"M299 "+(y+19)+"l60 -38"} className={s.span}/>}
    </g>)}
    <text x="205" y="251" textAnchor="middle">Cancel the same positive factor</text>
  </g>;
}

function Ratio({d}:{d:Data}){
  const peak=Math.max(d.left,d.right);
  return <g>
    <text x="205" y="66" textAnchor="middle">Compare the cross products</text>
    {[d.left,d.right].map((v,i)=>{
      const y=112+68*i;
      return <g key={i} data-product={v}>
        <text x="57" y={y+6} textAnchor="middle">{i?d.p:d.q} × {i?d.r+1:d.n-d.r}</text>
        <rect x="115" y={y-17} width={220*v/peak} height="34" rx="3" fill={i?accent:ink}/>
        <text x="370" y={y+6} textAnchor="middle">{d.mode?v:"?"}</text>
      </g>;
    })}
    <text x="205" y="239" textAnchor="middle">{d.mode===2?d.left+" "+d.relation+" "+d.right:"Can the two lengths match?"}</text>
  </g>;
}

function Sizes({d}:{d:Data}){
  const scale=158/Math.max(d.goal,...d.counts),pitch=388/d.counts.length;
  return <g>
    <text x="205" y="63" textAnchor="middle">{d.mode?"Count at this size · "+d.value:"Predict matching sizes"}</text>
    <path d="M9 246H401" className={s.axis}/>
    {d.counts.map((v,i)=>{
      const x=11+(i+0.5)*pitch,height=scale*v;
      return <g key={i} data-size={i} data-ways={v}>
        <rect x={x-pitch*0.36} y={245-height} width={pitch*0.72} height={height}
          fill={i===d.r?accent:ink} fillOpacity={i===d.r?1:0.53}/>
        <text x={x} y="270" textAnchor="middle">{i}</text>
        {i===d.r&&<path d={"M"+x+" 276l-6 10h12Z"} fill="currentColor"/>}
        {d.mode===2&&v===d.goal&&<circle cx={x} cy={245-height} r="5" stroke="currentColor" fill="var(--page)" strokeWidth="2"/>}
      </g>;
    })}
    <path d={"M9 "+(245-d.goal*scale)+"H401"} className={s.span} strokeDasharray="5 4"/>
    <text x="205" y="313" textAnchor="middle">Group size · target {d.goal}</text>
  </g>;
}

export default function AmCountEquationsLab({model,values,change}:ActivityProps<AmCountEquationsModel>){
  const d=countEquation(model,values);
  const adjust=(i:number,max:number,less:string,more:string)=><>
    <button type="button" disabled={!values[i]} onClick={()=>change(i,values[i]-1)}>{less}</button>
    <button type="button" disabled={values[i]===max} onClick={()=>change(i,values[i]+1)}>{more}</button>
  </>;
  const h=!d.valid?121:d.order?290:d.pair?314:d.factor?272:d.ratio?265:335;
  return <div className={s.lab}>
    <p><LessonFormula tex={d.formula}/></p>
    <svg viewBox={"0 0 410 "+h} role="img" aria-label={d.label+". "+(d.mode===2||!d.valid?d.report:"Try an integer value.")}>
      <text x="205" y="28" textAnchor="middle">{d.label}</text>
      {!d.valid?<text x="205" y="83" textAnchor="middle">{d.report}</text>:d.order?<Trials d={d}/>:d.pair?<Triangle d={d}/>:
        d.factor?<Cancel d={d}/>:d.ratio?<Ratio d={d}/>:<Sizes d={d}/>}
    </svg>
    <div>
      {!d.sizes&&adjust(0,16,"Decrease n","Increase n")}
      {(d.sizes||d.ratio)&&adjust(1,d.sizes?14:7,"Decrease r","Increase r")}
      {d.order&&<button type="button" onClick={()=>change(1,5-d.r)}>{d.r===2?"Use three roles":"Use two roles"}</button>}
      {d.factor&&<button type="button" onClick={()=>change(1,(values[1]+1)%6)}>Next equation</button>}
      {d.sizes&&<button type="button" disabled={!d.valid} onClick={()=>change(1,d.n-d.r)}>Complement</button>}
      {!d.ratio&&adjust(d.pair?1:2,countTargets.length-1,"Previous target","Next target")}
      {!d.valid&&<button type="button" onClick={()=>d.sizes?change(1,d.n):change(0,d.min)}>Try the boundary</button>}
    </div>
    <div>{["Explore","Explain","Test value"].map((l,i)=>
      <button key={l} type="button" aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {d.mode>0&&d.reason.map((t,i)=><p key={i}><LessonFormula tex={t}/></p>)}
    {d.mode===2&&<p data-match={d.met} data-valid={d.valid}>{d.report}</p>}
  </div>;
}
