import type {ActivityProps} from "@/lib/public-activities";
import {reconstructionTrial,s1ReconstructionLabs,type S1ReconstructionModel} from "@/lib/public-s1-reconstruction-tools";
import {codeLabel as f} from "@/lib/public-s1-coding-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof reconstructionTrial>;
function Bound({t}:{t:Trial}){
  const X=(z:number)=>46+6.4*z;
  return <>
    <text x="220" y="63">Count {t.n} · sum {t.S}</text>
    <text x="220" y="102">Lower bound {f(t.lower)}</text>
    <rect x={X(t.lower)} y="132" width={X(54)-X(t.lower)} height="35" fill={jade} opacity=".17"/>
    <path className={s.axis} d="M46 150H392"/>
    <path className={s.span} d={"M"+X(t.lower)+" 123v55"}/>
    <circle data-proposal cx={X(t.T)} cy="150" r="7" fill={t.gap<0?copper:jade}/>
    {[0,9,18,27,36,45,54].map(z=><text key={z} x={X(z)} y="201">{z}</text>)}
    <text x="220" y="248">Trial square-sum {t.T}</text>
    <text x="220" y="287">{t.feasibility}</text>
  </>;
}
function Signs({t}:{t:Trial}){
  const X=(z:number)=>220+33*z,Y=(v:number)=>193-4.3*v;
  return <>
    <text x="220" y="57">Count 4 · square-sum {t.T}</text>
    <path className={s.axis} d="M50 193H390M220 73V259"/>
    <polyline className={s.line} points={Array.from({length:101},(_,j)=>X(j/10-5)+","+Y((j/10-5)**2)).join(" ")}/>
    <path className={s.other} d={"M48 "+Y(t.square)+"H392"}/>
    {t.roots.map(r=><circle key={r} data-accepted={String(t.keep(r))} cx={X(r)} cy={Y(t.square)} r="7"
      stroke={copper} strokeWidth="3" fill={t.keep(r)?copper:"none"}/>)}
    <text x="53" y="217">−5</text><text x="388" y="217">5</text>
    <text x="220" y="282">{t.condition} · square {f(t.square)}</text>
    <text x="220" y="314">Means · {t.means.map(f).join(", ")||"none"}</text>
  </>;
}
function Counts({t}:{t:Trial}){
  const X=(v:number)=>51+30*(v-1);
  const y0=Math.min(-4,t.residual(Math.min(12,Math.max(1,t.c?t.T/(2*t.c):12)))),y1=Math.max(5,t.residual(1),t.residual(12));
  const Y=(v:number)=>219-139*(v-y0)/(y1-y0);
  return <>
    <text x="220" y="58">Sum {t.S} · square-sum {t.T} · variance {t.c}</text>
    <path className={s.axis} d={"M37 "+Y(0)+"H400"}/>
    <polyline className={s.line} points={Array.from({length:111},(_,i)=>X(1+i/10)+","+Y(t.residual(1+i/10))).join(" ")}/>
    {Array.from({length:12},(_,i)=>i+1).map(n=><g key={n}>
      <circle data-fit={String(t.possible(n))} cx={X(n)} cy={Y(t.residual(n))} r={n===t.n?8:4} fill={n===t.n?copper:jade}/>
      <text x={X(n)} y="247">{n}</text>
    </g>)}
    <text x="220" y="282">Residual {f(t.residual(t.n))}</text>
    <text x="220" y="313">Valid counts · {t.matches.join(", ")||"none"}</text>
  </>;
}
function Origin({t}:{t:Trial}){
  const X=(v:number)=>49+19*v;
  return <>
    <text x="220" y="58">Four readings · mean {t.mean} · SD 2</text>
    <text x="220" y="99">Origins satisfying each condition</text>
    {[0,1].map((row)=><g key={row} transform={"translate(0 "+(139+77*row)+")"}>
      <path className={s.axis} d="M49 0H391"/>
      {(row?[...new Set([t.mean-Math.sqrt((t.E-16)/4),t.mean+Math.sqrt((t.E-16)/4)])]:t.c>=2?[]:[t.mean-t.D/4]).map(z=>
        <circle data-candidate key={z} cx={X(z)} r="7" fill={jade}/>)}
      {row===0&&t.c>=2&&<rect x="49" y="-6" width={t.c===2?342:t.mean*19} height="12" fill={jade} opacity=".22"/>}
      <path className={s.span} d={"M"+X(t.step)+" -15v30"}/>
      <text x="220" y="39">{row?"Square-sum":"Sum"} · target {row?t.E:t.signed} · trial {row?t.e(t.step):f(t.d(t.step))}</text>
    </g>)}
    {[0,3,6,9,12,15,18].map(x=><text key={x} x={X(x)} y="288">{x}</text>)}
    <text x="220" y="317">{t.agree?"Both match":"Check both rows"}</text>
  </>;
}
function Witness({t}:{t:Trial}){
  const X=(v:number)=>50+(v+6)*17;
  return <>
    <text x="220" y="58">Mean {t.c} · count {t.n}</text>
    <path className={s.guide} d={"M"+X(t.c)+" 72v123"}/>
    {t.values.map((x,i)=><circle data-value key={i} cx={X(x)} cy={178-17*t.values.slice(0,i).filter(z=>z===x).length} r="7"
      fill={i===0||i===t.n-1?copper:jade}/>)}
    <path className={s.axis} d="M50 190H390"/>
    {[-6,-2,2,6,10,14].map(x=><text key={x} x={X(x)} y="215">{f(x)}</text>)}
    <text x="220" y="250">Values · {t.values.map(f).join(", ")}</text>
    <text x="220" y="282">Sum {t.stats.sum} · squares {t.stats.squares}</text>
    <text x="220" y="313">Excess {2*t.step**2}</text>
  </>;
}
export default function S1ReconstructionLab({model,values,change}:ActivityProps<S1ReconstructionModel>){
  const t=reconstructionTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],,[,min,max]]=s1ReconstructionLabs[model].fields;
  const note=t.bound?"The shaded part includes the smallest possible square-sum for these real readings.":
    t.branches?"Horizontal position is the mean. Height is its square. Filled points meet the sign condition. Open points fail it.":
    t.counts?"The horizontal axis gives the count. The curve shows the residual. The larger dot tests one integer.":
    t.lost?"On the same origin scale, dots mark solutions. Shading shows a range. The ticks test a common origin.":
    "The two outer readings balance about the fixed mean. Repeated entries stack vertically.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.bound?<Bound t={t}/>:t.branches?<Signs t={t}/>:t.counts?<Counts t={t}/>:t.lost?<Origin t={t}/>:<Witness t={t}/>}
    </RailPlot>
    <p>{note} Figures are rounded where needed.</p>
    <div>
      <button type="button" onClick={()=>change(1,k===3?1:k+1)}>Next sample</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.bound?"Next count":t.branches?"Change sign test":
        t.counts?"Next variance":t.lost?"Change report":"Next mean"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      {t.counts&&<p>Residual = variance times count squared, minus square-sum times count, plus the squared sum.</p>}
      {t.lost&&<p>Predicted square-sum = 16 + four times the squared distance from the mean to the trial origin.</p>}
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-reconstruction-report>{t.report}</p></>}
  </div>;
}
