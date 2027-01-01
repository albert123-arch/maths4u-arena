import type {ActivityProps} from "@/lib/public-activities";
import {regionTrial,s2RegionsLabs,type S2RegionsModel} from "@/lib/public-s2-critical-regions-tools";
import {FMStory} from "./fm-story";
import {CriticalBars} from "./s2-critical-bars";

export default function S2RegionsLab({model,values,change}:ActivityProps<S2RegionsModel>){
  const d=regionTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2RegionsLabs[model]} values={values} change={change}
    title={d.title} label={v=>regionTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=regionTrial(model,[Math.round(frame),values[1],values[2]]);
      return <CriticalBars {...p}/>;
    }}/>;
}
