import type {ActivityProps} from "@/lib/public-activities";
import {decreaseTrial,fsDecreasingLabs,type FSDecreasingModel} from "@/lib/public-fs-decreasing-transformations-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSDecreasingLab({model,values,change}:ActivityProps<FSDecreasingModel>){
  return <StatisticsLab trial={decreaseTrial(model,values)} activity={fsDecreasingLabs[model]} values={values} change={change}/>;
}
