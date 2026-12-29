import type {ActivityProps} from "@/lib/public-activities";
import {quantileTrial,fsQuantilesLabs,type FSQuantilesModel} from "@/lib/public-fs-percentiles-and-mode-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSQuantilesLab({model,values,change}:ActivityProps<FSQuantilesModel>){
  return <StatisticsLab trial={quantileTrial(model,values)} activity={fsQuantilesLabs[model]} values={values} change={change}/>;
}
