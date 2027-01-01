import type {ActivityProps} from "@/lib/public-activities";
import {binomialTestTrial,s2BinomialTestsLabs,type S2BinomialTestsModel} from "@/lib/public-s2-exact-binomial-tests-tools";
import {FMStory} from "./fm-story";
import {CriticalBars} from "./s2-critical-bars";

export default function S2BinomialTestsLab({model,values,change}:ActivityProps<S2BinomialTestsModel>){
  const d=binomialTestTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2BinomialTestsLabs[model]} values={values} change={change}
    title={d.title} label={v=>binomialTestTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=binomialTestTrial(model,[Math.round(frame),values[1],values[2]]);
      return <CriticalBars {...p}/>;
    }}/>;
}
