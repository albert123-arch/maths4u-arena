import type {ActivityProps} from "@/lib/public-activities";
import {continuousTrial,fsChiContinuousLabs,type FSChiContinuousModel} from "@/lib/public-fs-continuous-goodness-of-fit-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSChiContinuousLab({model,values,change}:ActivityProps<FSChiContinuousModel>){
  return <StatisticsLab trial={continuousTrial(model,values)} activity={fsChiContinuousLabs[model]} values={values} change={change}/>;
}
