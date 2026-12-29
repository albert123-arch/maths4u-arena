import type {ActivityProps} from "@/lib/public-activities";
import {normalFitTrial,fsChiNormalLabs,type FSChiNormalModel} from "@/lib/public-fs-normal-goodness-of-fit-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSChiNormalLab({model,values,change}:ActivityProps<FSChiNormalModel>){
  return <StatisticsLab trial={normalFitTrial(model,values)} activity={fsChiNormalLabs[model]} values={values} change={change}/>;
}
