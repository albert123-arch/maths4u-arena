import type {ActivityProps} from "@/lib/public-activities";
import {combiningTrial,s1CombiningLabs,type S1CombiningModel} from "@/lib/public-s1-combining-tools";
import {codeLabel as f} from "@/lib/public-s1-coding-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof combiningTrial>;
function Balance({t}:{t:Trial}){
  const x=64+312*t.b.n/t.size;
  return <>
    {[t.a,t.b].map((g,i)=><g key={i} transform={"translate("+(i?376:64)+" 0)"}>
      <text y="59">{i?"B":"A"} · {g.n} items</text>
      {Array.from({length:g.n},(_,j)=><circle data-unit key={j} cx={16*(j%3-1)} cy={142-17*Math.floor(j/3)} r="7" fill={i?copper:jade}/>)}
      <text y="201">Mean {g.mean}</text>
    </g>)}
    <path className={s.axis} d="M64 155H376"/>
    <path data-pivot fill={jade} d={"M"+x+" 155l-13 21h26z"}/>
    <text x="220" y="244">Combined mean {f(t.mean)}</text>
    <text x="220" y="279">Weighted distances from the pivot</text>
    <text x="220" y="310">{f(t.a.n*(t.mean-t.a.mean))} each way</text>
  </>;
}
function Target({t}:{t:Trial}){
  const Y=(v:number)=>237-(v-t.a.mean)*20;
  return <>
    <text x="220" y="58">Mean of A {t.a.mean} · mean of B {t.b.mean}</text>
    <path className={s.axis} d="M50 70V237H395"/>
    <path className={s.other} d={"M50 "+Y(t.aim)+"H395"}/>
    <text x="25" y={Y(t.aim)+5}>{t.aim}</text>
    {Array.from({length:12},(_,i)=><g key={i}>
      <circle data-size cx={65+i*29} cy={Y((t.a.sum+(i+1)*t.b.mean)/(t.a.n+i+1))} r={i+1===t.step?8:5} fill={i+1===t.step?copper:jade}/>
      <text x={65+i*29} y="262">{i+1}</text>
    </g>)}
    <text x="220" y="292">Size of B · current mean {f(t.mean)}</text>
    <text x="220" y="318">{t.status}</text>
  </>;
}
function Bar({a,b,top,y}:{a:number;b:number;top:number;y:number}){
  const x=336*a/top;
  return <g transform={"translate(52 "+y+")"}>
    <rect width="336" height="24" fill={jade} opacity=".09"/>
    <rect data-bar width={x} height="24" fill={jade}/>
    <rect x={x} width={336*b/top} height="24" fill={copper}/>
  </g>;
}
function Moments({t}:{t:Trial}){
  const a=t.c?t.a.squares:t.a.sum,b=t.c?t.b.squares:t.b.sum;
  return <>
    <text x="220" y="63">{t.c?"Sum of squared values":"Sum of values"}</text>
    <text x="220" y="104">A adds {a} · B adds {b}</text>
    <Bar a={a} b={b} top={a+t.b.n*(t.c?t.b.mean**2+36:t.b.mean)} y={130}/>
    <text x="220" y="190">Total {a+b} for {t.size} readings</text>
    <text x="220" y="238">Mean {f(t.mean)}</text>
    <text x="220" y="277">Variance {f(t.variance)}</text>
    <text x="220" y="308">SD {f(t.sd)}</text>
  </>;
}
function Split({t}:{t:Trial}){
  const X=(v:number)=>112+19*(v-t.a.mean);
  return <>
    {[t.a,t.b].map((g,i)=><g key={i} transform={"translate(0 "+(75+61*i)+")"}>
      <path className={s.axis} d={"M"+X(g.mean-g.sd)+" 0H"+X(g.mean+g.sd)}/>
      {[-1,1].map(z=><circle key={z} cx={X(g.mean+z*g.sd)} r="7" fill={i?copper:jade}/>)}
      <text x={X(g.mean)} y="-16">{i?"B":"A"} · {g.mean}</text>
    </g>)}
    <path data-centre className={s.guide} d={"M"+X(t.mean)+" 147v24"}/>
    <text x="220" y="200">Combined mean {f(t.mean)}</text>
    <text x="220" y="234">Within {f(t.within)} · between {f(t.between)}</text>
    <Bar a={t.within} b={t.between} top={41} y={252}/>
    <text x="220" y="310">Variance {f(t.variance)}</text>
  </>;
}
function Restore({t}:{t:Trial}){
  return <>
    <text x="220" y="60">Origin and mean of group B</text>
    <path className={s.axis} d="M49 109H391"/>
    <path className={s.span} d={"M"+(49+19*t.step)+" 86v46"}/>
    <circle data-origin cx={49+19*t.b.mean} cy="109" r="7" fill={jade}/>
    {[0,3,6,9,12,15,18].map(x=><text key={x} x={49+19*x} y="155">{x}</text>)}
    <text x="220" y="193">{t.c?"Coded square-sums":"Coded sums"}</text>
    <text x="220" y="225">A · {f(t.c?t.a.second:t.a.first)} · B · {f(t.c?t.b.second:t.b.first)}</text>
    <text x="220" y="266">Restored {t.c?"square-sums":"sums"}</text>
    <text x="220" y="303">{t.c?t.a.squares:t.a.sum} + {t.c?t.b.squares:t.b.sum} = {t.c?t.squares:t.sum}</text>
  </>;
}
export default function S1CombiningLab({model,values,change}:ActivityProps<S1CombiningModel>){
  const t=combiningTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1CombiningLabs[model].fields;
  const note=t.lever?"Each dot gives one observation its weight at the group mean. The triangle balances the beam.":
    t.target?"Each dot is one possible combined mean. The dashed line shows the target.":
    t.stack?"The left block is A. The second block is B. Each scale allows for the largest possible total in this sample.":
    t.split?"The dots mark one SD either side of each mean. The dashed mark shows the combined mean. The bar adds within and between variance.":
    "The tick marks the origin of B. The dot shows its mean. Subtract the origin from each value to code it.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.lever?<Balance t={t}/>:t.target?<Target t={t}/>:t.stack?<Moments t={t}/>:t.split?<Split t={t}/>:<Restore t={t}/>}
    </RailPlot>
    <p>{note} Figures are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>Next sample</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.lever?"Change gap":t.target?"Next target":t.split?"Change SD":c?"Show sums":"Show squares"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      <table>
        <caption>Original group summaries</caption>
        <thead><tr><th scope="col">Group</th><th scope="col">Size</th><th scope="col">Mean</th>
          <th scope="col">SD</th>{t.coded&&<th scope="col">Origin</th>}</tr></thead>
        <tbody>{[t.a,t.b].map((g,i)=><tr key={i}><th scope="row">{i?"B":"A"}</th>
          <td>{g.n}</td><td>{g.mean}</td><td>{g.sd}</td>{t.coded&&<td>{g.origin}</td>}</tr>)}</tbody>
      </table>
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-combining-report>{t.report}</p></>}
  </div>;
}
