import type {ActivityProps} from "@/lib/public-activities";
import {mixTrial,s2NormalMixLabs,type S2NormalMixModel} from "@/lib/public-s2-combining-normal-variables-tools";
import {FMStory} from "./fm-story";
import {NormalPlot} from "./s2-normal-plot";
import {probabilityLabel} from "@/lib/public-s2-poisson";

export default function S2NormalMixLab({model,values,change}:ActivityProps<S2NormalMixModel>){
  const d=mixTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2NormalMixLabs[model]} values={values} change={change}
    title={d.title} label={v=>{
      const p=mixTrial(model,[Math.round(v),values[1],values[2]]);
      return p.kind==="batch"?"Batch size "+p.m:p.kind==="limit"?"Area "+p.target:
        (p.kind==="sum"&&values[2]?"Centre ":"Cut ")+p.cut;
    }}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=mixTrial(model,[Math.round(frame),values[1],values[2]]);
      return <NormalPlot mean={p.mean} sd={p.sd} low={p.low} high={p.high}
        heading={p.event+" · area "+probabilityLabel(p.probability)}
        sub={"Mean "+p.mean+" · variance "+p.variance} foot={p.foot}/>;
    }}/>;
}
