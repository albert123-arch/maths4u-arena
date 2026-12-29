import type {ActivityProps} from "@/lib/public-activities";
import {pairedSignTrial,fsNonparamPairedSignLabs,type FSNonparamPairedSignModel} from "@/lib/public-fs-paired-sign-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSNonparamPairedSignLab({model,values,change}:ActivityProps<FSNonparamPairedSignModel>){
  return <StatisticsLab trial={pairedSignTrial(model,values)} activity={fsNonparamPairedSignLabs[model]} values={values} change={change}/>;
}
