import type {ActivityProps} from "@/lib/public-activities";
import {signedNormalTrial,fsNonparamSignedNormalLabs,type FSNonparamSignedNormalModel} from "@/lib/public-fs-signed-rank-normal-approximation-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSNonparamSignedNormalLab({model,values,change}:ActivityProps<FSNonparamSignedNormalModel>){
  return <StatisticsLab trial={signedNormalTrial(model,values)} activity={fsNonparamSignedNormalLabs[model]} values={values} change={change}/>;
}
