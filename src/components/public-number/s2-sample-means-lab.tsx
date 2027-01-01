import type {ActivityProps} from "@/lib/public-activities";
import {meansTrial,s2SamplingMeansLabs,type S2SamplingMeansModel} from "@/lib/public-s2-sample-means-tools";
import {FMStory} from "./fm-story";
import {ParameterPlot} from "./s2-parameter-plot";
import {CountPlot} from "./s2-count-plot";

export default function S2SamplingMeansLab({model,values,change}:ActivityProps<S2SamplingMeansModel>){
  const d=meansTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2SamplingMeansLabs[model]} values={values} change={change}
    title={d.title} label={v=>meansTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=meansTrial(model,[Math.round(frame),values[1],values[2]]);
      if(p.kind==="error"||p.kind==="variance")return <ParameterPlot n={Math.round(frame)}
        series={p.series} other={p.showSum?p.other:undefined} target={p.kind==="error"?p.goal:undefined}
        ticks={["1","9","17"]} heading={p.heading} sub={p.detail} foot={p.status}/>;
      return <CountPlot bars={p.bars} selected={p.selected} title={p.heading} detail={p.detail} footer={p.status}/>;
    }}/>;
}
