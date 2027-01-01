import type {ActivityProps} from "@/lib/public-activities";
import {limitTrial,s2CentralLimitLabs,type S2CentralLimitModel} from "@/lib/public-s2-central-limit-theorem-tools";
import {FMStory} from "./fm-story";
import {NormalPlot} from "./s2-normal-plot";
import {SampleHistogram} from "./s2-sample-histogram";

export default function S2CentralLimitLab({model,values,change}:ActivityProps<S2CentralLimitModel>){
  const d=limitTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2CentralLimitLabs[model]} values={values} change={change}
    title={d.title} label={v=>limitTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=limitTrial(model,[Math.round(frame),values[1],values[2]]);
      if(p.exp)return <SampleHistogram {...p.exp} heading={p.heading} detail={p.detail} status={p.status}
        ticks={p.fixed?["0","12","24"]:["−4","0","4"]}/>;
      return <NormalPlot {...p} sub={p.detail} foot={p.status}/>;
    }}/>;
}
