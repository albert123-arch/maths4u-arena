import type {ActivityProps} from "@/lib/public-activities";
import {fittedTrial,fsChiEstimatedLabs,type FSChiEstimatedModel} from "@/lib/public-fs-estimated-discrete-models-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSChiEstimatedLab({model,values,change}:ActivityProps<FSChiEstimatedModel>){
  return <StatisticsLab trial={fittedTrial(model,values)} activity={fsChiEstimatedLabs[model]} values={values} change={change}/>;
}
