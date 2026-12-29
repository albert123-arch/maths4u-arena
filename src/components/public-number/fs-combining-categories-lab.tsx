import type {ActivityProps} from "@/lib/public-activities";
import {chiPoolingTrial,fsChiPoolingLabs,type FSChiPoolingModel} from "@/lib/public-fs-combining-categories-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSChiPoolingLab({model,values,change}:ActivityProps<FSChiPoolingModel>){
  return <StatisticsLab trial={chiPoolingTrial(model,values)} activity={fsChiPoolingLabs[model]} values={values} change={change}/>;
}
