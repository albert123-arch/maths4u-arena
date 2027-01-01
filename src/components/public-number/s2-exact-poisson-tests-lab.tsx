import type {ActivityProps} from "@/lib/public-activities";
import {poissonTestTrial,s2PoissonTestsLabs,type S2PoissonTestsModel} from "@/lib/public-s2-exact-poisson-tests-tools";
import {FMStory} from "./fm-story";
import {CriticalBars} from "./s2-critical-bars";

export default function S2PoissonTestsLab({model,values,change}:ActivityProps<S2PoissonTestsModel>){
  const d=poissonTestTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2PoissonTestsLabs[model]} values={values} change={change}
    title={d.title} label={v=>poissonTestTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=poissonTestTrial(model,[Math.round(frame),values[1],values[2]]);
      return <CriticalBars {...p}/>;
    }}/>;
}
