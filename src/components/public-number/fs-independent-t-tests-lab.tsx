import type {ActivityProps} from "@/lib/public-activities";
import {independentTrial,fsIndependentTLabs,type FSIndependentTModel} from "@/lib/public-fs-independent-t-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSIndependentTLab({model,values,change}:ActivityProps<FSIndependentTModel>){
  return <StatisticsLab trial={independentTrial(model,values)} activity={fsIndependentTLabs[model]} values={values} change={change}/>;
}
