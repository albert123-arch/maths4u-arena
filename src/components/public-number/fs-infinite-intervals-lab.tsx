import type {ActivityProps} from "@/lib/public-activities";
import {infiniteTrial,fsInfiniteLabs,type FSInfiniteModel} from "@/lib/public-fs-infinite-intervals-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSInfiniteLab({model,values,change}:ActivityProps<FSInfiniteModel>){
  return <StatisticsLab trial={infiniteTrial(model,values)} activity={fsInfiniteLabs[model]} values={values} change={change}/>;
}
