import type {ActivityProps} from "@/lib/public-activities";
import {signedTrial,fsNonparamSignedLabs,type FSNonparamSignedModel} from "@/lib/public-fs-single-sample-signed-rank-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSNonparamSignedLab({model,values,change}:ActivityProps<FSNonparamSignedModel>){
  return <StatisticsLab trial={signedTrial(model,values)} activity={fsNonparamSignedLabs[model]} values={values} change={change}/>;
}
