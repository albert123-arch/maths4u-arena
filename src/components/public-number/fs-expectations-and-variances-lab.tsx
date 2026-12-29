import type {ActivityProps} from "@/lib/public-activities";
import {momentTrial,fsMomentsLabs,type FSMomentsModel} from "@/lib/public-fs-expectations-and-variances-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSMomentsLab({model,values,change}:ActivityProps<FSMomentsModel>){
  return <StatisticsLab trial={momentTrial(model,values)} activity={fsMomentsLabs[model]} values={values} change={change}/>;
}
