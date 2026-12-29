import type {ActivityProps} from "@/lib/public-activities";
import {specifiedTrial,fsChiSpecifiedLabs,type FSChiSpecifiedModel} from "@/lib/public-fs-specified-discrete-models-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSChiSpecifiedLab({model,values,change}:ActivityProps<FSChiSpecifiedModel>){
  return <StatisticsLab trial={specifiedTrial(model,values)} activity={fsChiSpecifiedLabs[model]} values={values} change={change}/>;
}
