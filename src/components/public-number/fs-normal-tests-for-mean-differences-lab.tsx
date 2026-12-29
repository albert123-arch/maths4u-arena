import type {ActivityProps} from "@/lib/public-activities";
import {normalDifferenceTrial,fsNormalDifferenceLabs,type FSNormalDifferenceModel} from "@/lib/public-fs-normal-tests-for-mean-differences-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSNormalDifferenceLab({model,values,change}:ActivityProps<FSNormalDifferenceModel>){
  return <StatisticsLab trial={normalDifferenceTrial(model,values)} activity={fsNormalDifferenceLabs[model]} values={values} change={change}/>;
}
