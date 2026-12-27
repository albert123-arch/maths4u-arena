import type {ActivityProps} from "@/lib/public-activities";
import {chainTrial,type AmChainPowersModel} from "@/lib/public-am-chain-powers-tools";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {CalculusPlot} from "./am-calculus-plot";
import s from "./curve-plane.module.css";

type Reading=ReturnType<typeof chainTrial>;
function Stages({d}:{d:Reading}){
  const y=d.y??0;
  return <>
    {["x","u","y"].map((label,i)=>{
      const t=75+104*i;
      return <g key={label}>
        <rect x="65" y={t-27} width="135" height="54" rx="9" className={s.line}/>
        <text x="132" y={t+6}>{label} = {d.view||!i?decimal([d.x,d.u,y][i]):"?"}</text>
        {i<2&&<>
          <path d={"M132 "+(t+29)+"v42m-8 -8l8 8 8 -8"} className={s.axis}/>
          <text x="297" y={t+39}>{i?"Outer rate":"Inner rate"}</text>
          <text x="297" y={t+66}>{d.view?decimal(i?d.outer!:d.inner):"?"}</text>
        </>}
      </g>;
    })}
  </>;
}
function Comparison({d}:{d:Reading}){
  const scale=140/Math.max(1,Math.abs(d.outer!),Math.abs(d.m!));
  return <>
    {["Outer rate only","Both factors"].map((label,i)=>{
      const t=81+140*i,k=i?d.m!:d.outer!;
      return <g key={label}>
        <text x="220" y={t}>{label}</text>
        <path d={"M65 "+(t+42)+"H375M220 "+(t+22)+"v40"} className={s.axis}/>
        <path d={"M220 "+(t+42)+"h"+k*scale} stroke={i?"var(--jade)":"var(--copper)"} strokeWidth="8"/>
        <circle cx={220+k*scale} cy={t+42} r="7" className={s.dot} data-rate={i}/>
        <text x="220" y={t+90}>{d.view?decimal(k):"?"}</text>
      </g>;
    })}
  </>;
}
function InnerGraph({d}:{d:Reading}){
  const limit=Math.ceil(1.12*Math.max(...Array.from({length:9},(_,i)=>Math.abs(d.value(i-4)))));
  return <>
    <CalculusPlot top={52} bottom={252} name="u" radius={4} limit={limit}
      lines={[{value:d.value,style:"curve"},{value:t=>d.u+(t-d.x)*d.inner,style:"tangent"}]}
      points={[{x:d.x,y:d.u,guide:true}]}/>
    <text x="220" y="305" data-inner>{d.view?"Height "+decimal(d.u)+" · slope "+decimal(d.inner):"Read the height and slope"}</text>
  </>;
}

export default function AmChainPowersLab({model,values:v,change}:ActivityProps<AmChainPowersModel>){
  const d=chainTrial(model,v);
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+" · "+(d.view===2?d.report:d.guide)}
      lo={-3} hi={3} probe={d.x} move={n=>change(0,n)} caption={"x = "+decimal(d.x)}>
      {d.wrong?<Comparison d={d}/>:d.linear?<Stages d={d}/>:<InnerGraph d={d}/>}
    </RailPlot>
    <p><LessonFormula tex={d.rule}/></p>
    <div>
      {d.linear?<button type="button" onClick={()=>change(1,-v[1])}>Reverse slope</button>:
        <button type="button" onClick={()=>change(1,v[1]%12+1)}>Next inner rule</button>}
      {d.root&&<button type="button" onClick={()=>change(2,v[2]%3+1)}>Next outer rule</button>}
      <button type="button" onClick={()=>change(0,d.x===3?-3:d.x+1)}>Next input</button>
    </div>
    <p>{d.guide}</p>
    <Modes view={d.view} choose={n=>change(v.length-1,n)}/>
    {d.view>0&&<p>{d.special?<LessonFormula tex="y=|x|^3"/>:d.m===null?"Check where the function is defined and what happens at a boundary.":<LessonFormula tex={d.factors}/>}</p>}
    {d.view===2&&<p data-chain-report>{d.report}</p>}
  </div>;
}
