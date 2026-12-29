import type {ActivityProps} from "@/lib/public-activities";
import {comparisonTrial,fsNonparamCompareLabs,type FSNonparamCompareModel} from "@/lib/public-fs-comparing-statistical-tests-tools";
import {StatisticsLab} from "./fs-graph-lab";

export default function FSNonparamCompareLab({model,values,change}:ActivityProps<FSNonparamCompareModel>){
  return <StatisticsLab trial={comparisonTrial(model,values)} activity={fsNonparamCompareLabs[model]} values={values} change={change}/>;
}
