import type {ActivityProps} from "@/lib/public-activities";
import {nonparamTrial,fsNonparamIntroLabs,type FSNonparamIntroModel} from "@/lib/public-fs-understanding-non-parametric-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSNonparamIntroLab({model,values,change}:ActivityProps<FSNonparamIntroModel>){
  return <StatisticsLab trial={nonparamTrial(model,values)} activity={fsNonparamIntroLabs[model]} values={values} change={change}/>;
}
