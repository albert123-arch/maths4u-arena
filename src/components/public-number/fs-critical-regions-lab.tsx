import type {ActivityProps} from "@/lib/public-activities";
import {criticalTrial,fsCriticalRegionsLabs,type FSCriticalRegionsModel} from "@/lib/public-fs-critical-regions-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSCriticalRegionsLab({model,values,change}:ActivityProps<FSCriticalRegionsModel>){
  return <StatisticsLab trial={criticalTrial(model,values)} activity={fsCriticalRegionsLabs[model]} values={values} change={change}/>;
}
