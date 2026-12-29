import type {ActivityProps} from "@/lib/public-activities";
import {oneSampleTrial,fsOneSampleLabs,type FSOneSampleModel} from "@/lib/public-fs-one-sample-t-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSOneSampleLab({model,values,change}:ActivityProps<FSOneSampleModel>){
  return <StatisticsLab trial={oneSampleTrial(model,values)} activity={fsOneSampleLabs[model]} values={values} change={change}/>;
}
