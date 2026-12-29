import type {ActivityProps} from "@/lib/public-activities";
import {matchedTrial,fsNonparamMatchedLabs,type FSNonparamMatchedModel} from "@/lib/public-fs-matched-pairs-signed-rank-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSNonparamMatchedLab({model,values,change}:ActivityProps<FSNonparamMatchedModel>){
  return <StatisticsLab trial={matchedTrial(model,values)} activity={fsNonparamMatchedLabs[model]} values={values} change={change}/>;
}
