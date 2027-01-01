import type {ActivityProps} from "@/lib/public-activities";
import {meanIntervalTrial,s2MeanIntervalsLabs,type S2MeanIntervalsModel} from "@/lib/public-s2-confidence-intervals-for-a-mean-tools";
import {FMStory} from "./fm-story";
import {NormalPlot} from "./s2-normal-plot";
import {ConfidencePlot} from "./s2-confidence-plot";

export default function S2MeanIntervalsLab({model,values,change}:ActivityProps<S2MeanIntervalsModel>){
  const d=meanIntervalTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2MeanIntervalsLabs[model]} values={values} change={change}
    title={d.title} label={v=>meanIntervalTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=meanIntervalTrial(model,[Math.round(frame),values[1],values[2]]);
      if(p.kind==="area")return <NormalPlot mean={0} sd={1} low={-p.z} high={p.z} outside={p.outside}
        heading={p.heading} sub={p.detail} foot={p.status}/>;
      return <ConfidencePlot {...p}/>;
    }}/>;
}
