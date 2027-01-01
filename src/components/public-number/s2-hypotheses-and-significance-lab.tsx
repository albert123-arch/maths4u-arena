import type {ActivityProps} from "@/lib/public-activities";
import {hypothesisTrial,s2HypothesesLabs,type S2HypothesesModel} from "@/lib/public-s2-hypotheses-and-significance-tools";
import {FMStory} from "./fm-story";
import {TestPlot} from "./s2-test-plot";

export default function S2HypothesesLab({model,values,change}:ActivityProps<S2HypothesesModel>){
  const d=hypothesisTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2HypothesesLabs[model]} values={values} change={change}
    title={d.title} label={v=>hypothesisTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=hypothesisTrial(model,[Math.round(frame),values[1],values[2]]);
      if(p.kind==="claim")return <g>
        <text x="220" y="57">{p.heading}</text>
        <text x="220" y="87">{p.detail}</text>
        <rect x="62" y="116" width="316" height="149" rx="12" fill="none" stroke="currentColor" strokeWidth="2"/>
        <text x="220" y="168">{"H₀  "+p.h0}</text>
        <text x="220" y="225">{"H₁  "+(p.reveal?p.h1:"?")}</text>
        <text x="220" y="308">{p.status}</text>
      </g>;
      return <TestPlot {...p}/>;
    }}/>;
}
