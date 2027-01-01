import type {ActivityProps} from "@/lib/public-activities";
import {infiniteTrial,s2InfiniteIntervalLabs,type S2InfiniteIntervalModel} from "@/lib/public-s2-densities-on-an-infinite-interval-tools";
import {FMStory} from "./fm-story";
import {DensityPlot} from "./s2-density-plot";

export default function S2InfiniteIntervalLab({model,values,change}:ActivityProps<S2InfiniteIntervalModel>){
  const d=infiniteTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2InfiniteIntervalLabs[model]} values={values} change={change}
    title={d.title} label={v=>infiniteTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=infiniteTrial(model,[Math.round(frame),values[1],values[2]]);
      return <DensityPlot from={p.from} to={p.to} value={p.value} windows={p.windows}
        heading={p.heading} detail={p.detail} foot={p.status} marker={p.marker} second={p.second} tail/>;
    }}/>;
}
