import type {ActivityProps} from "@/lib/public-activities";
import {meanIntervalTrial,fsMeanIntervalLabs,type FSMeanIntervalModel} from "@/lib/public-fs-confidence-intervals-for-one-mean-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSMeanIntervalLab({model,values,change}:ActivityProps<FSMeanIntervalModel>){
  return <StatisticsLab trial={meanIntervalTrial(model,values)} activity={fsMeanIntervalLabs[model]} values={values} change={change}/>;
}
