import type {ActivityProps} from "@/lib/public-activities";
import {populationTrial,s2PopulationsLabs,type S2PopulationsModel} from "@/lib/public-s2-populations-and-samples-tools";
import {FMStory} from "./fm-story";
import {SampleGrid} from "./s2-sample-grid";

export default function S2PopulationsLab({model,values,change}:ActivityProps<S2PopulationsModel>){
  const d=populationTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2PopulationsLabs[model]} values={values} change={change}
    title={d.title} label={v=>populationTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=populationTrial(model,[Math.round(frame),values[1],values[2]]);
      return <SampleGrid {...p}/>;
    }}/>;
}
