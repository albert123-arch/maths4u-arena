import type {ActivityProps} from "@/lib/public-activities";
import {normalMeanTrial,s2NormalMeansLabs,type S2NormalMeansModel} from "@/lib/public-s2-normal-sample-means-tools";
import {FMStory} from "./fm-story";
import {NormalPlot} from "./s2-normal-plot";
import {SampleHistogram} from "./s2-sample-histogram";

export default function S2NormalMeansLab({model,values,change}:ActivityProps<S2NormalMeansModel>){
  const d=normalMeanTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2NormalMeansLabs[model]} values={values} change={change}
    title={d.title} label={v=>normalMeanTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=normalMeanTrial(model,[Math.round(frame),values[1],values[2]]);
      if(p.exp)return <SampleHistogram {...p.exp} heading={p.heading} detail={p.detail} status={p.status}
        ticks={p.exp.binWidth===1?["10","20","30"]:["0","20","40"]}/>;
      return <NormalPlot {...p} sub={p.detail} foot={p.status}/>;
    }}/>;
}
