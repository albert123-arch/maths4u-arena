import type {ActivityProps} from "@/lib/public-activities";
import {meanTrial,s2RateInferenceLabs,type S2RateInferenceModel} from "@/lib/public-s2-poisson-mean-variance-and-rate-tools";
import {FMStory} from "./fm-story";
import {ParameterPlot} from "./s2-parameter-plot";

export default function S2RateInferenceLab({model,values,change}:ActivityProps<S2RateInferenceModel>){
  const d=meanTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2RateInferenceLabs[model]} values={values} change={change}
    title={d.title} label={n=>"Trial mean = "+d.candidates[Math.round(n)]}
    steps={[["First trial",0],["Midpoint",8],["Last trial",16]]}
    draw={frame=>{
      const n=Math.round(frame),p=meanTrial(model,[n,values[1],values[2]]);
      return <ParameterPlot n={n} series={p.series} target={p.target}
        heading={p.measure+" · "+p.display} sub={"Target "+Number(p.target.toFixed(4))}
        ticks={[String(p.candidates[0]),String(p.candidates[8]),String(p.candidates[16])]} foot="Poisson mean"/>;
    }}/>;
}
