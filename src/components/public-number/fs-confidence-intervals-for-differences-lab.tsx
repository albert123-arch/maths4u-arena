import type {ActivityProps} from "@/lib/public-activities";
import {gapIntervalTrial,fsGapIntervalLabs,type FSGapIntervalModel} from "@/lib/public-fs-confidence-intervals-for-differences-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSGapIntervalLab({model,values,change}:ActivityProps<FSGapIntervalModel>){
  return <StatisticsLab trial={gapIntervalTrial(model,values)} activity={fsGapIntervalLabs[model]} values={values} change={change}/>;
}
