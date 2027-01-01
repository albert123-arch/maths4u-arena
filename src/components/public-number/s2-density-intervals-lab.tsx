import type {ActivityProps} from "@/lib/public-activities";
import {intervalTrial,s2DensityIntervalLabs,type S2DensityIntervalModel} from "@/lib/public-s2-density-intervals-tools";
import {FMStory} from "./fm-story";
import {DensityPlot} from "./s2-density-plot";

export default function S2DensityIntervalLab({model,values,change}:ActivityProps<S2DensityIntervalModel>){
  const d=intervalTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2DensityIntervalLabs[model]} values={values} change={change}
    title={d.title} label={v=>intervalTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=intervalTrial(model,[Math.round(frame),values[1],values[2]]);
      return <DensityPlot from={p.from} to={p.to} value={p.value} windows={p.windows}
        heading={p.heading} detail={p.detail} foot={p.status} marker={p.marker} second={p.second} start={p.start} end={p.end}/>;
    }}/>;
}
