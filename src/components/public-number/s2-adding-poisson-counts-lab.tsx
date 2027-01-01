import type {ActivityProps} from "@/lib/public-activities";
import {poolTrial,s2PoissonTotalsLabs,type S2PoissonTotalsModel} from "@/lib/public-s2-adding-poisson-counts-tools";
import {FMStory} from "./fm-story";
import {CountPlot} from "./s2-count-plot";
import {jade,copper} from "./am-vector-plane";
import {probabilityLabel} from "@/lib/public-s2-poisson";

export default function S2PoissonTotalsLab({model,values,change}:ActivityProps<S2PoissonTotalsModel>){
  const d=poolTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2PoissonTotalsLabs[model]} values={values} change={change}
    title={d.title} label={v=>{
      const p=poolTrial(model,[Math.round(v),values[1],values[2]]);
      return p.kind==="duration"?"B · "+p.minutes+" min":p.kind==="overlap"?"Common mean "+p.shared:"Mean of X = "+p.A;
    }}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=poolTrial(model,[Math.round(frame),values[1],values[2]]);
      if(p.kind==="duration"){
        return <g data-time={p.minutes}>
          <text x="220" y="51">{"A · 30 min and B · "+p.minutes+" min"}</text>
          {[p.A,p.B,p.A+p.B].map((v,k)=>{
            const y=110+65*k;
            return <g key={k}>
              <text x="31" y={y+6}>{["A","B","T"][k]}</text>
              <rect x="56" y={y-15} width="264" height="30" fill="none" stroke="currentColor"/>
              <rect x="56" y={y-15} width={33*v} height="30" fill={k===1?copper:jade}/>
              {k===2&&<rect x={56+33*p.A} y={y-15} width={33*p.B} height="30" fill={copper}/>}
              <text x="374" y={y+6}>{v}</text>
            </g>;
          })}
          <text x="220" y="310">{"P(no events) ≈ "+probabilityLabel(p.probability)}</text>
        </g>;
      }
      return <CountPlot bars={p.bars} selected={p.selected} compare={p.compare} title={p.summary}
        detail={p.event+" · "+probabilityLabel(p.probability)}
        footer={p.kind==="given"?"Count from X":p.compare?"Count · outlines show Poisson":"Combined count"}/>;
    }}/>;
}
