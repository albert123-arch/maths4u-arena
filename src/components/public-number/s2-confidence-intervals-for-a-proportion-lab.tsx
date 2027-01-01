import type {ActivityProps} from "@/lib/public-activities";
import {proportionTrial,s2ProportionIntervalsLabs,type S2ProportionIntervalsModel} from "@/lib/public-s2-confidence-intervals-for-a-proportion-tools";
import {FMStory} from "./fm-story";
import {ParameterPlot} from "./s2-parameter-plot";
import {ConfidencePlot} from "./s2-confidence-plot";

export default function S2ProportionIntervalsLab({model,values,change}:ActivityProps<S2ProportionIntervalsModel>){
  const d=proportionTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2ProportionIntervalsLabs[model]} values={values} change={change}
    title={d.title} label={v=>proportionTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=proportionTrial(model,[Math.round(frame),values[1],values[2]]);
      if(p.kind==="precision")return <ParameterPlot n={Math.round(frame)} series={p.series} ticks={["0.1","0.5","0.9"]}
        heading={p.heading} sub={p.detail} foot={p.status}/>;
      return <ConfidencePlot {...p}/>;
    }}/>;
}
