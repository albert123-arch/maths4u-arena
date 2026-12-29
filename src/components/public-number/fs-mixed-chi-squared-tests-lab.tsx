import type {ActivityProps} from "@/lib/public-activities";
import {mixedTrial,fsChiMixedLabs,type FSChiMixedModel} from "@/lib/public-fs-mixed-chi-squared-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSChiMixedLab({model,values,change}:ActivityProps<FSChiMixedModel>){
  return <StatisticsLab trial={mixedTrial(model,values)} activity={fsChiMixedLabs[model]} values={values} change={change}/>;
}
