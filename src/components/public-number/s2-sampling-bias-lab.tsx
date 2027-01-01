import type {ActivityProps} from "@/lib/public-activities";
import {surveyTrial,s2SurveyBiasLabs,type S2SurveyBiasModel} from "@/lib/public-s2-sampling-bias-tools";
import {FMStory} from "./fm-story";
import {ParameterPlot} from "./s2-parameter-plot";
import {SampleGrid} from "./s2-sample-grid";

export default function S2SurveyBiasLab({model,values,change}:ActivityProps<S2SurveyBiasModel>){
  const d=surveyTrial(model,values);
  return <FMStory key={model} notes={d} activity={s2SurveyBiasLabs[model]} values={values} change={change}
    title={d.title} label={v=>surveyTrial(model,[Math.round(v),values[1],values[2]]).parameter}
    steps={[["First",0],["Middle",8],["Last",16]]}
    draw={frame=>{
      const p=surveyTrial(model,[Math.round(frame),values[1],values[2]]);
      if(p.kind==="precision")return <ParameterPlot n={Math.round(frame)} series={p.series} other={p.other} target={.5}
        ticks={["1","9","17"]} heading={p.heading} sub={p.detail} foot={p.status} lo={0} hi={1}/>;
      return <SampleGrid {...p}/>;
    }}/>;
}
