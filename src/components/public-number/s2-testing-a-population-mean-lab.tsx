import type {ActivityProps} from "@/lib/public-activities";
import {meanTestTrial,s2MeanTestLabs,type S2MeanTestModel} from "@/lib/public-s2-testing-a-population-mean-tools";
import {FMStory} from "./fm-story";
import {TestPlot} from "./s2-test-plot";

export default function S2MeanTestLab({model,values,change}:ActivityProps<S2MeanTestModel>){
  const d=meanTestTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2MeanTestLabs[model]} values={values} change={change}
    title={d.title} label={v=>meanTestTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=meanTestTrial(model,[Math.round(frame),values[1],values[2]]);
      return <TestPlot {...p}/>;
    }}/>;
}
