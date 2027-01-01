import type {ActivityProps} from "@/lib/public-activities";
import {momentTrial,s2DensityMomentsLabs,type S2DensityMomentsModel} from "@/lib/public-s2-density-mean-and-variance-tools";
import {FMStory} from "./fm-story";
import {ParameterPlot} from "./s2-parameter-plot";
import {DensityPlot} from "./s2-density-plot";

export default function S2DensityMomentsLab({model,values,change}:ActivityProps<S2DensityMomentsModel>){
  const d=momentTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2DensityMomentsLabs[model]} values={values} change={change}
    title={d.title} label={v=>momentTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=momentTrial(model,[Math.round(frame),values[1],values[2]]);
      if(p.kind==="scale")return <ParameterPlot n={Math.round(frame)} series={p.series} other={p.other}
        ticks={["−4","0","4"]} heading={p.heading} sub={p.detail} foot={p.status}/>;
      return <DensityPlot from={p.from} to={p.to} value={p.value} windows={p.windows}
        heading={p.heading} detail={p.detail} foot={p.status} marker={p.marker} />;
    }}/>;
}
