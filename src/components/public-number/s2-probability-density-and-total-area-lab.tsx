import type {ActivityProps} from "@/lib/public-activities";
import {densityTrial,s2DensityAreaLabs,type S2DensityAreaModel} from "@/lib/public-s2-probability-density-and-total-area-tools";
import {FMStory} from "./fm-story";
import {DensityPlot} from "./s2-density-plot";

export default function S2DensityAreaLab({model,values,change}:ActivityProps<S2DensityAreaModel>){
  const d=densityTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2DensityAreaLabs[model]} values={values} change={change}
    title={d.title} label={v=>densityTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=densityTrial(model,[Math.round(frame),values[1],values[2]]);
      return <DensityPlot from={p.from} to={p.to} value={p.value} windows={p.windows}
        heading={p.heading} detail={p.detail} foot={p.status} marker={p.marker} end={p.extent} top={p.top}/>;
    }}/>;
}
