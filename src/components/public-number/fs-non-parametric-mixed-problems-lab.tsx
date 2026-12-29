import type {ActivityProps} from "@/lib/public-activities";
import {mixedRankTrial,fsNonparamMixedLabs,type FSNonparamMixedModel} from "@/lib/public-fs-non-parametric-mixed-problems-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSNonparamMixedLab({model,values,change}:ActivityProps<FSNonparamMixedModel>){
  return <StatisticsLab trial={mixedRankTrial(model,values)} activity={fsNonparamMixedLabs[model]} values={values} change={change}/>;
}
