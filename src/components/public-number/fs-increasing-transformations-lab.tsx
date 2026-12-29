import type {ActivityProps} from "@/lib/public-activities";
import {increaseTrial,fsIncreasingLabs,type FSIncreasingModel} from "@/lib/public-fs-increasing-transformations-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSIncreasingLab({model,values,change}:ActivityProps<FSIncreasingModel>){
  return <StatisticsLab trial={increaseTrial(model,values)} activity={fsIncreasingLabs[model]} values={values} change={change}/>;
}
