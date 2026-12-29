import type {ActivityProps} from "@/lib/public-activities";
import {continuousReview,fsMixedContinuousLabs,type FSMixedContinuousModel} from "@/lib/public-fs-mixed-continuous-variables-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSMixedContinuousLab({model,values,change}:ActivityProps<FSMixedContinuousModel>){
  return <StatisticsLab trial={continuousReview(model,values)} activity={fsMixedContinuousLabs[model]} values={values} change={change}/>;
}
