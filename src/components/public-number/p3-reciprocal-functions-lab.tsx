import type {ActivityProps} from "@/lib/public-activities";
import {p3ReciprocalFunctionsLabs,reciprocalFunctionsTrial,type P3ReciprocalFunctionsModel} from "@/lib/public-p3-reciprocal-functions-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof reciprocalFunctionsTrial>;
function PairPlot({t}:{t:Trial}){
  const X=(x:number)=>64+(x-t.first)*.88,Y=(y:number)=>166-29*y;
  const curve=(key:"base"|"ratio")=>{
    let pen=false,d="";
    for(let i=0;i<=720;i++){
      const a=t.first+i/2,v=t.pair(a)[key];
      if(v===null||Math.abs(v)>4.25){pen=false;continue;}
      d+=(pen?"L":"M")+X(a)+" "+Y(v);
      pen=true;
    }
    return d;
  };
  return <g>
    {[-4,-2,0,2,4].map(v=><g key={v}>
      <path d={"M64 "+Y(v)+"H381"} className={v?s.grid:s.axis}/>
      <text x="42" y={Y(v)+6}>{v}</text>
    </g>)}
    {[0,90,180,270,360].map(x=>x+t.first).map(a=><g key={a}>
      <path className={t.pair(a).ratio===null?s.guide:s.grid} d={"M"+X(a)+" 43V289"}/>
      <text x={X(a)} y="309">{a}°</text>
    </g>)}
    {t.index===1&&<path className={s.other} data-comparison={t.other} d={curve("base")}/>}
    <path className={s.line} data-branches={t.name} d={curve("ratio")}/>
    <path stroke={jade} strokeWidth="2" opacity=".55" d={"M"+X(t.angle)+" 44V289"}/>
    {t.index===1&&t.base!==null&&<circle cx={X(t.angle)} cy={Y(t.base)} r="5" fill={copper}/>}
    {t.ratio!==null&&<circle data-ratio-point cx={X(t.angle)} cy={Y(t.ratio)} r="7" className={s.partner}/>}
  </g>;
}
function IdentityBars({t}:{t:Trial}){
  if(t.ratio===null)return <g>
    <text x="220" y="130">The divisor is zero.</text>
    <text x="220" y="175">Change the angle before dividing.</text>
  </g>;
  const width=308/(t.ratio**2);
  return <g>
    <text x="220" y="92">{t.name}²</text>
    <rect x="66" y="110" width="308" height="40" rx="3" fill={jade}/>
    <rect x="66" y="187" width={width} height="40" fill={copper}/>
    <rect x={66+width} y="187" width={Math.max(0,308-width)} height="40" fill={jade}/>
    <text x={66+width/2} y="253">1</text>
    {width<307&&<text x={220+width/2} y="253">{t.k?"cot²":"tan²"}</text>}
    <path className={s.guide} d="M66 96V230M374 96V230"/>
  </g>;
}

export default function P3ReciprocalFunctionsLab({model,values,change}:ActivityProps<P3ReciprocalFunctionsModel>){
  const t=reciprocalFunctionsTrial(model,values),x=220+108*t.cos,y=168-108*t.sin;
  const fields=p3ReciprocalFunctionsLabs[model].fields;
  const next=(i:number)=>change(i,values[i]===fields[i][2]?fields[i][1]:values[i]+1);
  return <div className={s.lab}>
    <p><LessonFormula tex={t.expression}/></p>
    <RailPlot title={t.title} desc={[t.expression,t.caption,t.report].join(". ")} caption={t.caption}
      lo={0} hi={24} probe={t.probe} move={v=>change(0,v)}>
      {t.graph?<PairPlot t={t}/>:t.identity?<IdentityBars t={t}/>:<g>
        <path className={s.axis} d="M84 168H356M220 43V294"/>
        <text x="379" y="174">cos</text><text x="246" y="49">sin</text>
        <circle cx="220" cy="168" r="108" className={s.grid}/>
        <path className={s.other} d={"M220 "+y+"H"+x+"V168"}/>
        <path className={s.line} d={"M220 168L"+x+" "+y}/>
        <circle cx={x} cy={y} r="7" className={s.partner}/>
      </g>}
      <text x="220" y={t.graph?331:318}>{t.state}</text>
    </RailPlot>
    <p>{t.graph?"Follow the solid "+t.name+" curve. Vertical dashed lines are its asymptotes. "+(t.index?"Compare with the dashed "+t.other+" graph.":""):
      t.wheel?"Project the moving point onto the axes to read the denominator.":
      "The lower bar splits the squared reciprocal into one and the remaining square."}</p>
    <div>
      <button type="button" onClick={()=>next(1)}>{t.graph?"Toggle comparison":t.identity?"Swap divisor":"Next ratio"}</button>
      <button type="button" onClick={()=>next(2)}>Change turn</button>
    </div>
    <Modes view={t.view} choose={v=>change(3,v)}/>
    {t.view>0&&<><p>{t.hint}</p><p><LessonFormula tex={t.formula}/></p></>}
    {t.view===2&&<p data-ratio-report>{t.report} Values are shown to at most four decimal places.</p>}
  </div>;
}
