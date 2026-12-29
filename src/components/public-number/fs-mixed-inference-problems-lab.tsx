import type {ActivityProps} from "@/lib/public-activities";
import {inferenceProblemsTrial,fsInferenceProblemsLabs,type FSInferenceProblemsModel} from "@/lib/public-fs-mixed-inference-problems-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSInferenceProblemsLab({model,values,change}:ActivityProps<FSInferenceProblemsModel>){
  return <StatisticsLab trial={inferenceProblemsTrial(model,values)} activity={fsInferenceProblemsLabs[model]} values={values} change={change}/>;
}
