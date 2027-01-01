import type {ActivityProps} from "@/lib/public-activities";
import {percentileTrial,s2AreaQuantilesLabs,type S2AreaQuantilesModel} from "@/lib/public-s2-percentiles-by-area-tools";
import {FMStory} from "./fm-story";
import {DensityPlot} from "./s2-density-plot";

export default function S2AreaQuantilesLab({model,values,change}:ActivityProps<S2AreaQuantilesModel>){
  const d=percentileTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2AreaQuantilesLabs[model]} values={values} change={change}
    title={d.title} label={v=>percentileTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=percentileTrial(model,[Math.round(frame),values[1],values[2]]);
      return <DensityPlot from={p.from} to={p.to} value={p.value} windows={p.windows}
        heading={p.heading} detail={p.detail} foot={p.status} marker={p.marker} second={p.second}/>;
    }}/>;
}
