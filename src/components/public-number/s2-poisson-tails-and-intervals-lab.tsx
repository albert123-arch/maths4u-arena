import type {ActivityProps} from "@/lib/public-activities";
import {intervalTrial,s2CountIntervalsLabs,type S2CountIntervalsModel} from "@/lib/public-s2-poisson-tails-and-intervals-tools";
import {FMStory} from "./fm-story";
import {probabilityLabel} from "@/lib/public-s2-poisson";
import {CountPlot} from "./s2-count-plot";

export default function S2CountIntervalsLab({model,values,change}:ActivityProps<S2CountIntervalsModel>){
  const d=intervalTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2CountIntervalsLabs[model]} values={values} change={change}
    title={d.title} label={n=>"Count setting = "+Math.round(n)}
    steps={[["Zero",0],["At the mean",d.mean],["Far tail",10]]}
    draw={frame=>{
      const p=intervalTrial(model,[Math.round(frame),values[1],values[2]]);
      return <CountPlot bars={p.weights} selected={p.selected} title={"Poisson mean "+p.mean+" · "+p.event}
        detail={"Probability: "+probabilityLabel(p.p)} footer="Arrows mark included counts"/>;
    }}/>;
}
