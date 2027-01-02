import type {ActivityProps} from "@/lib/public-activities";
import {approxTrial,s2ApproximateCountsLabs,type S2ApproximateCountsModel} from "@/lib/public-s2-approximating-tests-for-counts-tools";
import {FMStory} from "./fm-story";
import {TestPlot} from "./s2-test-plot";

export default function S2ApproximateCountsLab({model,values,change}:ActivityProps<S2ApproximateCountsModel>){
  const d=approxTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2ApproximateCountsLabs[model]} values={values} change={change}
    title={d.title} label={v=>approxTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=approxTrial(model,[Math.round(frame),values[1],values[2]]);
      return <TestPlot {...p}/>;
    }}/>;
}
