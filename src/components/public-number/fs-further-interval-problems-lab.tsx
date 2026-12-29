import type {ActivityProps} from "@/lib/public-activities";
import {intervalProblemsTrial,fsIntervalProblemsLabs,type FSIntervalProblemsModel} from "@/lib/public-fs-further-interval-problems-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSIntervalProblemsLab({model,values,change}:ActivityProps<FSIntervalProblemsModel>){
  return <StatisticsLab trial={intervalProblemsTrial(model,values)} activity={fsIntervalProblemsLabs[model]} values={values} change={change}/>;
}
