import type {ActivityProps} from "@/lib/public-activities";
import {countsTrial,s2CountEventsLabs,type S2CountEventsModel} from "@/lib/public-s2-poisson-probabilities-and-count-events-tools";
import {FMStory} from "./fm-story";
import {jade,copper} from "./am-vector-plane";
import {probabilityLabel as label} from "@/lib/public-s2-poisson";
import {CountPlot} from "./s2-count-plot";

export default function S2CountEventsLab({model,values,change}:ActivityProps<S2CountEventsModel>){
  const d=countsTrial(model,values),window=d.kind==="window";
  return <FMStory key={model} notes={d} activity={s2CountEventsLabs[model]} values={values} change={change}
    title={d.title} label={n=>(window?"Minutes = ":"Count = ")+Math.round(n)}
    steps={[["Start",0],["Middle",8],["End",16]]}
    draw={frame=>{
      const n=Math.round(frame),p=countsTrial(model,[n,values[1],values[2]]);
      if(p.kind==="mass")return <CountPlot title={"Mean = "+p.mean} detail={"P(X = "+n+") "+(p.prob<.00005?"":"≈ ")+label(p.prob)}
        bars={p.bars} selected={[n]} footer="Number of arrivals"/>;
      if(p.kind==="ratio"){
        const high=Math.max(p.prob,p.next);
        return <g>
          <text x="220" y="61">Mean = {p.mean}</text>
          {[p.prob,p.next].map((v,k)=><g key={k}>
            <text x="220" y={102+k*91}>P(X = {n+k}) {v<.00005?"":"≈ "}{label(v)}</text>
            <rect x="55" y={116+k*91} width={330*v/high} height="31" fill={k?copper:jade}/>
          </g>)}
          <text x="220" y="280">Next ÷ current = {Number(p.ratio.toFixed(4))}</text>
          <text x="220" y="312">Longer bar scaled to full width</text>
        </g>;
      }
      if(p.kind==="match")return <g>
        <text x="220" y="57">Mean = {p.mean}</text>
        {[p.wanted,p.prob].map((v,k)=><g key={k}>
          <rect x={29+200*k} y="92" width="182" height="126" rx="12" fill="none" stroke={k?copper:jade} strokeWidth="3"/>
          <text x={120+200*k} y="137">{k?"Count = "+n:"Target card"}</text>
          <text x={120+200*k} y="181">{label(v)}</text>
        </g>)}
        <text x="220" y="270">{p.target===n?"Match":p.prob>p.wanted?"Probability too high":"Probability too low"}</text>
        <text x="220" y="309">Check both sides of the peak</text>
      </g>;
      return <g>
        <text x="220" y="63">{window?"Expected count = "+p.mean:"Event: exactly "+p.target+" arrivals"}</text>
        {Array.from({length:16},(_,i)=>{
          const x=59+46*(i%8),y=121+58*Math.floor(i/8),fill=i<n?jade:"none";
          return window?<rect key={i} x={x-19} y={y-20} width="38" height="40" rx="4" fill={fill} stroke="currentColor"/>:
            <circle key={i} cx={x} cy={y} r="14" fill={fill} stroke="currentColor"/>;
        })}
        <text x="220" y="237">{window?"Each cell = 1 minute":n===p.target?"Event occurs":"Event does not occur"}</text>
        <text x="220" y="281">P(X = {p.target}) {p.wanted>0&&p.wanted<.00005?"":"≈ "}{label(p.wanted)}</text>
        <text x="220" y="312">{window?"Rate = "+p.rate+" per minute":"Mean = "+p.mean+" per interval"}</text>
      </g>;
    }}/>;
}
