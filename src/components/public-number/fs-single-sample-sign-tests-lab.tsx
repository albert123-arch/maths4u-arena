import type {ActivityProps} from "@/lib/public-activities";
import {singleSignTrial,fsNonparamSignLabs,type FSNonparamSignModel} from "@/lib/public-fs-single-sample-sign-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSNonparamSignLab({model,values,change}:ActivityProps<FSNonparamSignModel>){
  return <StatisticsLab trial={singleSignTrial(model,values)} activity={fsNonparamSignLabs[model]} values={values} change={change}/>;
}
